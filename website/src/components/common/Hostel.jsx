import { useState } from "react";
import "./CampusPages.css";

const PHOTO = "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=1400&q=85";
const FACILITIES = [
  ["Rooms", "Shared rooms with cots, storage and study space, with ventilation and natural light."],
  ["Mess and dining", "A common dining hall serving daily meals, supervised by the Mess Incharge."],
  ["Water and power", "Drinking water and electricity for daily living and evening study."],
  ["Study time", "Fixed quiet hours so that every resident can study without disturbance."],
  ["Care and safety", "A Hostel Incharge and security staff look after residents and visitor entry."],
  ["Recreation", "Residents can use campus sports and games during the permitted timings."],
];
const RULES = {
  "Admission": ["Hostel admission is subject to availability and an application signed by the student and parent or guardian.", "Residents must submit the required documents, photographs and an anti-ragging affidavit.", "Admission is for one academic year and is renewed only with good conduct."],
  "Daily discipline": ["Residents must follow the notified timings for entry, meals and study hours.", "Leaving the hostel at night or going home needs prior permission from the Hostel Incharge, with parent consent.", "Attendance in the hostel may be taken every evening.", "Silence must be maintained during study and sleeping hours."],
  "Rooms and property": ["Keep rooms, corridors and washrooms clean.", "Do not change rooms without permission.", "Damage to furniture, fittings or other property is charged to those responsible.", "Switch off lights and fans when leaving the room. Heaters and cooking appliances are not permitted.", "Residents are responsible for their own valuables."],
  "Conduct and safety": ["Ragging in any form is strictly prohibited and leads to strict disciplinary and legal action.", "Smoking, alcohol, drugs and weapons are strictly forbidden.", "Visitors are allowed only in the visiting area, with permission and an entry in the register.", "Report illness, emergencies or grievances to the Hostel Incharge without delay."],
};

export default function Hostel() {
  const [tab, setTab] = useState("Admission");
  return (
    <div className="cp">
      <div className="cp-feature">
        <div>
          <h2>A home on campus</h2>
          <p>The SVCN hostel gives students from distant places a place to stay on the North Rajupalem campus, close to classrooms, laboratories and the Central Library.</p>
          <p>Hostel life builds independence, time management and friendship. Students learn to share space, respect one another and balance study with rest and recreation.</p>
          <p>The hostel is looked after by the Hostel Incharge and the Mess Incharge under the college administration. Parents and students can contact the college for current availability and fees.</p>
        </div>
        <img src={PHOTO} alt="Hostel accommodation (representative photo)" onError={(e) => { e.currentTarget.style.display = "none"; }} />
      </div>
      <h2>Hostel facilities</h2>
      <div className="cp-cards">{FACILITIES.map(([title, text]) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div>
      <h2>Rules and regulations</h2>
      <div className="cp-layout">
        <div className="cp-tabs" role="tablist" aria-label="Hostel rules">{Object.keys(RULES).map((name) => <button type="button" role="tab" key={name} aria-selected={name === tab} onClick={() => setTab(name)}>{name}</button>)}</div>
        <section className="cp-panel" role="tabpanel"><h2>{tab}</h2><ol>{RULES[tab].map((text) => <li key={text}>{text}</li>)}</ol></section>
      </div>
    </div>
  );
}
