import { useRef, useState } from "react";

// Photos are served by svcn.ac.in, the same files as the college gallery page.
const BASE = "https://svcn.ac.in/wp-content/uploads/";
const ROTATED = [2, 22, 32, 33, 50, 97, 99, 100, 101, 103];
const album = (title, folder, prefix, digits, count, ext, rotated = []) => ({
  title,
  photos: Array.from({ length: count }, (_, i) => {
    const name = `${BASE}${folder}/${prefix}-${String(i + 1).padStart(digits, "0")}`;
    return { thumb: `${name}-300x300.${ext}`, full: `${name}${rotated.includes(i + 1) ? "-rotated" : ""}.${ext}`, alt: `${title}, photo ${i + 1}` };
  }),
});
const ALBUMS = [
  album("Alumni Meet 2026", "2026/03", "AM", 3, 65, "jpg"),
  album("Independence Day 2025", "2025/09", "15-AUG-2025", 3, 15, "jpeg"),
  album("Annual Day 2025", "2025/05", "2025", 4, 120, "jpg", ROTATED),
];

export default function GalleryAlbums() {
  const [expanded, setExpanded] = useState({});
  const [open, setOpen] = useState(null); // [album index, photo index]
  const dialog = useRef(null);
  const show = (a, p) => { setOpen([a, p]); if (!dialog.current.open) dialog.current.showModal(); };
  const step = (d) => { const [a, p] = open, n = ALBUMS[a].photos.length; setOpen([a, (p + d + n) % n]); };
  const current = open && ALBUMS[open[0]].photos[open[1]];

  return (
    <div className="albums">
      <p className="album-jump">{ALBUMS.map((a, i) => <button type="button" key={a.title} onClick={() => document.getElementById(`album-${i}`).scrollIntoView({ behavior: "smooth" })}>{a.title}</button>)}</p>
      {ALBUMS.map((a, i) => (
        <section key={a.title} id={`album-${i}`}>
          <h2>{a.title}</h2>
          <div className="album-grid">
            {(expanded[i] ? a.photos : a.photos.slice(0, 15)).map((photo, p) => <button type="button" key={photo.full} onClick={() => show(i, p)}><img src={photo.thumb} alt={photo.alt} loading="lazy" width="300" height="300" /></button>)}
          </div>
          <button type="button" className="album-more" aria-expanded={!!expanded[i]} onClick={() => setExpanded((e) => ({ ...e, [i]: !e[i] }))}>{expanded[i] ? "Show fewer photos" : "View all photos"}</button>
        </section>
      ))}
      <dialog ref={dialog} className="album-view" onClose={() => setOpen(null)} onKeyDown={(e) => { if (e.key === "ArrowLeft") step(-1); if (e.key === "ArrowRight") step(1); }}>
        {current && <>
          <img src={current.full} alt={current.alt} />
          <div>
            <button type="button" onClick={() => step(-1)}>Previous</button>
            <span>{current.alt}</span>
            <button type="button" onClick={() => step(1)}>Next</button>
            <button type="button" onClick={() => dialog.current.close()}>Close</button>
          </div>
        </>}
      </dialog>
    </div>
  );
}
