import { Link, useLocation } from "react-router-dom";
import Icon from "../components/common/Icon";
import AboutDetails from "../components/common/AboutDetails";
import Stats from "../components/common/Stats";
import Affiliations from "../components/common/Affiliations";
import PageHero from "../components/common/PageHero";
import Reveal from "../components/common/Reveal";
import SmartImage from "../components/common/SmartImage";
import Academics, { diplomaCards } from "../components/common/Academics";
import ProgramCards from "../components/common/ProgramCards";
import Committees from "../components/common/Committees";
import Sports from "../components/common/Sports";
import ExamCell from "../components/common/ExamCell";
import AcademicCalendar from "../components/common/AcademicCalendar";
import Admissions from "../components/common/Admissions";
import CategoryB from "../components/common/CategoryB";
import Library from "../components/common/Library";
import Transport from "../components/common/Transport";
import Facilities from "../components/common/Facilities";
import Hostel from "../components/common/Hostel";
import Nss from "../components/common/Nss";
import Activities from "../components/common/Activities";
import Alumni from "../components/common/Alumni";
import ProgrammeInfo from "../components/common/ProgrammeInfo";
import { PROGRAMME_INFO } from "../data/programmeInfo";
import PageExtras, { hasExtras } from "../components/common/PageExtras";
import OrgChart from "../components/common/OrgChart";
import Placement from "../components/common/Placement";
import Policies from "../components/common/Policies";
import GalleryAlbums from "../components/common/GalleryAlbums";
import { getPortalPage } from "../data/portalPages";
import ContactPage from "./ContactPage";

export default function PortalContentPage() {
  const { pathname } = useLocation();
  const page = getPortalPage(pathname);
  if (page && pathname.replace(/\/$/, "") === "/contact") return <ContactPage page={page} />;
  if (!page) {
    return <main className="portal-page-shell"><section className="portal-page-not-found"><div className="container">
      <h1>Page not found</h1><Link className="btn btn-primary" to="/">Back to Home</Link>
    </div></section></main>;
  }

  return (
    <main className="portal-page-shell portal-layout-showcase">
      <PageHero title={page.title} subtitle={page.subtitle} />
      <section className="portal-content-section">
        <div className="container">
          {pathname.replace(/\/$/, "") === "/placements" && <Placement />}
          {pathname.replace(/\/$/, "") === "/about/management" && <OrgChart />}
          {pathname.replace(/\/$/, "") === "/about/policies" && <Policies />}
          {pathname.replace(/\/$/, "") === "/about/committees" && <Committees />}
          {pathname.replace(/\/$/, "") === "/facilities/sports" && <Sports />}
          {page.overview !== page.subtitle && <Reveal className="portal-overview-card"><p>{page.overview}</p></Reveal>}
          {pathname.replace(/\/$/, "") === "/gallery" && <GalleryAlbums />}
          {pathname.replace(/\/$/, "") === "/about" && <><AboutDetails /><Stats /></>}
          {pathname.replace(/\/$/, "") === "/academics/examinations" && <ExamCell />}
          {pathname.replace(/\/$/, "") === "/academics/academic-calendar" && <AcademicCalendar />}
          {pathname.replace(/\/$/, "") === "/admissions" && <Admissions contacts={page.contacts} />}
          {pathname.replace(/\/$/, "") === "/admissions/category-b" && <CategoryB />}
          {pathname.replace(/\/$/, "") === "/facilities" && <Facilities />}
          {pathname.replace(/\/$/, "") === "/facilities/library" && <Library />}
          {pathname.replace(/\/$/, "") === "/facilities/transport" && <Transport />}
          {pathname.replace(/\/$/, "") === "/facilities/residence" && <Hostel />}
          {pathname.replace(/\/$/, "") === "/facilities/nss" && <Nss />}
          {pathname.replace(/\/$/, "") === "/facilities/activities" && <Activities />}
          {pathname.replace(/\/$/, "") === "/alumni" && <Alumni />}
          {pathname.startsWith("/courses/") && PROGRAMME_INFO[pathname.split("/")[2]] && <ProgrammeInfo info={PROGRAMME_INFO[pathname.split("/")[2]]} />}
          <PageExtras path={pathname.replace(/\/$/, "")} />
          {page.contacts && pathname.replace(/\/$/, "") !== "/admissions" && <Reveal className="portal-overview-card">
            <h2>Contact numbers</h2>
            <ul className="tick-list">
              {page.contacts.map(([label, phone]) => <li key={phone}><Icon name="phone" /> {label} <a href={`tel:${phone.replace(/\s/g,"")}`}>{phone}</a></li>)}
              {page.email && <li><Icon name="mail" /> <a href={`mailto:${page.email}`}>{page.email}</a></li>}
            </ul>
          </Reveal>}
          {pathname.replace(/\/$/, "") === "/diploma" && <div className="pc-level"><ProgramCards items={diplomaCards} /></div>}
          {page.highlights?.length > 0 && pathname.replace(/\/$/, "") !== "/diploma" && <div className="portal-highlights-grid">
            {page.highlights.map((item) => <Reveal key={item.title} as={item.to ? Link : "div"} to={item.to} className={item.to ? "portal-highlight-card svcn-home-card" : "portal-highlight-card"}>
              <span className="portal-highlight-icon"><Icon name={item.icon || "check"} /></span>
              <h3>{item.title}</h3>{item.description && <p>{item.description}</p>}
            </Reveal>)}
          </div>}
          {pathname.replace(/\/$/, "") === "/about" && <Affiliations />}
          {page.courseDirectory && <Academics />}
          {page.gallery?.length > 0 && <div className="portal-gallery-grid">
            {page.gallery.map(({src,caption}) => <Reveal className="portal-gallery-item" key={src}>
              <div className="portal-gallery-img-wrap"><SmartImage src={src} alt={caption} /></div><p>{caption}</p>
            </Reveal>)}
          </div>}
          {page.documents?.length > 0 && <Reveal className="portal-docs-block">
            <h2>Official documents</h2>
            <div className="portal-docs-list">{page.documents.map((doc) => <a className="portal-doc-link" href={doc.href} key={doc.href} target="_blank" rel="noreferrer"><Icon name="book" /> {doc.label}</a>)}</div>
          </Reveal>}
          {page.related?.length > 0 && page.categoryLabel !== "About SVCN" && !hasExtras(pathname.replace(/\/$/, "")) && <Reveal className="portal-related-block">
            <h2>Explore {page.categoryLabel === "Academics" ? "SVCN" : page.categoryLabel}</h2>
            <div className="portal-related-links">{page.related.map(({label,to}) => to.startsWith("/erp/")
              ? <a className="portal-related-pill" key={to} href={to}>{label}<Icon name="next" /></a>
              : <Link className="portal-related-pill" key={to} to={to}>{label}<Icon name="next" /></Link>)}</div>
          </Reveal>}
        </div>
      </section>
    </main>
  );
}
