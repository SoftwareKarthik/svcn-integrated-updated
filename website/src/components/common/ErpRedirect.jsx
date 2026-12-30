import { useEffect } from "react";
import { erpLogin } from "../../data/erp";

// The ERP is a separate app on the same site, so this is a full page load, not a router change.
export default function ErpRedirect({ role }) {
  useEffect(() => { window.location.replace(erpLogin(role)); }, [role]);
  return <p style={{ padding: 40, textAlign: "center" }}>Opening SVCN ERP sign-in… <a href={erpLogin(role)}>Continue</a></p>;
}
