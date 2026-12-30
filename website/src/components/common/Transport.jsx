import { useState } from "react";
import "./CampusPages.css";

// [route, stage points separated by ","]
const ROUTES = [
  ["Kothuru", "Podalakuru Road Center, DKW College, Iragalamma Gudi, Old Municipal Hospital, Santhapeta, Bosubomma, Atmakuru Bus Stand, V. Puram, Padugupadu, Highway"],
  ["Ayyappa Temple", "KVR, VRC, Gandhi Bomma, Kanakamahal, Atmakuru Bus Stand, Highway"],
  ["Mini Bypass", "Padarupalli, GVR College, RTO Office, BV Nagar, Annamayya Circle, Magunta Layout, Haranadapuram, Poole Statue, Old Check Post, Highway"],
  ["Pothireddy Palem", "Saluchinthala, Kovur, Padugupadu, Inamadugu Center, Highway"],
  ["Buchi", "Yallayapalem"],
  ["Mypadu", "Gangapatnam, Ravuru, Punnuru, JJ Peta, Indukuru Peta, Kothakaluva Narayana Reddy Peta, Highway"],
  ["Narukuru", "Allipuram, Highway"],
  ["Muthukuru", "Brahmadevi, Kakupalli, Dhanalakshmi Puram, Children’s Park, Highway"],
  ["Alluru", "Mopur, Thalamanchi"],
  ["Vidavaluru", "Parlapalli, Kodavaluru"],
];

export default function Transport() {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const found = ROUTES.filter((route) => route.join(" ").toLowerCase().includes(q));
  return (
    <div className="cp">
      <p className="cp-lead">College buses operate from Nellore, Kovur, Buchi, Mypadu, Narukuru, Muthukuru and Allur.</p>
      <label className="cp-search">Find your stop<input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Type a stop or route name" /></label>
      <p role="status" className="cp-count">{found.length} of {ROUTES.length} routes</p>
      <div className="cp-routes">
        {found.map(([name, stops]) => (
          <article key={name}>
            <h2><span>{ROUTES.findIndex((r) => r[0] === name) + 1}</span>{name}</h2>
            <ul>{stops.split(", ").map((stop) => <li key={stop}>{stop}</li>)}</ul>
          </article>
        ))}
      </div>
    </div>
  );
}
