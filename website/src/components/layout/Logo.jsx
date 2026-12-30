import { COLLEGE } from "../../data/content";

export default function Logo({ light = false }) {
  return (
    <span className={`logo ${light ? "logo-light" : ""}`} aria-label={COLLEGE.name}>
      <img className="logo-emblem" src="/img/svcn-official-emblem.png" alt="" width="84" height="83" />
      <span className="logo-words">
        <strong>Sree Venkateswara College of Engineering</strong>
        <b>(An Autonomous Institution)</b>
        <small>Approved by AICTE, New Delhi &amp; Permanently Affiliated to JNTUA, Anantapuram</small>
        <small>North Rajupalem (Village), Kodavaluru (Mandal), SPSR Nellore (Dist.) - 524316</small>
      </span>
    </span>
  );
}
