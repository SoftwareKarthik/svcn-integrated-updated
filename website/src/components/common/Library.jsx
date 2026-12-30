import { useState } from "react";
import "./CampusPages.css";

const ABOUT = [
  "The Central Library of Sree Venkateswara College of Engineering is the soul of the institution. It acquires, processes, preserves and shares information with the motto of empowering knowledge.",
  "The library has a plinth area of about 401.14 sq. m and seats 150 users at a time. It has a Reference Section, Circulation Section, Periodical Section, Book Bank and Digital Library.",
  "The online bibliography database can be searched over the internet by author, keyword or title. Students and faculty are encouraged to recommend new books, and can suggest titles through the Online Public Access Catalogue (OPAC).",
  "It holds 1,645 titles and 14,547 volumes, arranged on open shelves. Most books can be issued, some are kept only for reference, and reference books can be photocopied. Newspapers are available in English and Telugu.",
  "The library subscribes to DELNET, Taylor & Francis and J-GATE for Engineering & Technology, accessible anywhere on campus during college hours.",
];
const SERVICES = [
  "Photocopying for faculty and students.",
  "Online academic information at dedicated digital library terminals.",
  "An online database over the Local Area Network (LAN) for students and faculty.",
  "Books are issued for home use during lending hours, up to one hour before closing, and must be returned from the first opening hour of the next day. Students can borrow two books.",
  "Books which the Librarian considers not in good condition are not issued for home reading.",
];
const RESOURCES = [
  ["Circulation books", "8,550"], ["Reference books", "1,645"], ["Back volumes", "200"], ["Project reports", "470"], ["E-journals", "2,500"], ["CD-ROMs", "452"],
  ["Book bank (SC/ST)", "4,152"], ["Newspapers (English and Telugu)", "6"], ["Total titles", "1,645"], ["National journals", "30"], ["National magazines", "10"],
  ["Institutional memberships", "DELNET, National Digital Library, JNTUA Consortium"], ["Department libraries", "6"], ["Total collection", "14,547"],
];
const RULES = [
  "Faculty, non-teaching staff and students of SVCN may use the library. Members should always carry their ID cards.",
  "All users must follow the SVCN dress code and observe strict silence inside the library.",
  "Users leaving the library must show all books, folders and papers in their possession at the entrance, whether or not they belong to the library.",
  "Books and journals taken from the shelves should be left on the tables after use, not put back on the shelves.",
  "Users should not write in, mark, fold, damage or disfigure any document or furniture of the library.",
  "Chairs, tables, equipment, fittings and furniture should not be marked, defaced or disarranged.",
  "The library is not responsible for loss of personal belongings such as watches, pens, pen drives, wallets and cell phones.",
];
const STAFF = [["L. Venkateswara Rao", "Librarian", "MA, MLI.Sc"], ["Ch. Siva Krishna", "Library Assistant", "B.Com."]];

const Table = ({ head, rows }) => (
  <div className="cp-table"><table>
    <thead><tr>{head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
    <tbody>{rows.map((row) => <tr key={row[0]}>{row.map((cell, i) => <td key={i}>{cell}</td>)}</tr>)}</tbody>
  </table></div>
);

const TABS = {
  "About the library": <>{ABOUT.map((text) => <p key={text}>{text}</p>)}<h3>Services</h3><ul>{SERVICES.map((text) => <li key={text}>{text}</li>)}</ul></>,
  Resources: <Table head={["Resource", "Quantity"]} rows={RESOURCES} />,
  "Rules and charges": <>
    <ol>{RULES.map((text) => <li key={text}>{text}</li>)}</ol>
    <h3>Overdue charges</h3><p>Text books: ₹1 per day after the loan period.</p>
    <h3>Lost books</h3><p>Report the loss to the Librarian immediately. For general, text and reference books, replace the book or pay its current price.</p>
  </>,
  "Library staff": <Table head={["Name", "Designation", "Qualification"]} rows={STAFF} />,
};

export default function Library() {
  const [tab, setTab] = useState("About the library");
  return (
    <div className="cp">
      <div className="cp-stats">
        {[["8:30 AM – 6:30 PM", "Open on all working days"], ["14,547", "Volumes"], ["150", "Seats"], ["2,500", "E-journals"]].map(([value, label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}
      </div>
      <div className="cp-layout">
        <div className="cp-tabs" role="tablist" aria-label="Library information">
          {Object.keys(TABS).map((name) => <button type="button" role="tab" key={name} aria-selected={name === tab} onClick={() => setTab(name)}>{name}</button>)}
        </div>
        <section className="cp-panel" role="tabpanel"><h2>{tab}</h2>{TABS[tab]}</section>
      </div>
    </div>
  );
}
