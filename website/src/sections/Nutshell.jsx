import Icon from "../components/common/Icon";
import { COURSES } from "../data/content";
import "./Nutshell.css";

const count = (level) => COURSES.filter((course) => course.level === level).length;

const FACTS = [
  ["calendar", "Established", "2011"],
  ["building", "Green campus", "11 acres"],
  ["cap", "Undergraduate programmes", count("Undergraduate")],
  ["students", "Postgraduate programmes", count("Postgraduate")],
  ["gear", "Diploma programmes", count("Diploma")],
  ["library", "Library volumes", "14,547"],
  ["bus", "College bus routes", "10"],
  ["briefcase", "Companies visited, 2023–24", "29"],
];

export default function Nutshell() {
  return (
    <section className="section-padding nut" aria-labelledby="nut-title">
      <div className="container">
        <h2 id="nut-title">SVCN in a nutshell</h2>
        <ul>
          {FACTS.map(([icon, label, value]) => (
            <li key={label}>
              <Icon name={icon} />
              <div><h3>{label}</h3><p>{value}</p></div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
