import "./CampusLife.css";

const PHOTOS = [
  ["campus/moment-2", "Learning Beyond Lectures"],
  ["svcn-home-event-8", "Leadership and Activities"],
  ["svcn-home-event-1", "Campus Community"],
];

export default function CampusLife() {
  return (
    <section className="section-padding life">
      <div className="container">
        <span className="life-label">Campus life</span>
        <h2>Life beyond the classroom</h2>
        <p>Between studies, celebrations and everything in between, campus life at SVCN gives students room to lead, collaborate and unwind.</p>
        <div className="life-grid">
          {PHOTOS.map(([file, caption]) => (
            <figure key={file} tabIndex={0}><img src={`/img/${file}.jpg`} alt={caption} loading="lazy" /><figcaption>{caption}</figcaption></figure>
          ))}
        </div>
      </div>
    </section>
  );
}
