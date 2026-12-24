import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const target = path.resolve(root, "../src/main/resources/static");
const dist = path.join(root, "dist");
if (!existsSync(path.join(dist, "index.html")))
  throw Error("Run npm run build first.");
// Only replace the static frontend; never modify Java, configuration or API files.
for (const name of ["js", "css", "images"])
  if (existsSync(path.join(target, name)))
    rmSync(path.join(target, name), { recursive: true, force: true });
mkdirSync(target, { recursive: true });
cpSync(dist, target, { recursive: true });
const routes = {
  "login.html": "login",
  "register.html": "register",
  "my-issues.html": "my-issues",
  "admin.html": "admin",
  "submit-issue.html": "issues/new",
  "issue-details.html": "issues",
};
for (const [file, route] of Object.entries(routes)) {
  writeFileSync(
    path.join(target, file),
    '<!doctype html><html lang="en"><meta charset="utf-8"><title>JONOSHOR</title><meta name="viewport" content="width=device-width,initial-scale=1"><body><p><a href="/#/' +
      route +
      '">Open JONOSHOR</a></p><script src="/js/legacy-redirect.js"></script></body></html>',
  );
}
writeFileSync(
  path.join(target, "js/legacy-redirect.js"),
  `const paths=${JSON.stringify(routes)};const file=location.pathname.split('/').pop();const params=new URLSearchParams(location.search);let route=paths[file]||'';if(file==='issue-details.html')route+='/'+encodeURIComponent(params.get('id')||'');location.replace('/#/'+route);`,
);
console.log(
  "React production frontend copied to Spring Boot static resources.",
);
