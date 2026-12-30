import Leaders from "./Leaders";
import Reveal from "./Reveal";

const SECTIONS = [
  ["Who we are", "Sree Venkateswara College of Engineering (SVCN) was established in 2011 by NRIs, under the Sree Venkateswara Educational Society, to provide quality technical education to rural youth."],
  ["Our campus", "The 11-acre green campus is surrounded by paddy fields at North Rajupalem, on the NH-5 bypass in Kodavalur, SPSR Nellore District, Andhra Pradesh."],
  ["Vision", "Be a best institute to originate and foster skilled engineers and create changemakers for the development of nation with a phenomenal wisdom with morals, values and societal responsibilities."],
  ["Mission", "To impart quality education through innovative teaching-learning, to strengthen research and entrepreneurship skills, and to produce engineers with moral values and social responsibility."],
  ["Academic programmes", "Diploma, B.Tech, M.Tech, BBA, BCA, MBA and MCA programmes across engineering, computer applications and management."],
  ["Campus life", "The college provides laboratories, a library, on-campus residence and sports, with transport for day scholars from Nellore, Mypadu, Buchireddypalem and Allur."],
];

const MILESTONES = [
  ["2011", "Started with an intake of 300 seats in five B.Tech programmes: CE, EEE, Mechanical, ECE and CSE."],
  ["2020", "Received ISO 9001:2015 certification."],
  ["2021–22", "AI & DS was added, with B.Tech intake reported as 540 seats across six programmes."],
];

export default function AboutDetails() {
  return (
    <>
      <Leaders />
      <div className="dept-grid">
        {SECTIONS.map(([title, text]) => <Reveal as="article" className="dept-card" key={title}><h2>{title}</h2><p>{text}</p></Reveal>)}
      </div>
      <Reveal className="about-journey">
        <h2>Our journey</h2>
        <ol>{MILESTONES.map(([year, text]) => <li key={year}><strong>{year}</strong><span>{text}</span></li>)}</ol>
      </Reveal>
    </>
  );
}
