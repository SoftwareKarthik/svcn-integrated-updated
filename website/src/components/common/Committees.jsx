import { useLocation, useNavigate } from "react-router-dom";
import { COMMITTEES } from "../../data/committees";
import "./Committees.css";

export default function Committees() {
  const { hash } = useLocation();
  const navigate = useNavigate();
  const current = COMMITTEES.find((item) => `#${item.id}` === hash) ?? COMMITTEES[0];

  return (
    <div className="com">
      <div className="com-list" role="tablist" aria-label="Committees">
        {COMMITTEES.map((item) => (
          <button key={item.id} type="button" role="tab" aria-selected={item === current}
            onClick={() => navigate(`#${item.id}`, { replace: true, preventScrollReset: true })}>{item.name}</button>
        ))}
      </div>
      <section className="com-panel" role="tabpanel" id={current.id}>
        <h2>{current.name}</h2>
        <h3>Functions</h3>
        <p>{current.intro}</p>
        <ol>{current.functions.map((text) => <li key={text}>{text}</li>)}</ol>
        {current.members.length > 0 && <>
          <h3>Members</h3>
          <div className="com-table">
            <table>
              <thead><tr><th>S. No.</th><th>Name of the member</th><th>Designation</th><th>Role</th></tr></thead>
              <tbody>{current.members.map(([name, post, role], i) => <tr key={name}><td>{i + 1}</td><td>{name}</td><td>{post}</td><td>{role}</td></tr>)}</tbody>
            </table>
          </div>
        </>}
      </section>
    </div>
  );
}
