
const LOGOS = [["aicte", "AICTE approved"], ["ugc", "UGC autonomous"], ["naac", "NAAC A grade"], ["nba", "NBA accredited"], ["iso", "ISO 9001:2015 certified"]];

export default function Affiliations() {
  return (
    <>
      <section className="affiliations">
        <h2>Affiliations and accreditations</h2>
        <p>Permanently affiliated to JNTUA, Anantapur</p>
        <div className="aff-window">
          <ul className="aff-track">
            {[...LOGOS, ...LOGOS].map(([key, label], i) => (
              <li key={i} aria-hidden={i >= LOGOS.length}><img src={`/img/campus/aff-${key}.png`} alt="" /><span>{label}</span></li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
