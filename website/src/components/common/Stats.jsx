import { useCountUp, useInView } from "./hooks";
import { UG_DEPARTMENTS, PG_DEPARTMENTS } from "../../data/departmentList";

function Stat({ value, label }) {
  const [ref, inView] = useInView({ threshold: 0.4 });
  const count = useCountUp(value, inView, 1600);
  return <li ref={ref}><strong>{Math.round(count)}</strong><span>{label}</span></li>;
}

export default function Stats() {
  return (
    <ul className="svcn-stats">
      <Stat value={11} label="Acre campus" />
      <Stat value={UG_DEPARTMENTS.length} label="UG departments" />
      <Stat value={PG_DEPARTMENTS.length} label="PG programmes" />
    </ul>
  );
}
