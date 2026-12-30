import { erpLogin } from "./erp";
import { UG_DEPARTMENTS, PG_DEPARTMENTS } from "./departmentList";
export const COLLEGE = {
  name: "Sree Venkateswara College of Engineering",
  address: "Golden Nagar, North Rajupalem, NH-5 Bypass Road, SPSR Nellore District, Andhra Pradesh 524316",
  phone: "+91 7032642099",
  email: "sving9@gmail.com",
};
export const IMG = {
  campus: "/img/svcn-campus-entrance.jpg",
  alumni: "/img/svcn-alumni-meet-2026.jpg",
};
export const ABOUT = {
  intro: "Founded by Sree Venkateswara Educational Society, SVCN provides technical education in North Rajupalem, Nellore. The campus spans 11 acres and serves both residential students and day scholars.",
  details: "SVCN offers Diploma, undergraduate and postgraduate programmes in engineering, computer applications and management, with a focus on quality technical education for rural youth. Campus life includes a library, hostel accommodation, sports, and college transport for day scholars from Nellore, Mypadu, Buchireddypalem and Allur.",
  highlights: ["UGC autonomous institution", "Approved by AICTE, New Delhi", "Permanently affiliated to JNTUA, Anantapur", "NAAC A grade", "NBA accreditation", "ISO 9001:2015 certified"],
  vision: "Develop skilled engineers who contribute to society and uphold ethical values.",
  mission: ["Improve learning through quality teaching and practical experience.", "Support research, innovation and entrepreneurship.", "Prepare graduates to address community needs responsibly."],
};
const groups = {
  Undergraduate: [
    ["cse","Computer Science and Engineering","CSE","Programming, databases and computing systems."],
    ["ai-ml","Computer Science and Engineering (AI & ML)","AI & ML","Machine learning and intelligent computing."],
    ["ai-ds","Computer Science and Engineering (AI & DS)","AI & DS","Data analysis and applied artificial intelligence."],
    ["artificial-intelligence","Computer Science and Engineering (AI)","AI","Artificial intelligence and computing fundamentals."],
    ["information-technology","Information Technology","IT","Software systems, information management and networks."],
    ["data-science","Computer Science and Engineering (Data Science)","CSD","Data handling, analysis and computational methods."],
    ["cyber-security","Computer Science and Engineering (Cyber Security)","CSC","Computer systems and information security."],
    ["iot-blockchain","Computer Science and Engineering (IoT & Blockchain Technology)","IoT","Connected systems and distributed applications."],
    ["ece","Electronics and Communication Engineering","ECE","Electronics, signals and communication systems."],
    ["ece-vlsi","Electronics Engineering with VLSI Design & Technology","VLSI","Integrated circuits and digital electronics."],
    ["eee","Electrical and Electronics Engineering","EEE","Electrical machines, circuits and power systems."],
    ["mechanical","Mechanical Engineering","ME","Mechanics, manufacturing and machine design."],
    ["bhmct","Bachelor of Hotel Management and Catering Technology","BHMCT","Hospitality operations and catering technology."],
    ["bca","Bachelor of Computer Applications","BCA","Computer applications and software development.",60],
    ["bba","Bachelor of Business Administration","BBA","Business administration and management fundamentals.",60],
  ],
  Postgraduate: [
    ["mca","Master of Computer Applications","MCA","Advanced study in computer applications.",360],
    ["mba","Master of Business Administration","MBA","Advanced study in business administration.",120],
    ["mtech-cse","M.Tech. Computer Science & Engineering","M.Tech.","Postgraduate study in computing.",18],
    ["mtech-vlsi","M.Tech. VLSI Design","M.Tech.","Postgraduate study in integrated circuit design.",18],
    ["mtech-power","M.Tech. Power Electronics","M.Tech.","Postgraduate study in power conversion and control.",12],
    ["cad-cam","CAD/CAM","M.Tech.","Computer-aided design and manufacturing.",12],
  ],
  Diploma: [
    ["diploma-eee","Diploma in Electrical and Electronics Engineering","DEEE","Foundations of electrical and electronic engineering.",30],
    ["diploma-me","Diploma in Mechanical Engineering","DME","Foundations of mechanical engineering.",30],
    ["diploma-ece","Diploma in Electronics and Communication Engineering","DECE","Foundations of electronics and communications.",60],
    ["diploma-computer","Diploma in Computer Engineering","DCME","Foundations of computer engineering.",180],
    ["diploma-ai-ml","Diploma in Artificial Intelligence & Machine Learning","DAIM","Foundations of AI and machine learning.",60],
    ["diploma-ai","Diploma in Artificial Intelligence","DAI","Foundations of artificial intelligence.",60],
  ],
};
export const COURSES = Object.entries(groups).flatMap(([level, rows]) =>
  rows.map(([slug, title, tag, intro, intake]) => ({ slug, title, tag, intro, intake, level, to: "/courses/" + slug })));
const departmentSlugs = ["cse","ai-ml","ai-ds","artificial-intelligence","ece","eee","mechanical"];
const diplomaIcons = { "diploma-computer": "code", "diploma-ece": "chip", "diploma-eee": "bolt", "diploma-me": "gear" };
export const DIPLOMAS = ["diploma-computer", "diploma-ece", "diploma-eee", "diploma-me", "diploma-ai-ml", "diploma-ai"].map((slug) => ({
  ...COURSES.find((course) => course.slug === slug),
  icon: diplomaIcons[slug] || "brain",
}));

export const PROGRAMS = departmentSlugs.map((slug) => {
  const course = COURSES.find((entry) => entry.slug === slug);
  return { ...course, to: "/departments/" + slug, illustration: slug === "mechanical" ? "me" : slug, image: `/img/svcn-department-${slug}.jpg`, imageAlt: course.title };
});
export const NEWS = [
  { slug:"elecsta-2k26", title:"ELECSTA-2K26 technical symposium", date:"17 April 2026", category:"Events", text:"The ECE department announced a national-level symposium featuring a paper presentation, poster presentation, project expo and technical quiz." },
  { slug:"btech-orientation-2025", title:"B.Tech. first-year orientation", date:"18 August 2025", category:"Events", text:"SVCN announced an on-campus orientation for students entering the first year of B.Tech. in 2025–26." },
  { slug:"exam-script-notice", title:"June/July 2025 examination notice", date:"June/July 2025 session", category:"Notifications", text:"The examination notice covers recounting, challenge valuation and copies of answer scripts for regular and supplementary examinations in B.Tech., MBA, MCA and BCA." },
  { slug:"research-fdp", title:"Faculty development programme on research tools", date:"30 September–5 October 2024", category:"Events", text:"The Research and Development department announced a week-long internal faculty development programme on tools and technology for research." },
  { slug:"diploma-orientation-2024", title:"Diploma student orientation", date:"26 June 2024", category:"Events", text:"SVCN announced an on-campus orientation for newly admitted diploma students for 2024–25." },
];
const nav = (label,to,icon="next") => ({label,to,icon});
export const NAV_LINKS = [];
export const PRIMARY_NAV_LINKS = [
  nav("Home","/"),
  { label:"About Us", children:[nav("College Profile","/about","building"),nav("Vision & Mission","/about/vision-mission","trophy"),nav("Principal","/about/principal","userTie"),nav("Management","/about/management","building"),nav("Policies","/about/policies","shield"),nav("Committees","/about/committees","users")] },
  { label:"Academics", children:[nav("Courses Offered","/academics","cap"),nav("Diploma Programmes","/diploma","cap"),nav("Examination Cell","/academics/examinations","calendar"),nav("Academic Calendar","/academics/academic-calendar","calendar"),nav("Admissions","/admissions","book"), { label:"Departments", children:[{ label:"UG", children:UG_DEPARTMENTS.map(([slug,label])=>nav(label,"/departments/"+slug,"cap")) },{ label:"PG", children:PG_DEPARTMENTS.map(([slug,label])=>nav(label,"/departments/"+slug,"cap")) }] }] },
  { label:"Campus", children:[nav("Facilities","/facilities","building"),nav("Gallery","/gallery","image"),nav("Events","/events","calendar"),nav("Contact Us","/contact","pin")] },
  nav("Admissions","/admissions"),
  { label:"Placements", children:[nav("Placement Statistics","/placements","trophy"),nav("Recruiting Companies","/placements#companies","building"),nav("Placement Team","/placements#team","users")] },
  { label:"Careers", children:[nav("Faculty Openings","/careers/faculty","userTie"),nav("Staff Openings","/careers/staff","users"),nav("Temporary Job Openings","/careers/temporary","calendar")] },
  { label:"Login", href:erpLogin() },
];
export const UTILITY_NAV_LINKS = [nav("Notifications","/notifications"),nav("Training & Placements","/placements"),nav("Research & Development","/research"),nav("Contact Us","/contact")];
export const QUICK_LINKS = [nav("About Us","/about"),nav("Courses Offered","/academics"),nav("Diploma Programmes","/diploma"),nav("Departments","/departments"),nav("Admissions","/admissions"),nav("Management","/about/management"),nav("Contact Us","/contact")];
export const USEFUL_INFO = [nav("Policies","/about/policies"),nav("Notifications","/notifications"),nav("Events","/events"),nav("Gallery","/gallery"),nav("Research & Development","/research"),nav("Training & Placements","/placements")];
