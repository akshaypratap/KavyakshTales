import { site } from "../data/site";

export default function Photos() {
  return (
    <main className="page">
      <h1>Photo Albums</h1>
      <div className="divider dark"><span>❀</span></div>
      <p className="sub">Tap a folder to view and download in original HD quality.</p>

      <div className="grid">
        {site.albums.map((a, i) => (
          <a
            key={a.title}
            className="album"
            href={a.link}
            target="_blank"
            rel="noreferrer"
            style={{ "--g": a.color, animationDelay: `${i * 0.08}s` }}
          >
            <div className="album-icon">{a.icon}</div>
            <h3>{a.title}</h3>
            <p>{a.note}</p>
            <span className="open">Open folder →</span>
          </a>
        ))}
      </div>
    </main>
  );
}