import "./ExamCell.css";

const SERVICES = [
  ["Before the examination", [
    "Registration and enrolment of courses", "Admission to examinations", "Examination time table",
    "Issue and collection of examination application forms and payment of examination fees",
    "Detention or cancellation of candidature for appearing in the examination", "Printing and issue of hall tickets",
  ]],
  ["Conduct of examinations", [
    "Collection of internal assessment marks for theory, practical and purely internal courses, and external assessment marks for practicals",
    "Appointment of external examiners", "Conduct of theory examinations", "Conduct of practical examinations", "Special arrangements for amanuensis or scribes",
  ]],
  ["Evaluation and results", [
    "Evaluation of answer booklets", "Punishment for use of unfair means", "Declaration and publication of results", "Review, revaluation and retotalling of answer scripts",
  ]],
  ["Certificates and support", [
    "Printing and distribution of grade cards, transcripts, mark sheets, provisional and other certificates", "Conduct of Graduation Day", "Addressing grievances",
  ]],
];

// [name, designation, qualification, position]
const STAFF = [
  ["Dr. P. Jaya Prakash", "Associate Professor, Dept. of Mech", "M.Tech., (MBA), Ph.D.", "Controller of Examinations"],
  ["Mr. N. Ankanna", "Asst. Professor, Dept. of CSE", "M.Tech.", "Additional Controller of Examinations"],
  ["Mr. M. S. Prasad", "Asst. Professor, Dept. of EEE", "M.Tech.", "Additional Controller of Examinations"],
  ["Mr. T. Sreenivasulu", "Superintendent", "B.A.", "Superintendent"],
  ["Mr. K. Vasu", "Staff", "B.Tech.", "Office Assistant"],
  ["Mr. Ch. Krishnavyas", "Staff", "MBA", "Office Assistant"],
  ["Mr. Y. Janardhan", "Staff", "MBA", "Office Assistant"],
  ["Mr. K. Sudheer", "Staff", "MBA", "Office Assistant"],
  ["Ms. Ila. Jhansi", "Staff", "BA", "Office Assistant"],
  ["Mr. Ch. Srinivasulu", "Staff", "Intermediate", "Attender"],
];

export default function ExamCell() {
  return (
    <div className="exam">
      <section>
        <h2>About the Exam Cell</h2>
        <h3>We ensure a seamless student experience</h3>
        <p>Students of Sree Venkateswara College of Engineering can access recent examination time tables, exam results and other announcements about examinations.</p>
        <div className="exam-groups">
          {SERVICES.map(([title, items]) => <div className="exam-card" key={title}><h3>{title}</h3><ul>{items.map((text) => <li key={text}>{text}</li>)}</ul></div>)}
        </div>
      </section>
      <section>
        <h2>Administrative Committee</h2>
        <p>For any queries, contact the team members below.</p>
        <div className="exam-table"><table>
          <thead><tr><th>S. No.</th><th>Name of the staff</th><th>Designation</th><th>Qualification</th><th>Position</th></tr></thead>
          <tbody>{STAFF.map(([name, designation, qualification, position], i) => <tr key={name}><td>{i + 1}</td><td>{name}</td><td>{designation}</td><td>{qualification}</td><td>{position}</td></tr>)}</tbody>
        </table></div>
      </section>
    </div>
  );
}
