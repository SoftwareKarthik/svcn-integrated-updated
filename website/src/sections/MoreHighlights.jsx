import SectionTitle from "../components/common/SectionTitle";
import Recruiters from "../components/common/Recruiters";
import Icon from "../components/common/Icon";

// Items marked "placeholder" must be replaced with data confirmed by the college.
const todo = "Placeholder: details awaited from the college.";
const card = (title, text, icon, image) => ({ title, text, icon, image });

function Block({ id, title, highlight, items, grey }) {
  return (
    <section id={id} className={`section-padding${grey ? " bg-grey" : ""}`}>
      <div className="container">
        <SectionTitle title={title} highlight={highlight} />
        <div className="grid grid-3">
          {items.map((item) => (
            <article className="portal-highlight-card svcn-home-card" key={item.title + item.text}>
              <span className="portal-highlight-icon"><Icon name={item.icon} /></span>
              <h3>{item.title}</h3><p>{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}


export default function MoreHighlights() {
  return (
    <>
      <Recruiters />
    </>
  );
}
