import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";

export default function PageHero({ title, subtitle }) {
  const ref = useRef(null);

  // Keeps the hero directly under the fixed header, whose height changes with screen size.
  useLayoutEffect(() => {
    const shell = ref.current.parentElement;
    const bars = [".navbar", ".announcement-ticker"].map((s) => document.querySelector(s)).filter(Boolean);
    const fit = () => {
      const height = bars.reduce((sum, bar) => sum + bar.offsetHeight, 0);
      shell.style.paddingTop = `${Math.max(0, height - (shell.getBoundingClientRect().top + window.scrollY))}px`;
    };
    const watch = new ResizeObserver(fit);
    bars.forEach((bar) => watch.observe(bar));
    fit();
    return () => watch.disconnect();
  }, []);

  return (
    <header ref={ref} className="gallery-hero">
      <Link className="gallery-back" to="/"><span aria-hidden="true">←</span> Back to Home</Link>
      <div className="gallery-brand">
        <img src="/img/svcn-official-emblem.png" alt="" width="84" height="83" />
        <div>
          <strong>Sree Venkateswara College of Engineering</strong>
          <span>An Autonomous Institution · Affiliated to JNTUA, Anantapur · Nellore</span>
        </div>
      </div>
      <h1>{title}</h1>
      {subtitle && <p>{subtitle}</p>}
    </header>
  );
}
