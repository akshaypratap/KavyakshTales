import { Link } from "react-router-dom";
import { site } from "../data/site";

const sections = [
  { to: "/photos", icon: "📸", title: "Photos", text: "Every ceremony, every smile, folder by folder, in full HD quality.", button: "View Photos", cls: "s1" },
  { to: "/wedding-address", icon: "🏰", title: "Wedding Address", text: "The palace where it all happened, with directions.", button: "See Venue", cls: "s2" },
  { to: "/home-location", icon: "🏠", title: "Home Location", text: "Find our home on the map and come visit.", button: "See Location", cls: "s3" },
];

const petals = Array.from({ length: 16 }, (_, i) => ({
  left: `${(i * 6.3) % 100}%`,
  duration: `${9 + (i % 5) * 2}s`,
  delay: `${-(i * 1.3)}s`,
  size: `${16 + (i % 4) * 6}px`,
  char: i % 3 === 0 ? "🌼" : i % 3 === 1 ? "🌸" : "✨",
}));

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="petals">
          {petals.map((p, i) => (
            <span
              key={i}
              className="petal"
              style={{ left: p.left, animationDuration: p.duration, animationDelay: p.delay, fontSize: p.size }}
            >
              {p.char}
            </span>
          ))}
        </div>
        <div className="hero-inner">
          <div className="om">🪔 ✦ 🪔</div>
          <h1>{site.couple}</h1>
          <div className="divider"><span>❀</span></div>
          <p className="date">{site.date}</p>
          <p className="tag">{site.tagline}</p>
        </div>
      </section>

      {sections.map((s, i) => (
        <section key={s.to} className={`banner ${s.cls} ${i % 2 ? "flip" : ""}`}>
          <div className="big-icon">{s.icon}</div>
          <div className="banner-text">
            <h2>{s.title}</h2>
            <p>{s.text}</p>
            <Link className="btn" to={s.to}>{s.button} →</Link>
          </div>
        </section>
      ))}

      <footer className="footer">Made with love ❤️ {site.couple}</footer>
    </main>
  );
}