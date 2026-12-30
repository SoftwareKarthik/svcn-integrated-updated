import ProgramCards from "./ProgramCards";
import { UG_DEPARTMENTS, PG_DEPARTMENTS } from "../../data/departmentList";
import { DIPLOMAS } from "../../data/content";

export const departmentCards = (list) => list.map(([id, tag, title]) => ({ id, tag, title, to: `/departments/${id}` }));
export const diplomaCards = DIPLOMAS.map(({ slug, tag, title, to }) => ({ id: slug, tag, title, to }));

export default function Academics() {
  return [
    ["Undergraduate departments", departmentCards(UG_DEPARTMENTS)],
    ["Postgraduate departments", departmentCards(PG_DEPARTMENTS)],
    ["Diploma programmes", diplomaCards],
  ].map(([title, items]) => <section className="pc-level" key={title}><h2>{title}</h2><ProgramCards items={items} /></section>);
}
