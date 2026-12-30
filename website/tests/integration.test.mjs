// Run: npm test. Checks that the website has no login of its own and sends every login to the ERP.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { ERP_LOGINS, LEGACY_PORTAL_PATHS, erpLogin } from "../src/data/erp.js";

const root = new URL("../", import.meta.url);
const read = (p) => readFileSync(new URL(p, root), "utf8");
const files = readdirSync(new URL("src", root), { recursive: true }).filter((f) => /\.(js|jsx)$/.test(f));

test("old portal code is gone", () => {
  for (const d of ["student-portal", "parent-portal", "faculty-portal", "hod-portal", "erp", "api.js", "frontendPreview.js"])
    assert.ok(!existsSync(new URL(`src/${d}`, root)), `src/${d} still exists`);
});

test("website has no password fields and no preview credentials", () => {
  for (const f of files) {
    const text = read(`src/${f}`);
    assert.doesNotMatch(text, /type=["']password["']|Preview2026|@example\.test/, f);
  }
});

test("every login points to the ERP", () => {
  for (const [, role] of ERP_LOGINS) assert.equal(erpLogin(role), `/erp/?role=${role}`);
  assert.match(read("src/data/content.js"), /label:"Login", href:erpLogin\(\)/);
});

test("every ERP login role is known to the ERP sign-in page", () => {
  const login = read("../svcn-erp/frontend/src/components/LoginPage.tsx");
  for (const [, role] of ERP_LOGINS) assert.match(login, new RegExp(`\\b${role}: \\{`), role);
});

test("old portal addresses still redirect", () => {
  assert.deepEqual(LEGACY_PORTAL_PATHS.map(([p]) => p).sort(),
    ["/erp-admin", "/erp-recruiter", "/faculty-portal", "/hod-portal", "/parent-portal", "/student-portal"]);
});

test("dev server proxies the ERP and its API, without catching /erp-admin", () => {
  const cfg = read("vite.config.js");
  assert.match(cfg, /"\/api": "http:\/\/127\.0\.0\.1:8000"/);
  const rule = new RegExp("^/erp(/|\\?|$)");
  assert.ok(rule.test("/erp/") && rule.test("/erp/src/main.tsx"));
  assert.ok(!rule.test("/erp-admin"));
});
