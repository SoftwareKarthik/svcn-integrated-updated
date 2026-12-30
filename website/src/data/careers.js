// SAMPLE openings. Replace with the college's official notifications,
// then set SHOW_SAMPLE_TAG to false.
export const SHOW_SAMPLE_TAG = true;

const FACULTY_QUAL = {
  "Professor": "Ph.D. in the relevant branch, first class at B.E./B.Tech or M.E./M.Tech, at least 10 years of experience (3 as Associate Professor) and research publications.",
  "Associate Professor": "Ph.D. in the relevant branch, first class at B.E./B.Tech or M.E./M.Tech, at least 8 years of experience (2 after Ph.D.) and research publications.",
  "Assistant Professor": "B.E./B.Tech and M.E./M.Tech in the relevant branch with first class in either degree. Ph.D. or NET is an advantage.",
};
// [post, department, vacancies, qualification, experience, duties, last date]
const faculty = (post, dept, count, experience, duties, lastDate) => [post, dept, count, FACULTY_QUAL[post], experience, duties, lastDate];
const TEACH = "Handle theory and lab classes, mentor students, guide projects and support NBA/NAAC documentation.";
const LEAD = "Teach UG and PG courses, lead research and funded proposals, mentor junior faculty and support accreditation.";

export const CATEGORIES = {
  faculty: {
    title: "Faculty Openings",
    subtitle: "Teaching positions across engineering, computer applications and management.",
    jobs: [
      faculty("Professor", "Computer Science and Engineering", 1, "10+ years", LEAD, "2027-01-31"),
      faculty("Associate Professor", "Electronics and Communication Engineering", 2, "8+ years", LEAD, "2027-01-31"),
      faculty("Assistant Professor", "Computer Science and Engineering", 4, "0–5 years", TEACH, "2027-01-25"),
      faculty("Assistant Professor", "Artificial Intelligence and Data Science", 3, "0–5 years", TEACH, "2027-01-25"),
      faculty("Assistant Professor", "CSE (Cyber Security)", 2, "1+ years preferred", TEACH, "2027-01-25"),
      faculty("Assistant Professor", "Electrical and Electronics Engineering", 1, "1+ years preferred", TEACH, "2027-01-20"),
      faculty("Assistant Professor", "Mechanical Engineering", 1, "1+ years preferred", TEACH, "2027-01-20"),
      ["Assistant Professor", "Master of Business Administration", 2, "MBA with first class. Ph.D. or NET is an advantage.", "0–5 years", TEACH, "2027-01-20"],
      ["Assistant Professor – English", "Humanities and Sciences", 1, "M.A. English with at least 55% marks and NET/SET or Ph.D.", "1+ years preferred", "Teach English and communication skills, run the language lab and support placement training.", "2027-01-18"],
    ],
  },
  staff: {
    title: "Staff Openings",
    subtitle: "Technical, office and campus support positions.",
    jobs: [
      ["Lab Technician", "Computer Science and Engineering", 2, "Diploma or B.Sc. in Computers / B.Tech.", "1–3 years", "Maintain lab systems, install software and assist during practical sessions and online exams.", "2027-01-22"],
      ["Lab Assistant", "Electronics and Communication Engineering", 2, "Diploma in ECE or ITI in Electronics.", "1+ years", "Set up experiments, maintain equipment and keep stock registers.", "2027-01-22"],
      ["System Administrator", "Computer Centre", 1, "B.Tech/MCA with networking and Linux knowledge.", "3+ years", "Manage campus network, servers, Wi-Fi, backups and security.", "2027-01-28"],
      ["Assistant Librarian", "Central Library", 1, "M.L.I.Sc. with first class.", "2+ years", "Handle circulation, catalogue books and manage digital library resources.", "2027-01-28"],
      ["Office Assistant", "Administrative Office", 2, "Any degree with MS Office and typing skills.", "1+ years", "Maintain student and staff records, correspondence and scholarship files.", "2027-01-15"],
      ["Accountant", "Accounts Section", 1, "B.Com / M.Com with Tally knowledge.", "3+ years", "Manage fee accounts, payroll, vouchers and audit records.", "2027-01-15"],
      ["Physical Director", "Sports", 1, "M.P.Ed. with at least 55% marks.", "2+ years", "Coach college teams and organise inter-department and inter-college events.", "2027-01-30"],
    ],
  },
  temporary: {
    title: "Temporary Job Openings",
    subtitle: "Short-term, contract and visiting positions.",
    jobs: [
      ["Guest Faculty – Mathematics", "Humanities and Sciences", 2, "M.Sc. Mathematics with at least 55% marks.", "1+ years preferred", "Take assigned classes on an hourly basis. Duration: one semester.", "2027-01-10"],
      ["Placement Trainer – Aptitude", "Training & Placements", 2, "Any degree with strong aptitude and reasoning skills.", "2+ years", "Run aptitude training for pre-final and final year students. Duration: 6 months.", "2027-01-12"],
      ["Visiting Faculty – Full Stack Development", "Master of Computer Applications", 1, "B.Tech/MCA with industry experience.", "3+ years in industry", "Deliver weekend hands-on sessions. Duration: one semester.", "2027-01-12"],
      ["Project Assistant", "Research & Development", 1, "B.Tech in CSE/ECE.", "Freshers may apply", "Support a research project: data collection, prototyping and reports. Duration: 1 year.", "2027-01-20"],
      ["Data Entry Operator", "Examination Cell", 3, "Intermediate or above with good typing speed.", "Freshers may apply", "Enter marks and examination records during the exam season. Duration: 3 months.", "2027-01-08"],
      ["Hostel Warden (Contract)", "Hostel", 1, "Any degree. Must be able to stay on campus.", "2+ years preferred", "Oversee attendance, discipline, mess and student welfare. Duration: 1 year.", "2027-01-16"],
    ],
  },
};
