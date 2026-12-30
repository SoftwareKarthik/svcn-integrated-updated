// After both builds: puts the built ERP inside the website, at dist/erp.
import { cp, rm } from "node:fs/promises";

const from = new URL("../../svcn-erp/frontend/dist/", import.meta.url);
const to = new URL("../dist/erp/", import.meta.url);
await rm(to, { recursive: true, force: true });
await cp(from, to, { recursive: true });
console.log("ERP copied to dist/erp");
