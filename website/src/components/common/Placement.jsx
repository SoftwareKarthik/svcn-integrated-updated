import { VISITS } from "./Recruiters";
import "./Placement.css";

// SAMPLE figures and people. Replace with official data, then set SHOW_SAMPLE to false.
const SHOW_SAMPLE = true;
// Students hired, in the same order as the company list in VISITS.
const HIRED = [2,1,3,4,5,6,5,2,1,14,4,6,8,5,7,12,9,11,3,3,18,4,5,6,10,7,8,6,4];
const BRANCHES = [["CSE and allied", 62], ["AI & DS / AI & ML", 34], ["ECE", 38], ["EEE", 16], ["Mechanical", 11], ["MBA / MCA", 18]];
// [name, designation, responsibility, phone, email]
const TEAM = [
  ["Dr. R. Srinivas", "Training & Placement Officer", "Heads the cell, builds industry relations and approves campus drives.", "+91 00000 00001", "tpo@example.com"],
  ["Ms. P. Lakshmi", "Assistant Placement Officer", "Schedules drives, shares eligibility lists and follows up on offers.", "+91 00000 00002", "apo@example.com"],
  ["Mr. K. Praveen", "Technical Trainer", "Runs coding, core subject and mock technical interview sessions.", "+91 00000 00003", "training@example.com"],
  ["Ms. S. Divya", "Soft Skills Trainer", "Coaches communication, group discussion, resume writing and HR interviews.", "+91 00000 00004", "softskills@example.com"],
  ["Mr. M. Rajesh", "Placement Coordinator", "Manages student registrations, records and department coordination.", "+91 00000 00005", "placements@example.com"],
];

const rows = VISITS.map(([name, lpa], i) => ({ name, lpa, hired: HIRED[i] }));
const total = rows.reduce((sum, r) => sum + r.hired, 0);
const paid = rows.filter((r) => r.lpa);
const mid = (lpa) => { const n = lpa.split("–").map(Number); return (n[0] + n[n.length - 1]) / 2; };
const average = paid.reduce((sum, r) => sum + mid(r.lpa) * r.hired, 0) / paid.reduce((sum, r) => sum + r.hired, 0);
const highest = Math.max(...paid.map((r) => Math.max(...r.lpa.split("–").map(Number))));
const sorted = [...rows].sort((a, b) => b.hired - a.hired);

export default function Placement() {
  return (
    <div className="pl">
      {SHOW_SAMPLE && <p className="pl-sample">Preview data: hiring counts, total and average figures, branch numbers and team details are samples, not official records.</p>}
      <h2 id="statistics">Placement statistics, 2023–24</h2>
      <dl className="pl-stats">
        {[["Total offers", total], ["Average salary", `₹${average.toFixed(1)} LPA`], ["Highest salary", `₹${highest.toFixed(1)} LPA`], ["Companies visited", rows.length]].map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
      </dl>
      <h3>Offers by branch</h3>
      <ul className="pl-bars">
        {BRANCHES.map(([name, n]) => <li key={name}><span>{name}</span><i><u style={{ width: `${(n / BRANCHES.reduce((m, b) => Math.max(m, b[1]), 0)) * 100}%` }} /></i><b>{n}</b></li>)}
      </ul>
      <h2 id="companies">Recruiting companies and students hired</h2>
      <div className="pl-table">
        <table>
          <thead><tr><th>Company</th><th>Package (LPA)</th><th>Students hired</th></tr></thead>
          <tbody>{sorted.map((r) => <tr key={r.name}><td>{r.name}</td><td>{r.lpa || "Not disclosed"}</td><td>{r.hired}</td></tr>)}</tbody>
          <tfoot><tr><th colSpan="2">Total offers</th><th>{total}</th></tr></tfoot>
        </table>
      </div>
      <h2 id="team">Placement team</h2>
      <p>The Training and Placement Cell connects students with employers. The team plans training from the pre-final year, invites companies, conducts campus drives and guides students on internships and higher studies.</p>
      <div className="pl-team">
        {TEAM.map(([name, role, work, phone, email]) => (
          <article key={email}>
            <span aria-hidden="true">{name.split(" ").pop()[0]}</span>
            <h3>{name}</h3><strong>{role}</strong><p>{work}</p>
            <p>{phone}<br />{email}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
