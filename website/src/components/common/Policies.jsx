import "./Policies.css";

// Add the official PDF path in `pdf` (e.g. "/docs/anti-ragging.pdf") to show the view button.
const POLICIES = [
  ["anti-ragging", "Anti-Ragging", "Ragging in any form is strictly prohibited on campus and in hostels. Report incidents to the Anti-Ragging Committee.", ""],
  ["co-attainment", "CO Attainment Process", "How course outcomes are measured through internal and end-semester assessments and used to improve teaching.", ""],
  ["hostel", "Hostel Policy and Rules", "Guidelines on admission, timings, discipline, visitors and upkeep for hostel residents.", ""],
  ["administration", "Administration, Staff and Students", "Roles, responsibilities and code of conduct for the college community.", ""],
  ["grievance", "Grievance Redressal", "A fair process for students and staff to raise concerns and get them resolved.", ""],
  ["mentoring", "Student Mentoring", "Faculty mentors guide students on academics, attendance, wellbeing and career plans.", ""],
  ["learners", "Process Manual for Slow and Advanced Learners", "How learners are identified and supported with remedial classes or advanced opportunities.", ""],
];

export default function Policies() {
  return (
    <div className="policy-grid">
      {POLICIES.map(([id, title, text, pdf]) => (
        <article className="policy-card" key={id}>
          <img src={`/img/policies/${id}.svg`} alt={`${title} banner`} width="640" height="300" />
          <div>
            <h2>{title}</h2>
            <p>{text}</p>
            {id === "anti-ragging" && <p>National helpline: <a href="tel:18001805522">1800-180-5522</a></p>}
            {pdf ? <a className="policy-view" href={pdf} target="_blank" rel="noreferrer">View policy (PDF)</a> : <span className="policy-soon">Policy PDF coming soon</span>}
          </div>
        </article>
      ))}
    </div>
  );
}
