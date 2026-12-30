import { useState } from "react";
import "./CampusPages.css";

const u = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=900&q=85`;
const AREAS = [
  ["Dance and cultural events", u("1508700929628-666bc8bd84ea"), "Cultural activities give students a stage beyond the classroom. Classical, folk and western dance, group performances and event anchoring build confidence, stage presence and teamwork.", ["Freshers Day and college celebrations", "Solo and group dance performances", "Practice sessions that build coordination and discipline"]],
  ["Hackathons and technical events", u("1504384308090-c894fdcc538d"), "Hackathons challenge teams to turn an idea into a working solution within a fixed time. Students practise problem solving, coding, design and presentation, and learn from mentors and peers.", ["Team problem statements and rapid prototyping", "Coding contests and project expos", "Technical symposiums such as ELECSTA"]],
];

function Fresher({ n }) {
  const sources = [`/img/culturals/${n}.png`, `https://svcn.ac.in/wp-content/uploads/2022/04/${n}.png`];
  const [step, setStep] = useState(0);
  return step < sources.length ? <img src={sources[step]} alt={`Freshers Day photo ${n}`} loading="lazy" onError={() => setStep(step + 1)} /> : null;
}

export default function Activities() {
  return (
    <div className="cp">
      {AREAS.map(([title, image, text, points]) => (
        <div className="cp-feature" key={title}>
          <div><h2>{title}</h2><p>{text}</p><ul className="cp-bullets">{points.map((p) => <li key={p}>{p}</li>)}</ul></div>
          <img src={image} alt={`${title} (representative photo)`} onError={(e) => { e.currentTarget.style.display = "none"; }} />
        </div>
      ))}
      <h2>Freshers Day photos</h2>
      <div className="cp-gallery">{Array.from({ length: 13 }, (_, i) => <Fresher key={i} n={i + 1} />)}</div>
    </div>
  );
}
