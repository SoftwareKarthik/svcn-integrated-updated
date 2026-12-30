import PageHero from "../components/common/PageHero";
import Reveal from "../components/common/Reveal";
import "../styles/vision.css";

const VISION = "Be a best institute to originate and foster skilled engineers and create changemakers for the development of nation with a phenomenal wisdom with morals, values and societal responsibilities.";

const VISION_POINTS = [
  "Nurture engineers who combine sound technical skill with practical thinking.",
  "Encourage students to lead positive change and contribute to the nation’s progress.",
  "Build character alongside knowledge, so that learning is guided by ethics and responsibility.",
];

const MISSION = [
  ["M1", "Quality education", "To impart graduates with quality education and use innovative teaching-learning process to excel in their careers.",
    ["Strengthen fundamentals through classroom teaching and laboratory practice.", "Use projects, internships and new teaching methods to make learning active.", "Prepare students for employment, higher studies and lifelong learning."]],
  ["M2", "Research and entrepreneurship", "To build an ecosystem and play a vital role in strengthening innovative research and entrepreneurship skills among graduates.",
    ["Encourage curiosity and problem-based project work.", "Support students and faculty in research, publications and patents.", "Help promising ideas grow into useful products and ventures."]],
  ["M3", "Values and social responsibility", "To produce engineers with moral values and social responsibility, and address societal needs for better nation.",
    ["Promote honesty, discipline and respect in professional life.", "Connect engineering work with the needs of local and rural communities.", "Encourage service, teamwork and care for the environment."]],
];

const Points = ({ list }) => <ul className="vm-points">{list.map((text, i) => <li key={text} style={{ "--i": i }}>{text}</li>)}</ul>;

export default function VisionMission() {
  return (
    <main className="portal-page-shell">
      <PageHero title="Vision & Mission" subtitle="What we aspire to be, and how we work towards it." />
      <div className="container vm-body">
        <Reveal className="vm-vision">
          <h2>Our Vision</h2>
          <blockquote>{VISION}</blockquote>
          <Points list={VISION_POINTS} />
        </Reveal>
        <h2 className="vm-title">Our Mission</h2>
        <div className="vmx-grid">
          {MISSION.map(([code, title, statement, points]) => (
            <Reveal className="vm-cell" key={code}>
              <article className="vmx-card">
                <span className="vm-badge">{code}</span>
                <h3>{title}</h3>
                <p>{statement}</p>
                <Points list={points} />
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </main>
  );
}
