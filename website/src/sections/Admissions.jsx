import SectionTitle from "../components/common/SectionTitle";
import Reveal from "../components/common/Reveal";
import Icon from "../components/common/Icon";
import Button from "../components/common/Button";

export default function Admissions() {
  return (
    <section id="admissions" className="section-padding bg-grey">
      <div className="container">
        <SectionTitle title="Admissions" highlight="at SVCN" />
        <div className="admissions-grid">
          <Reveal className="admissions-enquiry">
            <span className="admission-icon"><Icon name="calendar" /></span>
            <h3>Speak with admissions</h3>
            <p>Ask the admissions office about the application process, eligibility and deadlines for your preferred programme.</p>
            <Button to="/admissions" icon="arrow">View admissions information</Button>
          </Reveal>
          <Reveal className="panel admissions-details">
            <h3>Find your programme</h3>
            <ul className="tick-list small">
              {["Undergraduate programmes", "Postgraduate programmes", "Diploma programmes"].map((item) => <li key={item}><Icon name="check" />{item}</li>)}
            </ul>
            <Button to="/academics" variant="outline">Browse courses</Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
