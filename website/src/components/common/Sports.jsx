import "./Sports.css";

const AIMS = [
  ["Friendly relations", "Encourage sportsmanship and friendly relations among departments and with other colleges."],
  ["Higher standards", "Raise the standard of sports in the college and develop values in students through sports."],
  ["Yearly tournaments", "Organise tournaments in different sports and games every year."],
];
const COMPETITION = [
  "All teams and individuals report at the respective ground or venue named by the event coordinator.",
  "A team or individual arriving late gives the opponent a walkover.",
  "Matches are played on a knockout basis.",
  "The referee’s decision is final in all matches.",
  "The Department of Physical Education and the coordinators conduct the draw.",
];
const SELECTION = [
  "Selection is based on game performance and playing ability.",
  "Character and discipline in the college are considered.",
  "Selected players must obey the rules of the department.",
  "A player found to be indisciplined is removed immediately.",
  "The Physical Director and sports coordinators select the college team.",
];
// [court, measurement in metres, number]
const COURTS = [
  ["Ball Badminton", "24 × 12", 1], ["Volleyball", "18 × 9", 1], ["Badminton", "13.40 × 6.10", 3], ["Throwball", "18.30 × 12.20", 1], ["Tennikoit", "12.2 × 5.5", 1],
  ["Gym Room", "8.382 × 7.416", 1], ["Table Tennis", "15.087 × 8.382", 1], ["Caroms", "15.087 × 8.382", 1], ["Chess", "15.087 × 8.382", 1], ["Yoga", "8.534 × 7.467", 1],
];
const MEMBERS = [
  ["Mr. R. Prasad", "Physical Director", "Coordinator"], ["Mr. V. Varun Kumar", "Mechanical", "Convenor"], ["Mr. P. V. Narasimha Swami", "ECE", "Member"],
  ["Ms. Moseena", "H&S", "Member"], ["Mr. D. Naresh", "Civil", "Member"], ["Mr. Sk. Riyaz", "MBA", "Member"], ["Mr. Abhinay Kumaar", "Mechanical", "Member"],
  ["Mr. P. Nagendra Babu", "CSE", "Member"], ["Mr. Ravi Kumar", "", "Member"], ["Ms. P. Bhargavi", "ECE", "Member"],
];
const STUDENTS = ["Chippala Yaswanth", "Navuru Venkat", "Thota Naga Charan", "Bommi Sunil Kumar", "Shaik Azeem"];
const PHOTOS = [
  ["volleyball-smash", "Volleyball smash"], ["kabaddi-raid", "Kabaddi raid"], ["indoor-games", "Indoor games room"], ["kabaddi-teams", "Kabaddi teams"],
  ["ball-badminton-court", "Ball badminton court"], ["kabaddi-tackle", "Kabaddi tackle"], ["throwball-girls", "Women’s court game"], ["volleyball-court", "Volleyball court"],
  ["kabaddi-catch", "Kabaddi catch"], ["volleyball-match", "Volleyball match"], ["kabaddi-kick", "Kabaddi match"],
];
const SECTIONS = [["objectives", "Objectives"], ["rules", "Rules and timings"], ["courts", "Facilities"], ["committee", "Committee"], ["photos", "Gallery"]];

const Rules = ({ title, items }) => <div className="sp-card"><h3>{title}</h3><ul>{items.map((text) => <li key={text}>{text}</li>)}</ul></div>;

export default function Sports() {
  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  return (
    <div className="sp">
      <nav className="sp-nav" aria-label="Sports sections">
        {SECTIONS.map(([id, label]) => <button type="button" key={id} onClick={() => go(id)}>{label}</button>)}
      </nav>

      <section className="sp-intro">
        <div>
          <h2>Sports and physical education</h2>
          <p>Games give students a clear goal while building physical fitness, teamwork and motor skills.</p>
          <p>They also teach fair play, respect for others, leadership, problem solving and communication.</p>
        </div>
        <img src="/img/sports/volleyball-smash.jpg" alt="Students playing volleyball" />
      </section>

      <section id="objectives">
        <h2>Objectives</h2>
        <div className="sp-three">{AIMS.map(([title, text]) => <div className="sp-card" key={title}><h3>{title}</h3><p>{text}</p></div>)}</div>
      </section>

      <section id="rules">
        <h2>Rules and timings</h2>
        <div className="sp-times">
          <div><span>Morning practice</span><strong>6:00 AM to 8:00 AM</strong></div>
          <div><span>Afternoon practice</span><strong>3:45 PM to 6:30 PM</strong></div>
        </div>
        <div className="sp-two"><Rules title="Competition rules" items={COMPETITION} /><Rules title="College team selection" items={SELECTION} /></div>
      </section>

      <section id="courts">
        <h2>Facilities</h2>
        <div className="sp-table"><table>
          <thead><tr><th>Court or room</th><th>Measurements (m)</th><th>Number</th></tr></thead>
          <tbody>{COURTS.map(([name, size, count]) => <tr key={name}><td>{name}</td><td>{size}</td><td>{count}</td></tr>)}</tbody>
        </table></div>
      </section>

      <section id="committee">
        <h2>Sports Committee, 2022–23</h2>
        <p>The committee supports the mission of the institute, improves the quality of campus life and builds sporting spirit.</p>
        <div className="sp-table"><table>
          <thead><tr><th>Name</th><th>Department or post</th><th>Position</th></tr></thead>
          <tbody>{MEMBERS.map(([name, dept, role]) => <tr key={name}><td>{name}</td><td>{dept || "—"}</td><td>{role}</td></tr>)}</tbody>
        </table></div>
        <h3 className="sp-sub">Student representatives</h3>
        <ul className="sp-chips">{STUDENTS.map((name) => <li key={name}>{name}</li>)}</ul>
      </section>

      <section id="photos">
        <h2>Gallery</h2>
        <div className="sp-gallery">{PHOTOS.map(([file, caption]) => <figure key={file}><img src={`/img/sports/${file}.jpg`} alt={caption} loading="lazy" /><figcaption>{caption}</figcaption></figure>)}</div>
      </section>
    </div>
  );
}
