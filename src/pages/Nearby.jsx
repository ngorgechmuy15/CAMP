import "./Nearby.css";
import Icon from "../components/Icon";
import HotelCard from "../components/HotelCard";
import { hotels } from "../data/hotels";

export default function Nearby({ coords, locate, locating, locationStatus, distance, openHotel, saved, setSaved }) {
  const toggleSave = (id) =>
    setSaved((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );

  return (
    <>
      <section className="page-intro nearby-intro">
        <div className="eyebrow">A LITTLE CLOSER THAN YOU THINK</div>
        <h1>Your next escape.<br />Right around here.</h1>
        <p>Share your location to see how far you are from our handpicked Siem Reap stays.</p>
        <button className="button primary" onClick={locate} disabled={locating}>
          <Icon name="pin" size={18} />
          {locating
            ? "Finding your location…"
            : coords
              ? "Update my location"
              : "Use my current location"}
        </button>
        <span className="privacy-note">
          <Icon name="shield" size={14} />
          Your location stays in this browser session.
        </span>
        {locationStatus && (
          <p role="status" className="location-status">{locationStatus}</p>
        )}
        <div className="nearby-illustration">
          <Icon name="compass" size={170} />
        </div>
      </section>

      <div className="section-heading">
        <div>
          <h2>{coords ? "Sorted a little closer to you." : "Start somewhere lovely."}</h2>
          <p>
            Sample stays in Siem Reap
            {coords
              ? " · Straight-line distances from your location"
              : " · Enable location for distance-based sorting"}
            .
          </p>
        </div>
      </div>

      <div className="hotel-grid">
        {[...hotels]
          .sort((a, b) => (coords ? distance(a) - distance(b) : 0))
          .map((h) => (
            <HotelCard
              key={h.id}
              hotel={h}
              onOpen={openHotel}
              saved={saved}
              onToggleSave={toggleSave}
              showDistance={!!coords}
              distanceKm={coords ? distance(h) : null}
            />
          ))}
      </div>
    </>
  );
}
