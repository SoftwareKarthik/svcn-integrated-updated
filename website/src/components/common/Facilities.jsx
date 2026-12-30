import { useState } from "react";
import { Link } from "react-router-dom";
import "./CampusPages.css";

const u = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=800&h=500&q=80`;
// Save your own photo as public/img/facilities/<id>.jpg to replace the online one.
const ITEMS = [
  ["library", "Central Library", "14,547 volumes, a digital library and seating for 150 users.", u("1521587760476-6c12a4b040da")],
  ["sports", "Sports Club", "Courts, indoor games, a gym room and yearly tournaments.", "/img/sports/volleyball-smash.jpg"],
  ["residence", "Hostel", "On-campus residence for students.", u("1555854877-bab0e564b8d5")],
  ["transport", "Transport", "College buses on 10 routes from Nellore and nearby places.", "/img/facilities/transport.jpg"],
  ["laboratories", "Laboratories", "Department laboratories for practical work.", u("1581092160562-40aa08e78837")],
];

function Photo({ id, online }) {
  const local = `/img/facilities/${id}.jpg`;
  const sources = id === "transport" ? ["/img/facilities/transport.webp", local] : [local, online];
  const [step, setStep] = useState(0);
  return step < sources.length ? <img src={sources[step]} alt="" onError={() => setStep(step + 1)} /> : <span className="cp-blank" />;
}

export default function Facilities() {
  return (
    <div className="cp cp-facilities">
      {ITEMS.map(([id, title, text, image]) => (
        <Link key={id} to={`/facilities/${id}`}>
          <Photo id={id} online={image} />
          <div><h2>{title}</h2><p>{text}</p><span>Visit {title} →</span></div>
        </Link>
      ))}
    </div>
  );
}
