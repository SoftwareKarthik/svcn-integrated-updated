import { Link } from "react-router-dom";
import Icon from "./Icon";
import "./ProgramCards.css";

// items: [{ id, title, tag, to }]
export default function ProgramCards({ items }) {
  return (
    <div className="pc-grid">
      {items.map(({ id, title, tag, to }) => (
        <Link className="pc-card" to={to} key={id}>
          <span className="pc-tag">{tag}</span>
          <h3>{title}</h3>
          <span className="pc-more">View details <Icon name="arrow" /></span>
        </Link>
      ))}
    </div>
  );
}
