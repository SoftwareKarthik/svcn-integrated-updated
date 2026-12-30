import { useEffect, useState } from "react";
import "./HomeSlideshow.css";

const slides = [
  "Guests arriving at the SVCN campus entrance",
  "Presentation of a commemorative cheque on stage",
  "Guest on stage during a college celebration",
  "Two performers singing on stage",
  "Guests gathered on stage during a college event",
  "Presentation of the Infinity college magazine",
  "Presentation of a memento on stage",
  "Group portrait of performers in traditional costumes",
];

export default function HomeSlideshow() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % slides.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="svcn-home-slideshow" aria-label="SVCN campus and events slideshow">
      {slides.map((alt, index) => (
        <img
          key={alt}
          className={index === active ? "is-current" : undefined}
          src={"/img/svcn-home-event-" + (index + 1) + ".jpg"}
          alt={alt}
          aria-hidden={index !== active}
          fetchpriority={index === 0 ? "high" : "low"}
          decoding="async"
        />
      ))}
    </section>
  );
}
