import { Link } from "react-router-dom";
import "./Recruiters.css";

const LOGOS = [
  ["tcs", "Tata Consultancy Services"], ["infosys", "Infosys"], ["wipro", "Wipro"], ["deloitte", "Deloitte"], ["tiger-analytics", "Tiger Analytics"],
  ["247ai", "[24]7.ai"], ["amara-raja", "Amara Raja"], ["concentrix", "Concentrix"], ["efftronics", "Efftronics"], ["iqigai", "iqigai.ai"],
  ["k-systems", "K Systems"], ["tsp", "TestSeriesPro"], ["omega-healthcare", "Omega Healthcare"], ["rinex", "Rinex"], ["snovasys", "Snovasys"],
  ["jaaji", "Jaaji Technologies"], ["soft-suave", "Soft Suave"], ["technologics", "Technologics"], ["lucas-tvs", "Lucas-TVS"], ["delphi-tvs", "Delphi-TVS Technologies"],
];

// Companies visited in 2023-24, with salary offered in lakhs per annum.
export const VISITS = [
  ["APXOR", "6.0–8.0"], ["Delta X", "7.0"], ["Amphisoft", "5.0"], ["Tiger Analytics", "7.5"], ["Qurinom Solutions", "2.4"], ["Magnaquest", "4.0"],
  ["Webtech Developers", "4.0"], ["Reliance Graduate Engineer Trainee", "9.0"], ["Walmart Global Tech", ""], ["Accenture Fasttrack Recruitment", "4.0"],
  ["Sparrow Survey", "5.5"], ["Digital Trust Technologies", "4.5"], ["Alliant Group", "5.5"], ["Ebixcash", "3.5"], ["UTS Drive", "2.0"],
  ["Sutherland", "3.0"], ["Nelcast", "3.0"], ["TVS", "2.1"], ["Snovasys", "5.0–7.0"], ["Terralogic", "3.0"], ["TCS NQT", "3.36"],
  ["Mitsogo Technologies", "5.0"], ["Aficionado Technologies", "3.6"], ["Lenskart", "3.6"], ["Iopex", "4.0"], ["Jasmin Infotech", "2.4"],
  ["Capital Via", "3.6"], ["Infinity Learn", "4.0"], ["Intellipaat", "7.2"],
];

// The list is rendered twice so the loop has no gap; the copy is hidden from screen readers.
function Row({ items, reverse, seconds, render }) {
  return (
    <div className="rec-row">
      <div className={`rec-track${reverse ? " is-reverse" : ""}`} style={{ animationDuration: `${seconds}s` }}>
        {[0, 1].map((copy) => <ul key={copy} aria-hidden={copy === 1 || undefined} className={copy ? "rec-copy" : undefined}>{items.map(render)}</ul>)}
      </div>
    </div>
  );
}

const logo = ([file, name]) => <li className="rec-logo" key={file}><img src={`/img/recruiters/${file}.png`} alt={name} /></li>;
const visit = ([name, lpa]) => <li className="rec-chip" key={name}>{name}{lpa && <b>{lpa} LPA</b>}</li>;

// Home page layout: placement figures, placement cell note and a moving logo strip.
function Showcase() {
  return (
    <section id="placements" className="section-padding rec">
      <div className="container">
        <h2 className="rec-title">From learning engineering to building careers</h2>
        <div className="rec-top">
          <dl className="rec-stats">
            <div><dt>Highest salary offered</dt><dd>₹9.0 LPA</dd></div>
            <div><dt>Companies visited, 2023–24</dt><dd>{VISITS.length}</dd></div>
            <div><dt>Companies offering ₹5 LPA or more</dt><dd>{VISITS.filter(([, lpa]) => parseFloat(lpa) >= 5).length}</dd></div>
          </dl>
          <div className="rec-cell">
            <h3>A placement cell that connects students and industry</h3>
            <p>The Training and Placement Cell prepares students for recruitment through coaching, mentoring and career guidance.</p>
            <Link to="/placements">View placement details</Link>
          </div>
        </div>
        <div className="rec-panel">
          <p><strong>{LOGOS.length}+</strong> Companies recruiting</p>
          <Row items={LOGOS} seconds={60} render={logo} />
        </div>
      </div>
    </section>
  );
}

export default function Recruiters({ full = false }) {
  if (!full) return <Showcase />;
  return (
    <section id="placements" className="section-padding rec">
      <div className="container rec-head">
        <h2>Our recruiters, on and off campus</h2>
        <p>{VISITS.length} companies visited in 2023–24. Highest salary offered: ₹9.0 lakhs per annum.</p>
      </div>
      <Row items={LOGOS.slice(0, 10)} seconds={32} render={logo} />
      <Row items={LOGOS.slice(10)} seconds={36} render={logo} reverse />
      <Row items={VISITS} seconds={90} render={visit} />
    </section>
  );
}
