import { Link } from "react-router-dom";
import { COLLEGE } from "../data/content";
import "./Hero.css";

export default function Hero() {
  return (
    <section id="home" className="home-hero" aria-label="SVCN campus">
      <video
        className="home-hero-video"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster="/img/svcn-home-event-1.jpg"
        aria-hidden="true"
        tabIndex={-1}
      >
        <source src="/videos/svcn-campus.mp4" type="video/mp4" />
      </video>
      <div className="home-hero-actions">
        <Link to="/admissions">Admissions</Link>
        <Link to="/contact" className="is-apply">Apply Now</Link>
      </div>
      <div className="home-hero-caption">
        <p>{COLLEGE.name}</p>
        <h1>Where Knowledge Shapes the Future.</h1>
      </div>
    </section>
  );
}
