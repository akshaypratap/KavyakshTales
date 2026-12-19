import { site } from "../data/site";

export default function WeddingAddress() {
  const w = site.wedding;
  return (
    <main className="page">
      <h1>Wedding Address</h1>
      <img className="venue" src={w.image} alt={w.venueName} />
      <h2>{w.venueName}</h2>
      <p className="sub">{w.address}</p>
      <iframe
        className="map"
        src={w.mapEmbed}
        title="Wedding venue map"
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
      />
      <a className="btn" href={w.mapLink} target="_blank" rel="noreferrer">
        Open in Google Maps
      </a>
    </main>
  );
}