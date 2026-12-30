import { useState } from "react";
import { Link } from "react-router-dom";
import Icon from "../components/common/Icon";
import { departmentCards, diplomaCards } from "../components/common/Academics";
import { UG_DEPARTMENTS, PG_DEPARTMENTS } from "../data/departmentList";
import "./Programs.css";

const LEVELS = { Undergraduate: departmentCards(UG_DEPARTMENTS), Postgraduate: departmentCards(PG_DEPARTMENTS), Diploma: diplomaCards };

export default function Programs() {
  const [level, setLevel] = useState("Undergraduate");
  return (
    <section id="departments" className="section-padding interest">
      <div className="container" id="academics">
        <div className="interest-intro">
          <span className="interest-label">Programs</span>
          <h2>What's Your Interest?</h2>
          <p>Choose a level to see the programmes offered at SVCN.</p>
          <Link className="interest-cta" to="/academics">Explore Our Programs</Link>
        </div>
        <div className="interest-panel">
        <div className="interest-tabs" role="tablist" aria-label="Programme level">
          {Object.keys(LEVELS).map((name) => <button type="button" role="tab" key={name} aria-selected={name === level} onClick={() => setLevel(name)}>{name}</button>)}
        </div>
        <ul className="interest-list" role="tabpanel" aria-label={`${level} programmes`}>
          {LEVELS[level].map(({ id, title, tag, to }) => (
            <li key={id}><Link to={to}><span>{title}{title.includes("(") || title === tag ? "" : ` (${tag})`}</span><Icon name="next" /></Link></li>
          ))}
        </ul>
        </div>
      </div>
    </section>
  );
}
