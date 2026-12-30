import { Link } from "react-router-dom";
import { NEWS } from "../data/content";
import Icon from "../components/common/Icon";
import "./NewsBoard.css";

const TAGS = { "exam-script-notice": "Examination", "btech-orientation-2025": "Academic", "diploma-orientation-2024": "Academic" };
const link = (item) => `/${item.category.toLowerCase()}/${item.slug}`;

function Panel({ title, icon, items, tagged }) {
  return (
    <div className="nb-panel">
      <h2><Icon name={icon} />{title}</h2>
      <ul>
        {items.map((item) => (
          <li key={item.slug}>
            {tagged ? <span>{TAGS[item.slug]}</span> : <Icon name="calendar" />}
            <Link to={link(item)}>{item.title}<small>{item.date}</small></Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function NewsBoard() {
  return (
    <section id="news" className="section-padding nb">
      <div className="container nb-grid">
        <Panel title="Announcements" icon="news" tagged items={NEWS.filter((item) => TAGS[item.slug])} />
        <Panel title="Latest News" icon="calendar" items={NEWS.filter((item) => !TAGS[item.slug])} />
      </div>
    </section>
  );
}
