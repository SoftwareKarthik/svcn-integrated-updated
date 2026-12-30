import { useState } from "react";
import "./CampusPages.css";

const MEMBERS = [["Mujahid Shaik", "President", "Assistant Professor"], ["Sajid Shaik", "Vice President", "Manager"], ["Naresh Daram", "Secretary", "Assistant Professor"], ["Ravali Mannarapu", "Joint Secretary", "PG Student"], ["Rajitha Thati", "Treasurer", "PG Student"], ["Sardar Khan Patan", "EC Member", "Civil Engineer"]];
const PHOTOS = [1, 2, 3, 4, 5, 6];

export default function Alumni() {
  const [tab, setTab] = useState("Welcome");
  const panels = {
    Welcome: <>
      <p>Welcome to the official network of the alumni of Sree Venkateswara College of Engineering, North Rajupalem, Nellore. It is a platform for SVCN alumni to connect with each other and strengthen the relationships formed at the college.</p>
      <p>Here you can see an overview of the alumni association’s activities and its role in networking, collaboration and support for activities at SVCN.</p>
    </>,
    Registration: <>
      <p>Sree Venkateswara College of Engineering Alumni Association is registered under the Andhra Pradesh Societies Registration Act, 2001. Registration No. 76 of 2020, dated 4 August 2020.</p>
      <img className="cp-doc" src="/img/alumni/registration.jpg" alt="Certificate of registration of the alumni association" />
    </>,
    Committee: <div className="cp-table"><table><thead><tr><th>Name</th><th>Position</th><th>Occupation at registration</th></tr></thead><tbody>{MEMBERS.map((row) => <tr key={row[0]}>{row.map((c, i) => <td key={i}>{c}</td>)}</tr>)}</tbody></table></div>,
    Activities: <>
      <h3>Alumni Interaction</h3>
      <p>Alumni are invited back to campus to meet students and faculty, revisit memories and share their experience. The gallery shows one such meet; the press report mentions students of the 2015–2020 period gathering at the college.</p>
      <img className="cp-doc" src="/img/alumni/press.jpg" alt="Telugu newspaper report on the alumni meet" />
    </>,
    Gallery: <div className="cp-gallery">{PHOTOS.map((n) => <img key={n} src={`/img/alumni/meet-${n}.jpg`} alt={`Alumni interaction ${n}`} />)}</div>,
  };
  return (
    <div className="cp">
      <div className="cp-layout">
        <div className="cp-tabs" role="tablist" aria-label="Alumni">{Object.keys(panels).map((name) => <button type="button" role="tab" key={name} aria-selected={name === tab} onClick={() => setTab(name)}>{name}</button>)}</div>
        <section className="cp-panel" role="tabpanel"><h2>{tab}</h2>{panels[tab]}</section>
      </div>
    </div>
  );
}
