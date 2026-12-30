import { useState } from "react";
import { Link } from "react-router-dom";
import "./CategoryB.css";

// Set VITE_CATB_ENDPOINT (an HTTPS address that accepts JSON by POST) to receive applications online.
// Until then nothing leaves the browser: the applicant prints the form and submits it at the office.
const ENDPOINT = import.meta.env.VITE_CATB_ENDPOINT;
const BRANCHES = ["CSE", "CSE-AI&ML", "AI & DS", "CSE-AI", "ECE", "ECE-VLSI", "EEE", "MECH"];
const aadhaar = { inputMode: "numeric", pattern: "[0-9]{12}", maxLength: 12, title: "Enter the 12-digit Aadhaar number" };

const Field = ({ label, name, wide, ...props }) => (
  <label className={wide ? "wide" : undefined}>{label}<input name={name} required autoComplete="off" {...props} /></label>
);
const Select = ({ label, name, options }) => (
  <label>{label}<select name={name} required defaultValue=""><option value="" disabled>Select</option>{options.map((o) => <option key={o}>{o}</option>)}</select></label>
);

export default function CategoryB() {
  const [status, setStatus] = useState("");

  async function submit(event) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    if (!ENDPOINT) { setStatus("print"); window.print(); return; }
    setStatus("sending");
    try {
      const res = await fetch(ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      setStatus(res.ok ? "sent" : "failed");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <div className="catb">
      <Link className="catb-back" to="/admissions">← Back to Admissions</Link>
      <form onSubmit={submit}>
        <header><h2>Application for Category-B Admission</h2><p>Sree Venkateswara College of Engineering, Nellore. All fields are required.</p></header>
        <fieldset><legend>Student details</legend>
          <Field label="Student full name (in capitals)" name="studentName" wide style={{ textTransform: "uppercase" }} />
          <Field label="Student Aadhaar number" name="studentAadhaar" {...aadhaar} />
          <Field label="Date of birth" name="dob" type="date" />
          <Select label="Category" name="category" options={["SC", "ST", "BC", "OC"]} />
        </fieldset>
        <fieldset><legend>Parent details</legend>
          <Field label="Father’s name" name="fatherName" />
          <Field label="Father’s Aadhaar number" name="fatherAadhaar" {...aadhaar} />
          <Field label="Mother’s name" name="motherName" />
          <Field label="Mother’s Aadhaar number" name="motherAadhaar" {...aadhaar} />
        </fieldset>
        <fieldset><legend>Admission details (B.Tech.)</legend>
          <Field label="Date of admission" name="admissionDate" type="date" />
          <Select label="Branch" name="branch" options={BRANCHES} />
        </fieldset>
        <fieldset><legend>Contact</legend>
          <label className="wide">Complete address<textarea name="address" rows="3" required /></label>
          <Field label="Mobile number" name="phone" type="tel" pattern="[6-9][0-9]{9}" maxLength={10} title="Enter a 10-digit mobile number" />
        </fieldset>
        <button type="submit" disabled={status === "sending"}>{ENDPOINT ? "Submit application" : "Print application"}</button>
        <p className="catb-status" role="status">
          {status === "sent" && "Your application has been submitted."}
          {status === "sending" && "Submitting…"}
          {status === "failed" && "The application was not submitted. Please try again or contact the admissions office."}
          {status === "print" && "This application has not been sent online. Print it, sign it and submit it at the admissions office."}
        </p>
      </form>
    </div>
  );
}
