import { Link } from "react-router-dom";
import { COLLEGE, QUICK_LINKS, USEFUL_INFO } from "../../data/content";
import Icon from "../common/Icon";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="sfx-brand">
          <img src="/img/svcn-official-emblem.png" alt="" width="84" height="83" />
          <div>
            <strong>{COLLEGE.name}</strong>
            <span>An Autonomous Institution. Approved by AICTE and permanently affiliated to JNTUA, Anantapur.</span>
          </div>
          <Link className="sfx-cta" to="/admissions">Admission enquiry</Link>
        </div>
        <div className="sfx-grid">
          <div>
            <h4>About the college</h4>
            <p>Engineering, technology and management education in Nellore.</p>
          </div>
          {[["Quick links", QUICK_LINKS], ["Useful information", USEFUL_INFO]].map(([label, links]) => (
            <nav key={label} aria-label={label}>
              <h4>{label}</h4>
              <ul>{links.map((link) => <li key={link.to}><Link to={link.to}>{link.label}</Link></li>)}</ul>
            </nav>
          ))}
          <address>
            <h4>Get in touch</h4>
            <p><Icon name="pin" /><span>{COLLEGE.address}</span></p>
            <p><Icon name="phone" /><a href="tel:+917032642099">{COLLEGE.phone}</a></p>
            <p><Icon name="mail" /><a href={`mailto:${COLLEGE.email}`}>{COLLEGE.email}</a></p>
          </address>
        </div>
      </div>
      <div className="sfx-bottom"><div className="container">© {new Date().getFullYear()} {COLLEGE.name}. All rights reserved.</div></div>
    </footer>
  );
}
