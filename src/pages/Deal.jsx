import "./Deal.css";
import Icon from "../components/Icon";
import HotelCard from "../components/HotelCard";
import { hotels } from "../data/hotels";

export default function Deal({ openHotel, saved, setSaved }) {
  const toggleSave = (id) =>
    setSaved((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );

  return (
    <>
      <section className="page-intro deal-intro">
        <span className="eyebrow">A LITTLE EXTRA, JUST FOR YOU</span>
        <h1>Stay for the memories.<br />Love the little extras.</h1>
        <p>
          Better rates, leisurely breakfasts, and thoughtful perks.
          <br />Good things come with a CAMP stay.
        </p>
        <span className="deal-seal">UP TO<strong>30%</strong>LESS</span>
      </section>

      <div className="benefit-grid">
        {[
          {
            icon: "tag",
            title: "Your budget goes further",
            text: "Sample nightly rates from $28. More left for the things you came for.",
          },
          {
            icon: "coffee",
            title: "Wake up to a little extra",
            text: "Selected stays include breakfast for two. A delicious start, on the house.",
          },
          {
            icon: "clock",
            title: "Slow mornings welcome",
            text: "Ask your hotel about late checkout. Subject to availability at arrival.",
          },
        ].map((b) => (
          <div className="benefit-card" key={b.title}>
            <Icon name={b.icon} size={24} />
            <h3>{b.title}</h3>
            <p>{b.text}</p>
          </div>
        ))}
      </div>

      <div className="section-heading">
        <div>
          <span className="eyebrow">WORTH STAYING FOR</span>
          <h2>Great stays. Sweeter prices.</h2>
          <p>Explore our illustrative offers. Rates and benefits are demo content, not live inventory.</p>
        </div>
      </div>

      <div className="hotel-grid">
        {hotels.map((h) => (
          <HotelCard
            key={h.id}
            hotel={h}
            onOpen={openHotel}
            saved={saved}
            onToggleSave={toggleSave}
            showDistance={false}
          />
        ))}
      </div>
    </>
  );
}
