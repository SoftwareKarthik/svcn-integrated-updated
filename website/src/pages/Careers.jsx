import { useState } from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import PageHero from "../components/common/PageHero";
import { CATEGORIES } from "../data/careers";
import { COLLEGE } from "../data/content";
import "../styles/careers.css";

const formatDate = (iso) => new Date(`${iso}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
const isClosed = (iso) => new Date(`${iso}T23:59:59`) < new Date();

function Job({ job: [post, dept, count, qualification, experience, duties, lastDate] }) {
  const closed = isClosed(lastDate);
  const subject = encodeURIComponent(`Application for ${post} - ${dept}`);
  return (
    <article className="job">
      <div className="job-top">
        <div><h3>{post}</h3><p>{dept}</p></div>
        <span className="job-count"><b>{count}</b>{count > 1 ? "posts" : "post"}</span>
      </div>
      <dl>
        <dt>Experience</dt><dd>{experience}</dd>
        <dt>Last date</dt><dd>{closed ? "Closed" : formatDate(lastDate)}</dd>
      </dl>
      <details>
        <summary>Qualification and duties</summary>
        <p><strong>Qualification:</strong> {qualification}</p>
        <p><strong>Duties:</strong> {duties}</p>
        <p><strong>Salary:</strong> As per college norms.</p>
      </details>
      {!closed && <a className="job-apply" href={`mailto:${COLLEGE.email}?subject=${subject}`}>Apply by email</a>}
    </article>
  );
}

function JobList({ jobs }) {
  const [query, setQuery] = useState("");
  const [dept, setDept] = useState("");
  const shown = jobs.filter((job) => (!dept || job[1] === dept) && `${job[0]} ${job[1]}`.toLowerCase().includes(query.trim().toLowerCase()));
  return (
    <>
      <div className="job-filters">
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by post" aria-label="Search openings" />
        <select value={dept} onChange={(e) => setDept(e.target.value)} aria-label="Department">
          <option value="">All departments</option>
          {[...new Set(jobs.map((job) => job[1]))].map((name) => <option key={name}>{name}</option>)}
        </select>
      </div>
      <div className="job-grid">{shown.map((job) => <Job key={job[0] + job[1]} job={job} />)}</div>
      {!shown.length && <p>No openings match. Try another post or department.</p>}
    </>
  );
}

export default function Careers() {
  const { type = "faculty" } = useParams();
  const category = CATEGORIES[type];
  if (!category) return <Navigate to="/careers" replace />;

  return (
    <main className="portal-page-shell">
      <PageHero title={category.title} subtitle={category.subtitle} />
      <div className="container careers">
        <aside>
          <nav className="career-tabs" aria-label="Job categories">
            {Object.entries(CATEGORIES).map(([key, { title, jobs }]) => (
              <Link key={key} to={`/careers/${key}`} className={key === type ? "active" : ""}>{title}<b>{jobs.length}</b></Link>
            ))}
          </nav>
          <section className="career-apply">
            <h2>How to apply</h2>
            <ol>
              <li>Email your resume with the post and department as the subject.</li>
              <li>Attach degree certificates and experience letters.</li>
              <li>Shortlisted candidates attend a demo or skill test and an interview.</li>
            </ol>
            <p><a href={`mailto:${COLLEGE.email}`}>{COLLEGE.email}</a><br />{COLLEGE.phone}</p>
          </section>
        </aside>
        <div>
          <JobList key={type} jobs={category.jobs} />
        </div>
      </div>
    </main>
  );
}
