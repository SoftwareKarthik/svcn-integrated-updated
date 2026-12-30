import PageHero from "../components/common/PageHero";
import "../styles/principal.css";

const PHOTO = "https://svcn.ac.in/wp-content/uploads/2025/09/Dr-M-S-Kumar.jpg";

const MESSAGE = [
  "It gives me great pleasure to welcome you all—our dear students and your proud parents—to the Orientation Program of SVCN. Today marks the beginning of an exciting new chapter in your life. You have chosen to pursue engineering, a field that not only shapes technology but also transforms society.",
  "At SVCN, we believe education is much more than just academics. It is about discovering your potential, nurturing creativity, and building the confidence to face challenges. Over the next few years, you will not only gain knowledge and technical skills but also values, friendships, and experiences that will stay with you for a lifetime.",
  "As the Principal of this institution, I assure you that our dedicated faculty, modern infrastructure, and student-centered approach will provide you with the best possible environment to learn and grow. We encourage you to be curious, to ask questions, and to participate actively in academics, sports, and cultural activities.",
  "Remember, the journey of engineering is not just about degrees—it is about becoming innovators, problem solvers, and responsible citizens. I urge you to dream big, work hard, and uphold integrity in everything you do.",
  "Parents, I take this moment to thank you for placing your trust in us. We understand the responsibility of shaping your child’s future, and we assure you that our faculty and staff will do everything possible to provide a safe, supportive, and stimulating learning environment.",
  "Students, as you embark on this journey, remember that success is not only about marks or placements—it is also about becoming a responsible citizen with values, compassion, and integrity. Let us work together to make your years here memorable, meaningful, and transformative.",
  "On behalf of the management, I once again welcome you to the SVCN Family. May this journey be filled with learning, growth, and success.",
  "Thank you."
];

const DETAILS = [
  ["Academic background", ["M.Tech.", "Ph.D. (UK), in Machine Vision, University of the West of England, Bristol"]],
  ["Research interests", ["Computer vision and image processing", "Digital manufacturing", "Robotics"]],
];

export default function PrincipalPage() {
  return (
    <main className="portal-page-shell">
      <PageHero title="Principal’s Desk" subtitle="A welcome from the Principal of SVCN." />
      <div className="container principal-body">
        <section className="principal-card">
          <aside>
            <img src={PHOTO} alt="Dr. M. Sreenivasa Kumar, Principal of SVCN" />
            <h2>Dr. M. Sreenivasa Kumar</h2>
            <p className="principal-degree">M.Tech., Ph.D. (UK)</p>
            <p>Principal &amp; Professor, Department of Mechanical Engineering</p>
          </aside>
          <article>
            <h3>Message from the Principal</h3>
            {MESSAGE.map((text) => <p key={text}>{text}</p>)}
          </article>
        </section>
        <div className="principal-profile">
          {DETAILS.map(([title, items]) => <section key={title}><h3>{title}</h3><ul>{items.map((item) => <li key={item}>{item}</li>)}</ul></section>)}
        </div>
      </div>
    </main>
  );
}
