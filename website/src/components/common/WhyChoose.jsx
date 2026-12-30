import Icon from "./Icon";
import "./WhyChoose.css";

const REASONS = [
  ["trophy", "NAAC 'A' Grade", "Accredited by the National Assessment and Accreditation Council."],
  ["shield", "Autonomous Institution", "UGC autonomous status, permanently affiliated to JNTUA, Anantapur."],
  ["ok", "NBA Accreditation", "Accredited programmes, with approval from AICTE, New Delhi."],
  ["brain", "Intel Unnati AI Lab", "A dedicated Artificial Intelligence lab, opened in 2023."],
  ["briefcase", "Placement Support", "29 companies visited in 2023–24, with offers up to ₹9.0 lakhs per annum."],
  ["building", "11-Acre Campus", "Library, hostel accommodation, sports and college transport."],
];

export default function WhyChoose() {
  return (
    <section className="section-padding why">
      <div className="container">
        <header>
          <span>Why SVCN</span>
          <h2>Why Choose SVCN?</h2>
          <p>Here is what students get at SVCN, an autonomous engineering college in Nellore.</p>
        </header>
        <ul>
          {REASONS.map(([icon, title, text], i) => (
            <li key={title}><i><Icon name={icon} /></i><b aria-hidden="true">0{i + 1}</b><h3>{title}</h3><p>{text}</p></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
