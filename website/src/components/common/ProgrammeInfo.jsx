import "./ProgrammeInfo.css";

const Bullets = ({ items }) => <ul className="prog-list">{items.map((item) => <li key={item}>{item}</li>)}</ul>;

export function Details({ info }) {
  const rows = [["Duration", info.duration], ["Published intake", info.intake], ["Admission", info.admission], ["Eligibility", info.eligibility]].filter(([, value]) => value);
  return (
    <>
      {rows.length > 0 && <dl className="prog-rows">{rows.map(([term, value]) => <div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}</dl>}
      {info.higher && <><h3>Higher studies</h3><Bullets items={info.higher} /></>}
    </>
  );
}

export function Curriculum({ info }) {
  return (
    <>
      <h3>Core subjects</h3><Bullets items={info.subjects} />
      <h3>Practical work and skills</h3><Bullets items={info.skills} />
      <p className="prog-note">This is an outline. The exact subjects follow the {info.duration === "3 years" ? "SBTET Andhra Pradesh" : "JNTUA"} syllabus for your batch.</p>
    </>
  );
}

export function Explore({ info }) {
  return (
    <>
      {info.years && <><h3>Year by year</h3><ul className="prog-years">{info.years.map((year) => <li key={year}>{year}</li>)}</ul></>}
      {info.tools && <><h3>Tools you may work with</h3><Bullets items={info.tools} /><h3>Project ideas</h3><Bullets items={info.projects} /><h3>Where graduates can work</h3><Bullets items={info.sectors} /></>}
    </>
  );
}

// Full view used on the course pages (all diploma and programme pages).
export default function ProgrammeInfo({ info }) {
  return (
    <div className="prog">
      <section><h2>About the programme</h2><p>{info.overview}</p></section>
      <section><h2>Admission and duration</h2><Details info={info} /></section>
      <section><h2>What you study</h2><Curriculum info={info} /></section>
      {info.tools && <section><h2>Study plan, tools and projects</h2><Explore info={info} /></section>}
      {info.careers && <section><h2>Career roles</h2><Bullets items={info.careers} /></section>}
    </div>
  );
}
