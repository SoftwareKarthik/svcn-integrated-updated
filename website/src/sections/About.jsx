import { ABOUT } from "../data/content";
import Reveal from "../components/common/Reveal";
import "./About.css";

export default function About() {
  const { intro, details } = ABOUT;
  return (
    <section id="about" className="section-padding ab">
      <div className="container">
        <div className="ab-grid">
          <Reveal className="ab-copy">
            <span>Campus</span>
            <h2>A campus built for your ambitions</h2>
            <p>{intro}</p>
            <p>{details}</p>
            <p>SVCN is a UGC autonomous institution, approved by AICTE, New Delhi and permanently affiliated to JNTUA, Anantapur. It holds NAAC A grade, NBA accreditation and ISO 9001:2015 certification.</p>
          </Reveal>
          <Reveal className="ab-media" delay={120}>
            <img src="/img/svcn-college-building.jpg" alt="Sree Venkateswara College of Engineering main building" width="1000" height="600" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}