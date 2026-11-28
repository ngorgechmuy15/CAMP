import "./Home.css";
import Icon from "../components/Icon";
import HotelCard from "../components/HotelCard";
import SearchBar from "../components/SearchBar";
import { displayDate } from "../data/hotels";

export default function Home({
  filter, setFilter,
  saved, setSaved,
  destination, setDestination,
  checkin, setCheckin,
  checkout, setCheckout,
  guests, setGuests,
  searched, setSearched,
  showSaved, setShowSaved,
  message, setMessage,
  visibleHotels,
  openHotel,
  navigate,
  page, setPage,
  validDates,
}) {
  const toggleSave = (id) =>
    setSaved((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );

  return (
    <>
      <section className="hero">
        <img
          className="hero-background"
          src="/images/hero-background.jpg"
          alt="A peaceful pool surrounded by tropical palms and Khmer-style villas in Siem Reap"
        />
        <div className="hero-shade" />
        <div className="hero-copy">
          <span className="hero-eyebrow">
            <span /> A LITTLE CLOSER TO YOUR NEXT ADVENTURE
          </span>
          <h1>
            Good stays.
            <br />
            Great memories.
          </h1>
          <p>
            Find your kind of escape, without the extra spend.
            <br className="desktop-break" /> Thoughtfully picked stays in Siem Reap and beyond.
          </p>
          <button
            className="hero-link"
            onClick={() =>
              document.getElementById("stays")?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Explore your next stay <Icon name="arrow" size={17} />
          </button>
        </div>
        <span className="hero-place">
          <Icon name="pin" size={15} /> A slower kind of stay, Siem Reap
        </span>
        <div className="hero-index">
          <span /> 01 <i /> 03
        </div>
      </section>

      <div className="search-container">
        <SearchBar
          destination={destination} setDestination={setDestination}
          checkin={checkin} setCheckin={setCheckin}
          checkout={checkout} setCheckout={setCheckout}
          guests={guests} setGuests={setGuests}
          validDates={validDates}
          setMessage={setMessage}
          setSearched={setSearched}
          setFilter={setFilter}
          page={page} setPage={setPage}
        />
      </div>

      {message && (
        <p className="form-message" role="alert">{message}</p>
      )}

      <div className="trust-row">
        <span><Icon name="check" size={15} /> Handpicked, not just listed</span>
        <span><Icon name="tag" size={15} /> Great stays. Honest prices.</span>
        <span><Icon name="shield" size={15} /> Your next trip, made easy</span>
        <span className="trust-last">Made for your kind of travel <Icon name="spark" size={15} /></span>
      </div>

      <section className="stays-section" id="stays">
        <div className="section-heading">
          <div>
            <div className="eyebrow">
              {searched ? "YOUR NEXT ESCAPE" : "LESS SPENDING. MORE EXPLORING."}
            </div>
            <h2>
              {showSaved
                ? "Your saved little escapes."
                : searched
                  ? "A stay with your name on it."
                  : "Small prices. Big memories."}
            </h2>
            <p>
              {searched
                ? `Stays in ${destination || "all of Cambodia"}, Cambodia · ${displayDate(checkin)} – ${displayDate(checkout)} · ${guests} guests`
                : "Our favorite budget-friendly stays in Siem Reap. Big on comfort, easy on your wallet."}
            </p>
          </div>
          <button
            className="text-link"
            onClick={() => {
              setSearched(false);
              setShowSaved(!showSaved);
              setFilter("All stays");
            }}
          >
            {showSaved ? "View all stays" : "Your saved stays"}
            <Icon name={showSaved ? "arrow" : "heart"} size={16} />
          </button>
        </div>

        <div className="filter-row">
          {["All stays", "With a pool", "Breakfast included", "Under $50", "Top rated"].map((f, i) => (
            <button
              key={f}
              className={filter === f ? "selected" : ""}
              onClick={() => setFilter(f)}
            >
              <Icon name={["compass", "pool", "coffee", "tag", "star"][i]} size={15} />
              {f}
            </button>
          ))}
          <span>{visibleHotels.length} lovely places to stay</span>
        </div>

        <div className="hotel-grid">
          {visibleHotels.map((h) => (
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

        {visibleHotels.length === 0 && (
          <div className="empty-state">
            <Icon name="search" size={32} />
            <h3>No stays here just yet</h3>
            <p>Try Siem Reap, another filter, or save a hotel with the heart button.</p>
            <button
              className="button primary"
              onClick={() => {
                setDestination("Siem Reap");
                setSearched(false);
                setShowSaved(false);
                setFilter("All stays");
              }}
            >
              Show all stays
            </button>
          </div>
        )}
      </section>

      <section className="promo-grid">
        <div className="promo-card green-promo">
          <div>
            <span className="promo-eyebrow">
              <Icon name="spark" size={14} /> MORE LITTLE EXTRAS
            </span>
            <h2>A good stay.<br />An even better deal.</h2>
            <p>Room upgrades, lazy breakfasts, and more.<br />Discover stays that give a little extra.</p>
            <button onClick={() => navigate("Deal")}>
              Explore CAMP deals <Icon name="arrow" size={16} />
            </button>
          </div>
          <div className="discount-art">
            <span>GOOD<br />THINGS<br />INSIDE</span>
            <Icon name="tag" size={37} />
            <i />
          </div>
        </div>
        <div className="promo-card explore-promo">
          <div>
            <span className="promo-eyebrow">A LITTLE WANDER GOES A LONG WAY</span>
            <h2>Your next favorite place<br />might be nearby.</h2>
            <p>Less planning. More "let's go."<br />Find a lovely stay right around you.</p>
            <button onClick={() => navigate("Nearby")}>
              Explore nearby <Icon name="arrow" size={16} />
            </button>
          </div>
          <div className="map-art">
            <div className="map-road road-one" />
            <div className="map-road road-two" />
            <div className="map-road road-three" />
            <span className="map-pin"><Icon name="pin" size={30} /></span>
            <span className="map-dot" />
          </div>
        </div>
      </section>

      <section className="bottom-note">
        <span className="mini-brand"><Icon name="compass" size={25} /></span>
        <div>
          <h3>Not just a room. A little room to explore.</h3>
          <p>Local favorites, thoughtful comforts, and prices that leave room for more.</p>
        </div>
        <button
          className="text-link"
          onClick={() => {
            setFilter("Top rated");
            document.getElementById("stays")?.scrollIntoView({ behavior: "smooth" });
          }}
        >
          Find your CAMP <Icon name="arrow" size={16} />
        </button>
      </section>
    </>
  );
}
