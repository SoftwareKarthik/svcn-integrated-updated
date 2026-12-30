import { CALENDARS } from "../../data/academicCalendars";
import "./AcademicCalendar.css";

export default function AcademicCalendar() {
  return (
    <div className="cal">
      {CALENDARS.map(([year, groups], index) => (
        <details key={year} name="calendar-year" open={index === 0}>
          <summary>Academic Year {year}</summary>
          <div className="cal-body">
            {groups.map(([semester, items]) => (
              <div className="cal-table" key={semester}>
                {semester && <h3>{semester}</h3>}
                <table>
                  <thead><tr><th>S. No.</th><th>Academic year and semester</th><th>View</th></tr></thead>
                  <tbody>{items.map(([title, pdf], i) => (
                    <tr key={i}><td>{i + 1}</td><td>{title}</td>
                      <td>{pdf ? <a href={pdf} target="_blank" rel="noreferrer">View PDF</a> : <span>Not uploaded</span>}</td></tr>
                  ))}</tbody>
                </table>
              </div>
            ))}
          </div>
        </details>
      ))}
    </div>
  );
}
