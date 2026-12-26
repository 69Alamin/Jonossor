import { test, expect, vi, afterEach } from "vitest";
import {
  render,
  screen,
  cleanup,
  fireEvent,
  within,
  waitFor,
} from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import i18n from "i18next";
import App from "../src/App";
import { AuthProvider, useAuth } from "../src/context/AuthContext";
import { safeUrl } from "../src/utils/safeUrl";
import { transitions } from "../src/constants/issues";
import { useEffect } from "react";
const citizen = {
  token: "fake-test-only",
  name: "Test Citizen",
  email: "test@example.invalid",
  role: "CITIZEN",
};
const report = {
  id: 1,
  type: "PUBLIC_SERVICE",
  issueType: "PUBLIC_SERVICE",
  title: "Fictional report",
  description: "Fictional issue description.",
  district: "Dhaka",
  status: "REPORTED",
  publiclyVisible: true,
  severity: 5,
  daysUnresolved: 10,
  createdAt: "2025-01-10T12:00:00",
  updatedAt: "2025-01-12T12:00:00",
};
const pending = {
  ...report,
  id: 2,
  title: "Pending fictional report",
  status: "PENDING_APPROVAL",
  publiclyVisible: false,
};
let pendingList = [pending];
let bodySent;
function stub(session) {
  vi.stubGlobal(
    "fetch",
    vi.fn(async (url, opt) => {
      const p = url.split("?")[0];
      let data;
      if (p === "/api/meta/districts")
        data = [{ value: "Dhaka", bn: "ঢাকা", en: "Dhaka" }];
      else if (p === "/api/meta/issue-types")
        data = ["PUBLIC_SERVICE", "CORRUPTION", "CRIME", "FAKE_NEWS"].map(
          (value) => ({ value, label: value }),
        );
      else if (p === "/api/issues/my") data = [report, pending];
      else if (p === "/api/issues" && opt?.method === "POST") {
        bodySent = JSON.parse(String(opt.body));
        data = pending;
      } else if (p === "/api/issues")
        data = {
          content: [report],
          totalPages: 1,
          totalElements: 1,
          page: 0,
          size: 9,
        };
      else if (p === "/api/issues/1") data = report;
      else if (p === "/api/issues/2") data = pending;
      else if (p.endsWith("/timeline"))
        data = [
          {
            id: 1,
            entryDate: "2025-01-10T12:00:00",
            title: "Fictional update",
            details: "Timeline details",
            systemGenerated: false,
          },
        ];
      else if (p === "/api/admin/stats")
        data = {
          countsByStatus: { PENDING_APPROVAL: pendingList.length, REPORTED: 1 },
          countsByType: { PUBLIC_SERVICE: 2 },
        };
      else if (p === "/api/admin/issues/pending") data = pendingList;
      else if (p.endsWith("/approve")) {
        pendingList = [];
        data = report;
      } else if (p.startsWith("/api/auth/")) data = session || citizen;
      else return new Response("{}", { status: 404 });
      return new Response(JSON.stringify(data), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }),
  );
}
function Seed({ session }) {
  const auth = useAuth();
  useEffect(() => {
    auth.setUser(session);
  }, []);
  return null;
}
async function mount(path, session = null) {
  await i18n.changeLanguage("en");
  stub(session);
  const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={qc}>
      <AuthProvider>
        <MemoryRouter initialEntries={[path]}>
          <Seed session={session} />
          <App />
        </MemoryRouter>
      </AuthProvider>
    </QueryClientProvider>,
  );
}
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  localStorage.clear();
  pendingList = [pending];
  bodySent = null;
});
test("public home renders real response and link", async () => {
  await mount("/");
  await screen.findByText(report.title);
  expect(
    screen.getByRole("heading", {
      name: "Stay informed. Follow what matters.",
    }),
  ).toBeTruthy();
  expect(
    screen.getByRole("link", { name: "View issue" }).getAttribute("href"),
  ).toBe("/issues/1");
});
test("login form and registration link", async () => {
  await mount("/login");
  expect(await screen.findByRole("heading", { name: "Sign in" })).toBeTruthy();
  fireEvent.click(screen.getByRole("link", { name: "Create account" }));
  expect(
    await screen.findByRole("heading", { name: "Create account" }),
  ).toBeTruthy();
});
test("registration checks password confirmation", async () => {
  const { container } = await mount("/register");
  for (const [name, value] of Object.entries({
    name: "Test User",
    email: "test@example.invalid",
    password: "password123",
    confirm: "different123",
  }))
    fireEvent.change(container.querySelector("input[name=" + name + "]"), {
      target: { value },
    });
  fireEvent.submit(container.querySelector("form"));
  expect(await screen.findByText("Passwords do not match.")).toBeTruthy();
});
test("dashboard renders personal data", async () => {
  await mount("/my-issues", citizen);
  expect(await screen.findByText(pending.title)).toBeTruthy();
  expect(screen.getByRole("heading", { name: "My dashboard" })).toBeTruthy();
});
test("submit report sends category fields and navigates", async () => {
  const { container } = await mount("/issues/new", citizen);
  await waitFor(() =>
    expect(container.querySelectorAll("select option").length).toBeGreaterThan(
      3,
    ),
  );
  fireEvent.change(container.querySelectorAll("select")[0], {
    target: { value: "PUBLIC_SERVICE" },
  });
  fireEvent.change(container.querySelectorAll("select")[1], {
    target: { value: "Dhaka" },
  });
  for (const [name, value] of Object.entries({
    title: "Fictional test issue title",
    description:
      "A fictional detailed report that exceeds the minimum character limit for the existing Java API.",
    affectedAuthority: "Example agency",
  }))
    fireEvent.change(container.querySelector("[name=" + name + "]"), {
      target: { value },
    });
  fireEvent.submit(container.querySelector("form"));
  await screen.findByRole("heading", { name: pending.title });
  expect(bodySent).toMatchObject({
    type: "PUBLIC_SERVICE",
    district: "Dhaka",
    affectedAuthority: "Example agency",
  });
});
test("details shows timeline and hides verifier actions for citizens", async () => {
  await mount("/issues/1", citizen);
  await screen.findByText("Fictional update");
  expect(screen.queryByText("Add timeline update")).toBeNull();
  expect(screen.getByRole("heading", { name: report.title })).toBeTruthy();
});
test("admin approval updates pending queue", async () => {
  await mount("/admin", { ...citizen, role: "ADMIN" });
  await screen.findByText(pending.title);
  fireEvent.click(screen.getByRole("button", { name: "Approve" }));
  await screen.findByText("No issues are awaiting approval.");
});
test("safe links and status transitions", () => {
  expect(safeUrl("javascript:alert(1)")).toBeUndefined();
  expect(safeUrl("https://example.invalid")).toBe("https://example.invalid/");
  expect(transitions.RESOLVED).toBeUndefined();
});
