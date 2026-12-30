// The one place that says where logins live. Every portal signs in through the SVCN ERP.
export const erpLogin = (role) => (role ? `/erp/?role=${role}` : "/erp/");

export const ERP_LOGINS = [
  ["Student Login", "student"],
  ["Parent Login", "parent"],
  ["Faculty Login", "faculty"],
  ["HOD Login", "hod"],
  ["Admin Login", "admin"],
  ["Accounts Login", "accounts"],
  ["Recruiter Login", "recruiter"],
  ["Admission Applicant", "applicant"],
];

// Addresses the old website portals used, so saved links still work.
export const LEGACY_PORTAL_PATHS = [
  ["/student-portal", "student"],
  ["/parent-portal", "parent"],
  ["/faculty-portal", "faculty"],
  ["/hod-portal", "hod"],
  ["/erp-admin", "admin"],
  ["/erp-recruiter", "recruiter"],
];
