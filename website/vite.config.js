import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// The website is the front door: /erp/ is the SVCN ERP app and /api is the ERP backend,
// so visitors see one site and logins work without any cross-site setup.
export default defineConfig({
  plugins: [react()],
  server: {
    host: "127.0.0.1",
    port: 5173,
    strictPort: true,
    proxy: {
      // A regex, so that only /erp and /erp/... go to the ERP (not /erp-admin, an old bookmark).
      "^/erp(/|\\?|$)": { target: "http://127.0.0.1:5174", ws: true },
      "/api": "http://127.0.0.1:8000",
    },
  },
});
