import { useState } from "react";
import { COLLEGE } from "../data/content";
import "./Faq.css";

const FAQS = [
  ["Which programmes does SVCN offer?", "SVCN offers Diploma, undergraduate and postgraduate programmes in engineering, computer applications and management.\nB.Tech. branches include CSE and its specialisations (AI, AI & ML, AI & DS, Data Science, Cyber Security), ECE, EEE and Mechanical Engineering.\nPostgraduate options are M.Tech., MBA and MCA. Diploma courses include Computer, ECE, EEE, Mechanical, AI and AI & ML."],
  ["What is the eligibility for admission?", "B.Tech.: Intermediate with Mathematics, Physics and Chemistry. 70% of seats are filled under the Convenor quota through AP EAPCET and 30% under the Management quota.\nMBA: a bachelor’s degree with 45% marks and AP ICET. MCA: a bachelor’s degree with Mathematics at 10+2 or degree level, and AP ICET.\nM.Tech.: admission based on GATE or PGECET score, with Category-B seats as per Government of AP norms."],
  ["Which documents are needed for admission?", "Bring your Transfer or School Leaving Certificate, SSLC and Intermediate or equivalent marks cards and Study Certificate.\nAlso bring Aadhaar and address proof, 6 recent passport size photographs and the anti-ragging affidavit. Caste and income certificates are needed where applicable."],
  ["Is SVCN autonomous and accredited?", "Yes. SVCN is a UGC autonomous institution, permanently affiliated to JNTUA, Anantapur.\nIt is approved by AICTE, New Delhi, holds NAAC A grade and NBA accreditation, and is ISO 9001:2015 certified."],
  ["How are the placements?", "29 companies visited in 2023–24, and the highest salary offered was ₹9.0 lakhs per annum.\nThe Training and Placement Cell supports students with coaching, mentoring and career guidance, including aptitude, communication and interview preparation."],
  ["What facilities are there for hostel students?", "Hostel rooms are shared, with cots, storage and study space. There is a common dining hall, drinking water, fixed quiet study hours and security staff.\nAdmission depends on availability, needs an application signed by the student and parent or guardian, and is for one academic year."],
  ["What can students use in the library?", "The library offers DELNET, National Digital Library, JNTUA Consortium, Taylor & Francis and J-GATE resources.\nThere are also digital library terminals, English and Telugu newspapers and photocopying. Students should carry their ID cards."],
  ["Does the college provide transport?", "Yes. College buses operate from Nellore, Kovur, Buchi, Mypadu, Narukuru, Muthukuru and Allur.\nSee the Transport page under Campus for route details."],
  ["Where is the campus and how can I contact the college?", `${COLLEGE.address}.\nPhone: ${COLLEGE.phone}. Email: ${COLLEGE.email}.`],
];

export default function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="section-padding faq">
      <div className="container faq-grid">
        <header>
          <span>FAQs</span>
          <h2>Frequently asked questions</h2>
          <p>Quick answers about programmes, admissions, placements and campus life at Sree Venkateswara College of Engineering, Nellore.</p>
        </header>
        <div>
          {FAQS.map(([question, answer], i) => (
            <div className={`faq-item${open === i ? " is-open" : ""}`} key={question}>
              <h3><button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}><b>{String(i + 1).padStart(2, "0")}</b>{question}<i aria-hidden="true">{open === i ? "−" : "+"}</i></button></h3>
              {open === i && <p>{answer}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
