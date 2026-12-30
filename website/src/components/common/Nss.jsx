import "./CampusPages.css";

const OBJECTIVES = ["Understand the community in which they work.", "Understand themselves in relation to their community.", "Identify the needs and problems of the community and their solutions.", "Develop the competence required for group living and sharing.", "Acquire leadership qualities and a democratic attitude.", "Encourage national integration and develop the capacity to meet emergencies and national disasters."];
const INFO = [
  ["Motto: Not Me But You", "The motto reflects democratic living and selfless service. It helps students appreciate other points of view and show consideration to other living beings, recognising that the welfare of an individual depends on the welfare of society."],
  ["Badge", "The NSS symbol is embossed on the badge. The eight bars in the wheel represent the 24 hours of a day. Red shows that volunteers are lively, active and full of high spirit. Navy blue indicates the cosmos, of which NSS is a tiny part, ready to contribute to the welfare of mankind."],
  ["Aim", "To inculcate social welfare in students and serve society without bias. Volunteers help the needy live with dignity, learn from people in villages, and provide food, clothing and first aid to victims of natural and man-made disasters."],
  ["NSS Day", "NSS was launched on 24 September 1969, the birth centenary year of the Father of the Nation. 24 September is celebrated every year as NSS Day."],
];
const ACTIVITIES = [["11-08-2023", "Meri Mati Mera Desh"], ["18-08-2023", "Sensitization and Awareness Programme on Anti-Ragging"], ["04-10-2023", "Panch Pran Pledge"], ["06-10-2023", "Amrit Kalash Yatra"], ["10-10-2023", "Amrit Vatikas of Saplings"], ["18-10-2023", "Khadi Mohotsav"], ["31-10-2023", "Rashtriya Ekta Diwas Pledge"], ["31-10-2023", "Sardar Vallabhbhai Patel Jayanthi"]];

export default function Nss() {
  return (
    <div className="cp">
      <div className="cp-feature cp-feature-logo">
        <div>
          <h2>About NSS</h2>
          <p>The National Service Scheme is a public service programme of the Government of India, run by the Department of Youth Affairs and Sports. Launched in 1969, Gandhiji’s centenary year, it develops students’ personality through community service.</p>
          <p>The NSS unit of SVCN helps shape students into humane and responsible citizens. It holds seven-day special camps in adopted villages and activities on campus, giving students experience of group living, shared responsibility and constant interaction with the community.</p>
        </div>
        <img src="/img/nss/logo.png" alt="National Service Scheme badge" width="150" height="150" />
      </div>
      <h2>Objectives</h2>
      <div className="cp-cards">{OBJECTIVES.map((text, i) => <article key={text}><h3>{String(i + 1).padStart(2, "0")}</h3><p>{text}</p></article>)}</div>
      <div className="cp-cards cp-cards-two">{INFO.map(([title, text]) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div>
      <h2>Activities, 2023–24</h2>
      <div className="cp-table"><table><thead><tr><th>Date</th><th>Activity</th></tr></thead><tbody>{ACTIVITIES.map(([date, name]) => <tr key={name}><td>{date}</td><td>{name}</td></tr>)}</tbody></table></div>
      <div className="cp-contact"><h3>Dr. T. Subrahmanyam, Programme Officer</h3><a href="mailto:tsmanyam123@gmail.com">tsmanyam123@gmail.com</a><a href="tel:+919441988548">+91 9441988548</a></div>
    </div>
  );
}
