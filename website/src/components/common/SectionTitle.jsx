import Reveal from "./Reveal";

export default function SectionTitle({ title, highlight, subtitle, align = "center" }) {
  return (
    <Reveal className={`section-title text-${align}`}>
      <h2>{title} {highlight && <b>{highlight}</b>}</h2>
      {subtitle && <p>{subtitle}</p>}
    </Reveal>
  );
}
