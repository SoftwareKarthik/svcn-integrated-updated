import { Link } from "react-router-dom";
import { COLLEGE, NEWS } from "../../data/content";
import { COMMITTEES } from "../../data/committees";
import * as sample from "../../data/sampleContent";
import ProgramCards from "./ProgramCards";
import { departmentCards } from "./Academics";
import { UG_DEPARTMENTS, PG_DEPARTMENTS } from "../../data/departmentList";
import Recruiters from "./Recruiters";
import "./CampusPages.css";
import "./PageExtras.css";

const Section = ({ title, children }) => <section className="px-section"><header><h2>{title}</h2></header>{children}</section>;
const Cards = ({ items }) => <div className="cp-cards">{items.map(([title, text]) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div>;
const News = ({ category }) => (
  <div className="px-news">{NEWS.filter((n) => n.category === category).map((n) => (
    <Link key={n.slug} to={`/${category.toLowerCase()}/${n.slug}`}><time>{n.date}</time><h3>{n.title}</h3><p>{n.text}</p><span>Read more →</span></Link>
  ))}</div>
);

const CAMPUS = [
  ["/facilities/nss", "NSS Activities", "Community service, special camps and national observances."],
  ["/facilities/activities", "Extra and co-curricular", "Dance, cultural events, hackathons and technical activities."],
  ["/alumni", "Alumni", "Alumni association, committee, meets and photographs."],
];

const PAGES = {
  "/events": () => <>
    <Section title="Campus life"><div className="px-news">{CAMPUS.map(([to, title, text]) => <Link key={to} to={to}><h3>{title}</h3><p>{text}</p><span>Explore →</span></Link>)}</div></Section>
    <Section title="College events"><News category="Events" /></Section>
    <Section title="Annual calendar highlights"><Cards items={sample.EVENT_IDEAS} /></Section>
  </>,
  "/notifications": () => <>
    <Section title="Examination notices"><News category="Notifications" /></Section>
    <Section title="General notices"><Cards items={sample.NOTICES} /></Section>
  </>,
  "/facilities/laboratories": () => <Section title="Department laboratories"><Cards items={sample.LABS} /></Section>,
  "/placements": () => <>
    <Section title="Training programmes"><Cards items={sample.TRAINING} /></Section>
    <Section title="Placement process"><ol className="px-steps">{sample.PLACEMENT_STEPS.map((step) => <li key={step}>{step}</li>)}</ol></Section>
    <Recruiters full />
  </>,
  "/research": () => {
    const cell = COMMITTEES.find((c) => c.id === "rnd");
    return <>
      <Section title="Research areas"><Cards items={sample.RESEARCH_AREAS} /></Section>
      <Section title="R&D Cell responsibilities"><ul className="px-list">{cell.functions.map((f) => <li key={f}>{f}</li>)}</ul></Section>
      <Section title="R&D Cell members"><Cards items={cell.members.map(([name, post, role]) => [name, `${post} · ${role}`])} /></Section>
    </>;
  },
  "/departments": () => <>
    <Section title="Undergraduate departments"><ProgramCards items={departmentCards(UG_DEPARTMENTS)} /></Section>
    <Section title="Postgraduate departments"><ProgramCards items={departmentCards(PG_DEPARTMENTS)} /></Section>
  </>,
  "/contact": () => <>
    <Section title="Office hours"><Cards items={sample.OFFICE_HOURS} /></Section>
    <Section title="Find us"><iframe className="px-map" title="Map showing SVCN" loading="lazy" src={`https://www.google.com/maps?q=${encodeURIComponent(`${COLLEGE.name}, North Rajupalem, Nellore`)}&output=embed`} /></Section>
  </>,
};

export const hasExtras = (path) => Object.hasOwn(PAGES, path);

export default function PageExtras({ path }) {
  return hasExtras(path) ? PAGES[path]() : null;
}
