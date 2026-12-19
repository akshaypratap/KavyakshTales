import { site } from "../data/site";

export default function HomeLocation() {
  const h = site.home;
  return (
    <main className="page">
      <h1>Home Location</h1>
      <p className="sub">{h.address}</p>
      <iframe
        className="map"
        src={h.mapEmbed}
        title="Home location map"
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
      />
      <a className="btn" href={h.mapLink} target="_blank" rel="noreferrer">
        Open in Google Maps
      </a>
    </main>
  );
}