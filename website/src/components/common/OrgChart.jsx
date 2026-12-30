import "./OrgChart.css";

const node = (label, children) => ({ label, children });
const BRANCHES = [
  { label: "Administration", groups: [
    node("Administrative Officer", ["Maintenance Incharge", "Hostel Incharge", "Mess Incharge", "Security Officer", "Transportation Incharge"].map((l) => node(l))),
    node("Accounts Officer", [node("Accounts Section Staff")]),
  ] },
  { label: "Academics", groups: [
    node("HODs", [node("Teaching Faculty"), node("Non-Teaching Staff")]),
    node("Deans", [
      node("Dean Student Affairs"),
      node("Dean Academics", [node("Exam Cell Coordinator"), node("Supporting Staff")]),
      node("Dean R&D", [node("ED Cell"), node("I.I.I Cell"), node("R&D Cell")]),
    ]),
  ] },
  { label: "Extra-Curricular", groups: [node("Physical Director"), node("NSS Coordinator")] },
  { label: "Committees", groups: ["Discipline", "Library", "Anti-Ragging", "Grievance Redressal", "IQAC", "Magazines & Newsletters", "Alumni"].map((l) => node(l)) },
];

function Tree({ items }) {
  return (
    <ul className="org-tree">
      {items.map((item) => (
        <li key={item.label}>
          <span className="org-node">{item.label}</span>
          {item.children && <Tree items={item.children} />}
        </li>
      ))}
    </ul>
  );
}

export default function OrgChart() {
  return (
    <section className="org" aria-labelledby="org-title">
      <h2 id="org-title">Organisation chart</h2>
      <div className="org-trunk">
        {["Governing Body", "Chairman", "Principal"].map((label) => (
          <div className="org-step" key={label}><span className="org-node org-top">{label}</span><i className="org-flow" /></div>
        ))}
      </div>
      <ul className="org-branches">
        {BRANCHES.map((branch) => (
          <li key={branch.label}>
            <span className="org-node org-head">{branch.label}</span>
            <Tree items={branch.groups} />
          </li>
        ))}
      </ul>
    </section>
  );
}
