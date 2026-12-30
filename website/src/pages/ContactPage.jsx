import { Link } from "react-router-dom";
import Icon from "../components/common/Icon";
import PageHero from "../components/common/PageHero";
import { COLLEGE } from "../data/content";
import { OFFICE_HOURS } from "../data/sampleContent";
import { getPortalPage } from "../data/portalPages";
import "./ContactPage.css";

const locationQuery = encodeURIComponent(COLLEGE.name + ", North Rajupalem, Nellore");
const tel = (number) => "tel:" + number.replace(/\s/g, "");
const email = "mailto:" + COLLEGE.email;
const examPhone = getPortalPage("/academics/examinations").contacts[0][1];

export default function ContactPage({ page }) {
  const admissions = page.contacts.filter(([label, phone]) => label.includes("Admissions") && phone !== COLLEGE.phone);

  return (
    <main className="portal-page-shell svcn-contact">
      <PageHero title="Contact Us" subtitle="Speak with the college office, get admissions support or plan your campus visit." />
      <div className="container svcn-contact-body">
        <section aria-labelledby="contact-directory">
          <h2 id="contact-directory">Contact directory</h2>
          <div className="svcn-contact-directory">
            <article className="svcn-contact-card">
              <span className="svcn-contact-icon"><Icon name="building" /></span>
              <h3>College office</h3>
              <p>General enquiries, campus visits and help reaching the right department.</p>
              <div className="svcn-contact-card-links">
              <a href={tel(COLLEGE.phone)}><Icon name="phone" /> {COLLEGE.phone}</a>
              <a href={email}><Icon name="mail" /> {COLLEGE.email}</a>
              </div>
            </article>
            <article className="svcn-contact-card">
              <span className="svcn-contact-icon"><Icon name="cap" /></span>
              <h3>Admissions</h3>
              <p>Ask about eligibility, available seats, fees and application documents for diploma, UG and PG programmes.</p>
              <div className="svcn-contact-card-links">
              {admissions.map(([, phone]) => <a key={phone} href={tel(phone)}><Icon name="phone" /> {phone}</a>)}
              <Link to="/admissions">View admissions <Icon name="arrow" /></Link>
              </div>
            </article>
            <article className="svcn-contact-card">
              <span className="svcn-contact-icon"><Icon name="book" /></span>
              <h3>Examination Cell</h3>
              <p>Get help with registration, hall tickets, exam schedules, results and certificates.</p>
              <div className="svcn-contact-card-links">
              <a href={tel(examPhone)}><Icon name="phone" /> {examPhone}</a>
              <Link to="/academics/examinations">View examination services <Icon name="arrow" /></Link>
              </div>
            </article>
          </div>
        </section>

        <section aria-labelledby="contact-visit">
          <h2 id="contact-visit">Visit the campus</h2>
          <div className="svcn-contact-visit">
            <div className="svcn-contact-visit-info">
              <h3><Icon name="pin" /> Campus address</h3>
              <address><strong>{COLLEGE.name}</strong><br />{COLLEGE.address}</address>
              <a className="svcn-contact-directions" href={"https://www.google.com/maps/dir/?api=1&destination=" + locationQuery} target="_blank" rel="noreferrer">Get directions <Icon name="arrow" /></a>
              <h3><Icon name="clock" /> Office hours</h3>
              <dl>{OFFICE_HOURS.map(([day, hours]) => (
                <div key={day}><dt>{day}</dt><dd>{hours}</dd></div>
              ))}</dl>
              <p>Call the college office before travelling to confirm availability.</p>
            </div>
            <iframe title="Map of the SVCN campus in North Rajupalem" loading="lazy" src={"https://www.google.com/maps?q=" + locationQuery + "&output=embed"} />
          </div>
        </section>

        <section aria-labelledby="contact-questions">
          <h2 id="contact-questions">Common enquiries</h2>
          <div className="svcn-contact-questions">
            <details>
              <summary>What should I include in an admissions enquiry?</summary>
              <p>Include your name, the programme you are interested in and a callback number. Mention whether you are asking about eligibility, seats, fees or required documents.</p>
            </details>
            <details>
              <summary>Where can I check college bus routes?</summary>
              <p>Use the <Link to="/facilities/transport">Transport page</Link> to search for a route or stop. Call the college office to confirm current pick-up times.</p>
            </details>
            <details>
              <summary>Who can help me with hostel availability?</summary>
              <p>See the <Link to="/facilities/residence">Hostel page</Link> and call the college office for current availability and fees.</p>
            </details>
          </div>
        </section>
      </div>
    </main>
  );
}
