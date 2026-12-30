import { UG_DEPARTMENTS, PG_DEPARTMENTS } from "./departmentList";
import { ABOUT, COLLEGE, COURSES, DIPLOMAS, IMG, NEWS, PROGRAMS } from "./content";
import { ERP_LOGINS, erpLogin } from "./erp";

const link = (label, to) => ({ label, to });
const highlight = (title, description, icon) => ({ title, description, icon });
const page = (title, overview, details = {}) => ({ title, overview, subtitle: overview, ...details });
const newsLinks = (category) => NEWS.filter((item) => item.category === category).map((item) => link(item.title, `/${category.toLowerCase()}/${item.slug}`));

const pages = {
  about: page("About SVCN", "Quality technical education in Nellore.", {
    highlights: ABOUT.highlights.map((item) => highlight(item, "")),
  }),
  "about/vision-mission": page("Vision & Mission", ABOUT.vision, {
    highlights: ABOUT.mission.map((item) => highlight(item, "", "check")),
  }),
  "about/principal": page("Principal", "Dr. M. Sreenivasa Kumar serves as Principal of Sree Venkateswara College of Engineering.", {
    highlights: [highlight("Academic background","Dr. Kumar earned a doctorate in Machine Vision from the University of the West of England, Bristol.","cap"),highlight("Research interests","His work includes computer vision, image processing, digital manufacturing and robotics.","lab")],
    related: [link("Faculty","/faculty"),link("College Profile","/about")],
  }),
  "about/management": page("Management", "Sree Venkateswara Educational Society established SVCN in 2011 to make technical education accessible to rural students.", {
    related: [link("College Profile","/about"),link("Vision & Mission","/about/vision-mission")],
    highlights: [highlight("Governing Body","The governing body oversees institutional planning, programme development, infrastructure, finance and research proposals.","building")],
  }),
  "about/committees": page("Committees", "Institute level committees and their responsibilities."),
  "about/policies": page("Policies", "College policies and guidelines for students and staff."),
  academics: page("Academic Programmes", "Browse undergraduate, postgraduate and diploma programmes at SVCN.", { courseDirectory: true }),
  "academics/academic-calendar": page("Academic Calendar", "B.Tech academic calendars, year by year."),
  "academics/examinations": page("Examination Cell", "The Exam Cell coordinates examination registration, schedules, hall tickets, assessments, results and answer-script review.", {
    contacts: [["Exam Cell", "+91 7032653099"]],
  }),
  diploma: page("Diploma Programmes", "Explore SVCN's diploma programmes in computing, electronics, electrical and mechanical engineering. Each programme page includes a summary and the published intake where available.", {
    highlights: DIPLOMAS.map(({title, intro, icon, to}) => ({title, description: intro, icon, to})),
    related: [link("Admissions","/admissions"),link("All Academic Programmes","/academics")],
  }),
  departments: page("Departments", "Explore the college’s UG and PG departments.", {
    related: [...UG_DEPARTMENTS, ...PG_DEPARTMENTS].map(([slug,,title]) => link(title, "/departments/" + slug)),
  }),
  admissions: page("Admissions", "Contact SVCN's admissions office for current eligibility, application dates, fees and available seats.", {
    contacts: [["Admissions","+91 7032642099"],["Admissions","+91 7032650299"],["Admissions","+91 7032647699"]],
  }),
  "admissions/category-b": page("Category-B Admission", "Management quota application for B.Tech."),
  "facilities/nss": page("NSS Activities", "National Service Scheme at SVCN: community service and leadership."),
  "facilities/activities": page("Cultural and Co-curricular Activities", "Dance, cultural events, hackathons and technical activities."),
  "alumni": page("Alumni", "The alumni network of Sree Venkateswara College of Engineering."),
  faculty: page("Faculty", "SVCN's engineering departments provide teaching and laboratory instruction. Programme pages describe the areas of study, and the college office can help with department contacts.", {
    related: [link("Principal","/about/principal"),link("Mechanical Engineering Faculty","/departments/mechanical#people"),...PROGRAMS.map((program) => link(program.title, program.to)),link("Faculty Login",erpLogin("faculty"))],
  }),
  placements: page("Training & Placements", "SVCN's Training and Placement Cell helps students prepare for recruitment through coaching, mentoring and career guidance.", {
    highlights: [highlight("Recruitment preparation","Students can develop aptitude, communication and interview skills.","trophy"),highlight("Career guidance","The Centre for Career Development supports students considering employment or further studies.","cap")],
    related: [link("Contact Us","/contact")],
  }),
  research: page("Research & Development", "The college's research committee encourages projects, competitions and scholarly publications by faculty and students.", {
    highlights: [highlight("Research ethics","The college emphasises academic integrity, attribution and responsible handling of research data.","book"),highlight("Research enquiries","The official R&D page lists Dr. K. Venkata Nagendra as Dean of R&D.","lab")],
    related: [link("Research Tools Faculty Development Programme","/events/research-fdp")],
  }),
  facilities: page("Campus Facilities", "The North Rajupalem campus provides library resources, laboratory space, sports facilities, on-campus residence and transport."),
  "facilities/library": page("Central Library","The college library supports coursework and reading through book and journal collections."),
  "facilities/laboratories": page("Laboratories","Department laboratories support practical work. The computer science profile lists a database management systems laboratory among its teaching facilities."),
  "facilities/sports": page("Sports Club","Sports, games and physical education for students and faculty at SVCN."),
  "facilities/residence": page("Hostel","SVCN provides on-campus residence for students. Contact the college for current availability and fees."),
  "facilities/transport": page("Transport","College buses serve Nellore, Kovur, Buchi, Mypadu, Narukuru, Muthukuru and Allur."),
  notifications: page("Notifications", "Browse examination and college notices.", {related: newsLinks("Notifications")}),
  events: page("Events", "Browse dated college events and announcements.", {related: newsLinks("Events")}),
  gallery: page("Campus Gallery", "Photographs from the SVCN campus and college events.", {
    
  }),
  contact: page("Contact Us", COLLEGE.address, {
    contacts: [["College and admissions", COLLEGE.phone],["Admissions","+91 7032650299"],["Admissions","+91 7032647699"]],
    email: COLLEGE.email,
  }),
  login: page("College Portals","Students, parents, faculty and staff sign in through the SVCN ERP.",{related:ERP_LOGINS.map(([label,role])=>link(label,erpLogin(role)))}),
};
for (const course of COURSES) {
  pages[`courses/${course.slug}`] = page(course.title, course.intro, {
    highlights: [highlight("Programme level",course.level,"cap"),...(course.intake ? [highlight("Published intake",String(course.intake),"users")] : [])],
    related: [link("Academic Programmes","/academics"),link("Admissions","/admissions")],
  });
}
for (const item of NEWS) {
  pages[`${item.category.toLowerCase()}/${item.slug}`] = page(item.title,item.text,{
    subtitle:item.date, related:[link(item.category,`/${item.category.toLowerCase()}`)],
    ...(item.slug === "research-fdp" ? { documents: [{label:"Official programme brochure (PDF)", href:"/docs/fdp-brochure.pdf"}] } : {}),
  });
}
pages["quick-links/admissions"] = pages.admissions;

export function getPortalPage(path) {
  const key = path.replace(/^\/+|\/+$/g,"");
  const result = Object.hasOwn(pages,key) ? pages[key] : null;
  if (!result) return null;
  const category = key.split("/")[0];
  return {badge:"SVCN · Nellore", categoryLabel: pages[category]?.title ?? "Academics", ...result};
}
