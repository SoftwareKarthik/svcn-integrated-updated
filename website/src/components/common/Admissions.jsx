import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Icon from "./Icon";
import "./Admissions.css";

// Local copies are saved by scripts/get-pdfs.mjs.
const FEES = [
  { name: "B.Tech.", fee: "₹43,000", order: "G.O. Ms. No. 17", file: "/docs/fees/btech-fee-go.pdf" },
  { name: "Diploma", fee: "₹25,000", order: "SBTET fee G.O. (2018)", file: "/docs/fees/diploma-fee-go.pdf" },
];
const UG = [
  "Computer Science and Engineering (CSE)", "CSE – Artificial Intelligence and Machine Learning (CSE – AI&ML)", "CSE – Artificial Intelligence and Data Science (CSE – AI&DS)",
  "CSE – Artificial Intelligence (CSE – AI)", "Information Technology (IT)", "CSE – Data Science (CSD)", "CSE – Cyber Security (CSC)", "CSE – IoT & Blockchain Technology",
  "Electronics and Communication Engineering (ECE)", "Electronics Engineering with VLSI Design & Technology (ECE – VLSI)", "Electrical and Electronics Engineering (EEE)",
  "Mechanical Engineering (ME)", "Bachelor of Hotel Management and Catering Technology (BHMCT)",
];
// [table heading, [[programme, intake]]]
const INTAKE = [
  ["Degree programmes", [["Bachelor of Computer Applications (BCA)", 60], ["Bachelor of Business Administration (BBA)", 60]]],
  ["PG programmes", [["Master of Computer Applications (MCA)", 360], ["Master of Business Administration (MBA)", 120], ["Computer Science & Engineering (M.Tech. – CSE)", 18], ["VLSI Design (M.Tech. – VLSI)", 18], ["Power Electronics (M.Tech. – PE)", 12], ["CAD/CAM", 12]]],
  ["Diploma programmes", [["Diploma in Electrical and Electronics Engineering (DEEE)", 30], ["Diploma in Mechanical Engineering (DME)", 30], ["Diploma in Electronics and Communication Engineering (DECE)", 60], ["Diploma in Computer Engineering (DCME)", 180], ["Diploma in Artificial Intelligence & Machine Learning (DAIM)", 60], ["Diploma in Artificial Intelligence (DAI)", 60]]],
];
const DOCUMENTS = [
  "School Leaving Certificate or Transfer Certificate from the school or college last attended", "SSLC, PUC or equivalent marks card", "Study Certificate",
  "Caste Certificate (if applicable)", "Income Certificate (if applicable)", "6 recent passport size photographs", "Address proof and Aadhaar card", "Anti-ragging affidavit",
];
const QUOTA = "The Convener admits 70% of the intake based on the ICET rank. The Management admits the remaining 30% under the Management and NRI quota.";
const LOCAL = "Candidates should satisfy the local/non-local status requirement laid down in the AP Educational Institutions (Regulation of Admissions) Order, 1974, as amended from time to time.";
const SECTIONS = [["fees", "College fee"], ["eligibility", "Eligibility"], ["courses", "Courses and intake"], ["scholarship", "Scholarship"], ["category-b", "Category-B"], ["documents", "Documents"]];

const ELIGIBILITY = {
  "B.Tech.": <>
    <h4>Convenor’s quota (70% of intake in each branch)</h4>
    <p>Candidates for the 4-year engineering degree must have passed the Intermediate examination of the Board of Intermediate Education, Government of Andhra Pradesh, with Mathematics, Physics and Chemistry as major subjects, or an examination recognised by the University as equivalent.</p>
    <p>All eligible applicants for first year must qualify in the EAPCET examination conducted by the Government of AP. Admission is strictly by entrance merit, following the rules in force on reservation of seats. {LOCAL}</p>
    <h4>Management quota (30% of intake in each branch)</h4>
    <p>Seats are filled by EAMCET rank, or by securing at least 50% in aggregate or in group subjects (Maths, Physics and Chemistry) in the 10+2 qualifying examination.</p>
  </>,
  MCA: <>
    <p>A bachelor’s degree with Mathematics at Intermediate (10+2) level, or Mathematics studied as a subject at graduation level. Candidates must qualify in ICET, conducted by the AP State Council of Higher Education.</p>
    <p>{LOCAL}</p><p>{QUOTA}</p>
  </>,
  MBA: <>
    <p>A bachelor’s degree in any field with 45% marks in aggregate. Candidates must qualify in ICET, conducted by the AP State Council of Higher Education.</p>
    <p>{LOCAL}</p><p>{QUOTA}</p>
  </>,
  "M.Tech.": <>
    <p>As per the AP State Council of Higher Education (APSCHE), Government of Andhra Pradesh:</p>
    <ul>
      <li>Category-A seats are filled by the Convener, PGECET, based on GATE or PGECET score.</li>
      <li>Category-B seats are filled by the Management as per the norms of the Government of AP.</li>
    </ul>
  </>,
};
const COURSE_TABS = { "B.Tech. / UG": UG.map((name) => [name]), Degree: INTAKE[0][1], PG: INTAKE[1][1], Diploma: INTAKE[2][1] };

function Tabs({ label, names, value, onChange }) {
  return (
    <div className="adm-tabs" role="tablist" aria-label={label}>
      {names.map((name) => <button type="button" role="tab" key={name} aria-selected={name === value} onClick={() => onChange(name)}>{name}</button>)}
    </div>
  );
}

// Shows a fee order on this page instead of sending the visitor to another website.
function PdfViewer({ doc, onClose }) {
  const ref = useRef(null);
  const [src, setSrc] = useState("");
  useEffect(() => {
    ref.current.showModal();
    // A missing file returns the site's HTML page, so check the content type.
    fetch(doc.file, { method: "HEAD" })
      .then((res) => setSrc(res.ok && res.headers.get("content-type")?.includes("pdf") ? doc.file : "missing"))
      .catch(() => setSrc("missing"));
  }, [doc]);
  return (
    <dialog className="adm-viewer" ref={ref} onClose={onClose} aria-label={`${doc.name} fee order`}>
      <header>
        <strong>{doc.name} fee order</strong>
        {src === doc.file && <a href={doc.file} download>Download</a>}
        <button type="button" onClick={() => ref.current.close()}>Close</button>
      </header>
      {src === "missing" && <p className="adm-missing">This fee order has not been uploaded yet. Please contact the admissions office.</p>}
      {src && src !== "missing" && <iframe src={src} title={`${doc.name} fee order PDF`} />}
    </dialog>
  );
}

export default function Admissions({ contacts = [] }) {
  const [level, setLevel] = useState("B.Tech.");
  const [course, setCourse] = useState("B.Tech. / UG");
  const [doc, setDoc] = useState(null);
  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  const rows = COURSE_TABS[course];

  return (
    <div className="adm">
      <aside className="adm-side">
        <nav aria-label="Admission sections">
          {SECTIONS.map(([id, label]) => <button type="button" key={id} onClick={() => go(id)}>{label}</button>)}
        </nav>
        <div className="adm-help">
          <h3>Admissions helpline</h3>
          {contacts.map(([, phone]) => <a key={phone} href={`tel:${phone.replace(/\s/g, "")}`}><Icon name="phone" /> {phone}</a>)}
        </div>
      </aside>

      <div className="adm-main">
        <section id="fees">
          <h2>College fee</h2>
          <div className="adm-fees">
            {FEES.map((item) => (
              <article key={item.name}>
                <span>{item.name}</span>
                <strong>{item.fee}</strong>
                <small>{item.order}</small>
                <button type="button" onClick={() => setDoc(item)}>View G.O.</button>
              </article>
            ))}
          </div>
        </section>

        <section id="eligibility">
          <h2>Admission procedure and eligibility</h2>
          <Tabs label="Programme" names={Object.keys(ELIGIBILITY)} value={level} onChange={setLevel} />
          <div className="adm-card">{ELIGIBILITY[level]}</div>
        </section>

        <section id="courses">
          <h2>Courses offered</h2>
          <Tabs label="Course level" names={Object.keys(COURSE_TABS)} value={course} onChange={setCourse} />
          <div className="adm-table"><table>
            <thead><tr><th>Programme</th>{rows[0].length > 1 && <th>Intake</th>}</tr></thead>
            <tbody>{rows.map(([name, seats]) => <tr key={name}><td>{name}</td>{seats && <td>{seats}</td>}</tr>)}</tbody>
          </table></div>
        </section>

        <section id="scholarship">
          <h2>Scholarship</h2>
          <div className="adm-card">
            <p>The Government of Andhra Pradesh offers tuition fee reimbursement and scholarships to eligible students of:</p>
            <ul><li>B.Tech programmes (4 years)</li><li>B.Tech programmes (3 years, for diploma holders)</li></ul>
          </div>
        </section>

        <section id="category-b">
          <h2>Admission procedure under Category-B</h2>
          <div className="adm-banner">
            <p>Every year an advertisement is published in the leading newspapers about applications for admission to B.Tech, M.Tech, MCA and MBA courses.</p>
            <Link to="/admissions/category-b">Category-B application form</Link>
          </div>
        </section>

        <section id="documents">
          <h2>Documents to submit at admission</h2>
          <ol className="adm-docs">{DOCUMENTS.map((text) => <li key={text}>{text}</li>)}</ol>
        </section>
      </div>

      {doc && <PdfViewer doc={doc} onClose={() => setDoc(null)} />}
    </div>
  );
}
