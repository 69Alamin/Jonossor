import { test, expect } from "@playwright/test";
const report = {
  id: 1,
  type: "PUBLIC_SERVICE",
  issueType: "PUBLIC_SERVICE",
  title: "Fictional drainage issue in Dhaka",
  description:
    "A fictional test report describing local public drainage maintenance issues.",
  district: "ঢাকা",
  status: "REPORTED",
  publiclyVisible: true,
  severity: 5,
  daysUnresolved: 10,
  createdAt: "2025-01-10T12:00:00",
  updatedAt: "2025-01-12T12:00:00",
  affectedAuthority: "Example agency",
};
const pending = {
  ...report,
  id: 2,
  title: "Fictional pending report",
  status: "PENDING_APPROVAL",
  publiclyVisible: false,
};
async function setup(page, role) {
  await page.addInitScript(
    ({ role }) => {
      localStorage.setItem("lang", "en");
      if (role)
        localStorage.setItem(
          "jonoshor.auth",
          JSON.stringify({
            token: "test-only",
            role,
            name: "Test User",
            email: "test@example.invalid",
          }),
        );
    },
    { role },
  );
  let queue = [pending];
  await page.route("**/api/**", async (route) => {
    const url = new URL(route.request().url()),
      p = url.pathname,
      method = route.request().method();
    let json;
    if (p === "/api/meta/districts")
      json = [{ value: "ঢাকা", bn: "ঢাকা", en: "Dhaka" }];
    else if (p === "/api/meta/issue-types")
      json = ["PUBLIC_SERVICE", "CORRUPTION", "CRIME", "FAKE_NEWS"].map(
        (value) => ({ value, label: value }),
      );
    else if (
      p === "/api/auth/me" ||
      p === "/api/auth/login" ||
      p === "/api/auth/register"
    )
      json = {
        token: "test-only",
        role: role || "CITIZEN",
        name: "Test User",
        email: "test@example.invalid",
      };
    else if (p === "/api/issues/my") json = [report, pending];
    else if (p === "/api/issues" && method === "GET")
      json = {
        content: [report],
        page: 0,
        size: 9,
        totalElements: 1,
        totalPages: 1,
      };
    else if (p === "/api/issues" && method === "POST") {
      const body = route.request().postDataJSON();
      expect(body.type).toBe("PUBLIC_SERVICE");
      expect(body.district).toBe("ঢাকা");
      json = pending;
    } else if (p === "/api/issues/1") json = report;
    else if (p === "/api/issues/2") json = pending;
    else if (p.endsWith("/timeline"))
      json = [
        {
          id: 1,
          entryDate: "2025-01-10T12:00:00",
          title: "Fictional update",
          details: "Test timeline entry",
          systemGenerated: false,
        },
      ];
    else if (p === "/api/admin/stats")
      json = {
        countsByStatus: { REPORTED: 1, PENDING_APPROVAL: queue.length },
        countsByType: { PUBLIC_SERVICE: 2 },
      };
    else if (p === "/api/admin/issues/pending") json = queue;
    else if (p.endsWith("/approve") || p.endsWith("/reject")) {
      queue = [];
      json = report;
    } else
      return route.fulfill({ status: 404, json: { message: "Not found" } });
    await route.fulfill({ json });
  });
}
test("guest home, search, details and locale", async ({ page }) => {
  await setup(page);
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "Stay informed. Follow what matters." }),
  ).toBeVisible();
  await expect(page.getByText(report.title)).toBeVisible();
  await page.getByPlaceholder("Search public issues…").fill("drainage");
  await page.getByRole("button", { name: "Search", exact: true }).click();
  await expect(page).toHaveURL(/keyword=drainage/);
  await page.getByRole("link", { name: "View issue" }).click();
  await expect(page.getByRole("heading", { name: report.title })).toBeVisible();
  await expect(page.getByText("Fictional update")).toBeVisible();
  await page.getByRole("button", { name: "Switch language" }).click();
  await expect(page.getByRole("heading", { name: report.title })).toBeVisible();
  await expect(page.locator("html")).toHaveAttribute("lang", "bn");
});
test("login and registration screens", async ({ page }) => {
  await setup(page);
  await page.goto("/#/login");
  await expect(page.getByRole("heading", { name: "Sign in" })).toBeVisible();
  await page.getByRole("link", { name: "Create account" }).click();
  await expect(
    page.getByRole("heading", { name: "Create account" }),
  ).toBeVisible();
  await page.locator("input[name=name]").fill("Test User");
  await page.locator("input[name=email]").fill("test@example.invalid");
  await page.locator("input[name=password]").fill("password123");
  await page.locator("input[name=confirm]").fill("different123");
  await page
    .getByRole("button", { name: "Create account", exact: true })
    .click();
  await expect(page.getByText("Passwords do not match.")).toBeVisible();
  await page.locator("input[name=confirm]").fill("password123");
  await page
    .getByRole("button", { name: "Create account", exact: true })
    .click();
  await expect(
    page.getByRole("heading", { name: "My dashboard" }),
  ).toBeVisible();
});
test("citizen dashboard and report submission", async ({ page }) => {
  await setup(page, "CITIZEN");
  await page.goto("/#/my-issues");
  await expect(
    page.getByRole("heading", { name: "My dashboard" }),
  ).toBeVisible();
  await expect(page.getByText(pending.title)).toBeVisible();
  await page.goto("/#/issues/new");
  await expect(
    page.getByRole("heading", { name: "Submit a report" }),
  ).toBeVisible();
  await page.locator("input[name=title]").fill("Fictional test report title");
  await page.locator("select").nth(0).selectOption("PUBLIC_SERVICE");
  await page.locator("select").nth(1).selectOption("ঢাকা");
  await page
    .locator("textarea[name=description]")
    .fill(
      "This is a fictional report with enough detail to satisfy the existing Java API validation rules.",
    );
  await page.locator("input[name=affectedAuthority]").fill("Example authority");
  await page.getByRole("button", { name: "Submit for approval" }).click();
  await expect(
    page.getByRole("heading", { name: pending.title }),
  ).toBeVisible();
});
test("admin approves a pending report", async ({ page }) => {
  await setup(page, "ADMIN");
  await page.goto("/#/admin");
  await expect(
    page.getByRole("heading", { name: "Admin overview" }),
  ).toBeVisible();
  await expect(page.getByText(pending.title)).toBeVisible();
  await page.getByRole("button", { name: "Approve", exact: true }).click();
  await expect(
    page.getByText("No issues are awaiting approval."),
  ).toBeVisible();
});
test("citizen cannot see admin or verifier controls; mobile layout fits", async ({
  page,
}) => {
  await setup(page, "CITIZEN");
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/#/admin");
  await expect(
    page.getByText("You do not have permission to do this."),
  ).toBeVisible();
  await page.goto("/#/issues/1");
  await expect(page.getByRole("heading", { name: report.title })).toBeVisible();
  await expect(page.locator("form")).toHaveCount(0);
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(360);
});
test("render all seven reference-based screens at desktop size", async ({
  page,
}) => {
  await setup(page);
  await page.goto("/");
  await page.getByText(report.title).waitFor();
  await page.screenshot({
    path: "test-results/visual-home.png",
    fullPage: true,
  });
  await page.goto("/#/login");
  await page.getByRole("heading", { name: "Sign in" }).waitFor();
  await page.screenshot({ path: "test-results/visual-login.png" });
  await page.goto("/#/register");
  await page.getByRole("heading", { name: "Create account" }).waitFor();
  await page.screenshot({ path: "test-results/visual-register.png" });
  await page.goto("/#/issues/1");
  await page.getByText("Fictional update").waitFor();
  await page.screenshot({ path: "test-results/visual-details.png" });
});
test("render dashboard and submit views; admin rejection", async ({ page }) => {
  await setup(page, "ADMIN");
  await page.goto("/#/my-issues");
  await page.getByText(pending.title).waitFor();
  await page.screenshot({ path: "test-results/visual-citizen.png" });
  await page.goto("/#/issues/new");
  await page.getByRole("heading", { name: "Submit a report" }).waitFor();
  await page.screenshot({ path: "test-results/visual-submit.png" });
  await page.goto("/#/admin");
  await page.getByText(pending.title).waitFor();
  await page.screenshot({ path: "test-results/visual-admin.png" });
  await page.getByRole("button", { name: "Reject", exact: true }).click();
  await page.locator(".modal textarea").fill("Fictional test rejection reason");
  await page.getByRole("button", { name: "Confirm rejection" }).click();
  await expect(
    page.getByText("No issues are awaiting approval."),
  ).toBeVisible();
});
