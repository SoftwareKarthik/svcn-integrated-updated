import { Link } from "react-router-dom";
import { NEWS } from "../data/content";
import Icon from "../components/common/Icon";

function AnnouncementGroup({ duplicate = false }) {
  return (
    <div className="announcement-ticker__group" aria-hidden={duplicate || undefined}>
      {NEWS.map((item) => (
        <span className="announcement-ticker__item" key={item.slug}>
          <span className="announcement-ticker__dot" aria-hidden="true" />
          <Link to={`/${item.category.toLowerCase()}/${item.slug}`} tabIndex={duplicate ? -1 : undefined}>
            {item.title} <span aria-hidden="true">·</span> {item.date}
          </Link>
        </span>
      ))}
    </div>
  );
}

export default function AnnouncementTicker() {
  return (
    <>
      <div className="announcement-ticker-spacer" aria-hidden="true" />
      <section className="announcement-ticker" aria-label="College announcements">
        <Link to="/notifications" className="announcement-ticker__label"><Icon name="news" /> Announcements</Link>
        <div className="announcement-ticker__viewport">
          <div className="announcement-ticker__track"><AnnouncementGroup /><AnnouncementGroup duplicate /></div>
        </div>
      </section>
    </>
  );
}
