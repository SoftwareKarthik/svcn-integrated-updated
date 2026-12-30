import Reveal from "./Reveal";
import "../../styles/leaders.css";

const LEADERS = [
  {
    photo: "/img/svcn-chairman.jpg", name: "Dr. P. Guna Sekhar", role: "Chairman", motto: "Your success is our dream",
    message: [
      "We at SVCE have a vision to impart quality technical education, bring out the hidden skills and abilities of the students with proper discipline. We will provide meaningful education, research and training at all levels to match global standards. Our policy is to mould the students by building confidence in them by imbibing qualities like discipline, dedication and determination.",
      "We have put together an experienced team of highly qualified, motivated and dedicated staff, supported by excellent infrastructural facilities to make the institution an ideal place of learning.",
      "It is obligatory on our part not only to reach high academic standards as on today, but also continuously upgrade them. It will give us immense pleasure when students graduated from our college are very well placed in their careers.",
      "We are steadfastly committed to maintain and improve our outstanding status in the quality of faculty, quality of programs, quality facilities, and quality of graduates. We are firmly focused on earning the College a national reputation for excellence and developing it into a choicest destination for engineering education in the country.",
    ],
  },
  {
    photo: "/img/svcn-president.jpg", name: "P. Sree Lakshmi", role: "Hon’ble President", motto: "Wish you all the success",
    message: [
      "Our institution is a temple of learning, dedicated to upholding the highest standards of education and discipline. We strive for excellence by offering a diverse range of high-quality educational programs that meet global standards. Our commitment to providing the best education sets us apart and positions us as a benchmark for colleges across India. The college management, faculty members, and all employees work together with unwavering determination to elevate our college to the pinnacle of educational institutions.",
      "Our quest is to shape SVCN as an institution that we can be proud of. We believe that each of our students is a unique individual with equal potential to make a positive contribution to our school and society. We aim to provide the direction, counsel, and support that every student needs to reach his/her full potential.",
    ],
  },
];

export default function Leaders() {
  return (
    <section className="leaders">
      <h2>Our Leadership</h2>
      {LEADERS.map((person) => (
        <Reveal className="leader" key={person.role}>
          <div className="leader-person">
            <div className="leader-frame"><img src={person.photo} alt={`${person.name}, ${person.role}`} /></div>
            <h3>{person.name}</h3>
            <span>{person.role}</span>
          </div>
          <div className="leader-message">
            <h4>Warm greetings!</h4>
            {person.message.map((text) => <p key={text}>{text}</p>)}
            <strong>“{person.motto}”</strong>
          </div>
        </Reveal>
      ))}
    </section>
  );
}
