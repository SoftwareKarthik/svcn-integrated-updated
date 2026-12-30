import { useState } from "react";

// Photo file name comes from the faculty name: "Dr. C. Prakasa Rao" -> /img/faculty/dr-c-prakasa-rao.jpg
export default function FacultyPhoto({ name }) {
  const [missing, setMissing] = useState(false);
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  if (!missing) return <img className="faculty-photo" src={`/img/faculty/${slug}.jpg`} alt={name} loading="lazy" onError={() => setMissing(true)} />;
  const words = name.replace(/^(Dr|Mr|Mrs|Ms|Prof)\.?\s+/i, "").split(/[\s.]+/).filter(Boolean);
  return <span className="faculty-photo" aria-hidden="true">{(words[0]?.[0] ?? "") + (words.length > 1 ? words.at(-1)[0] : "")}</span>;
}
