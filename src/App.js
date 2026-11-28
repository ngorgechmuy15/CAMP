import { useEffect, useRef, useState } from "react";
import "./App.css";

import Icon from "./components/Icon";
import Modal from "./components/Modal";
import Home from "./pages/Home";
import Nearby from "./pages/Nearby";
import Deal from "./pages/Deal";
import Booking from "./pages/Booking";
import Profile from "./pages/Profile";

import { hotels, dateAfter, displayDate } from "./data/hotels";

export default function App() {
  const [page, setPage] = useState("Home");
  const [filter, setFilter] = useState("All stays");
  const [saved, setSaved] = useState([]);
  const [destination, setDestination] = useState("Siem Reap");
  const [checkin, setCheckin] = useState(dateAfter(7));
  const [checkout, setCheckout] = useState(dateAfter(9));
  const [guests, setGuests] = useState(2);
  const [searched, setSearched] = useState(false);
  const [selected, setSelected] = useState(null);
  const [step, setStep] = useState("room");
  const [room, setRoom] = useState("Deluxe double");
  const [bookings, setBookings] = useState([]);
  const [user, setUser] = useState(null);
  const [demoProfiles, setDemoProfiles] = useState([]);
  const [auth, setAuth] = useState(null);
  const [editing, setEditing] = useState(false);
  const [message, setMessage] = useState("");
  const [coords, setCoords] = useState(null);
  const [locationStatus, setLocationStatus] = useState("");
  const [locating, setLocating] = useState(false);
  const [showSaved, setShowSaved] = useState(false);
  const [lastBooking, setLastBooking] = useState(null);

  const nights = Math.max(
    1,
    Math.round(
      (new Date(checkout).getTime() - new Date(checkin).getTime()) / 86400000,
    ),
  );
  const roomExtra = room === "Family suite" ? 30 : 0;
  const validDates = checkout > checkin && checkin >= dateAfter(0);

  const navigate = (next) => {
    setPage(next);
    setShowSaved(false);
    setMessage("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openHotel = (hotel) => {
    setSelected(hotel);
    setStep("room");
    setRoom(guests > 2 ? "Family suite" : "Deluxe double");
    setMessage("");
  };

  const distance = (hotel) => {
    if (!coords) return 0;
    const rad = (v) => (v * Math.PI) / 180;
    const a =
      Math.sin(rad(hotel.lat - coords.lat) / 2) ** 2 +
      Math.cos(rad(coords.lat)) *
        Math.cos(rad(hotel.lat)) *
        Math.sin(rad(hotel.lng - coords.lng) / 2) ** 2;
    return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  };

  const locate = () => {
    if (!navigator.geolocation) {
      setLocationStatus(
        "Location is unavailable in this browser. You can still explore our Siem Reap stays.",
      );
      return;
    }
    setLocating(true);
    setLocationStatus("");
    navigator.geolocation.getCurrentPosition(
      (p) => {
        setCoords({ lat: p.coords.latitude, lng: p.coords.longitude });
        setLocating(false);
        setLocationStatus(
          "Location found. Sample stays are sorted by distance from you.",
        );
      },
      () => {
        setLocating(false);
        setLocationStatus(
          "We couldn't access your location. Allow location access in your browser, or explore Siem Reap below.",
        );
      },
      { timeout: 10000 },
    );
  };

  const visibleHotels = hotels
    .filter(
      (h) =>
        (!showSaved || saved.includes(h.id)) &&
        (filter === "All stays" ||
          (filter === "With a pool" && h.amenities.includes("pool")) ||
          (filter === "Breakfast included" &&
            h.amenities.includes("breakfast")) ||
          (filter === "Under $50" && h.price < 50) ||
          (filter === "Top rated" && Number(h.rating) >= 4.9)),
    )
    .filter(
      (h) =>
        !searched ||
        !destination ||
        h.province.toLowerCase() === destination.trim().toLowerCase(),
    )
    .sort((a, b) =>
      page === "Nearby" && coords ? distance(a) - distance(b) : 0,
    );

  const submitBooking = (event) => {
    event.preventDefault();
    if (!selected || !validDates) {
      setMessage("Please choose a valid check-in and check-out date.");
      return;
    }
    const booking = {
      id: `CAMP-${Date.now().toString().slice(-6)}`,
      hotel: selected,
      checkin,
      checkout,
      guests,
      room,
      total: (selected.price + roomExtra) * nights,
      created: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
    };
    setBookings([booking, ...bookings]);
    setLastBooking(booking);
    setStep("success");
  };

  return (
    <div className="app">
      {/* ── Header ──────────────────────────────────────────── */}
      <header className="site-header">
        <div className="header-inner">
          <button
            className="brand"
            onClick={() => navigate("Home")}
            aria-label="CAMP home"
          >
            <img
              className="brand-logo"
              src="/images/camp-logo1.webp"
              alt="CAMP"
            />
          </button>
          <nav aria-label="Main navigation">
            {["Home", "Nearby", "Deal", "Booking", "Profile"].map((item, i) => (
              <button
                key={item}
                className={page === item ? "active" : ""}
                onClick={() => navigate(item)}
              >
                <Icon
                  name={["home", "pin", "tag", "calendar", "user"][i]}
                  size={17}
                />
                {item}
                {item === "Booking" && bookings.length > 0 && (
                  <span className="nav-count">{bookings.length}</span>
                )}
              </button>
            ))}
          </nav>
          <div className="header-right">
            <span className="currency">
              USD <span>⌄</span>
            </span>
            <span className="header-divider" />
            <button
              className="avatar"
              aria-label="Open profile"
              onClick={() => navigate("Profile")}
            >
              {user ? (
                user.name.slice(0, 1).toUpperCase()
              ) : (
                <Icon name="user" size={19} />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* ── Main pages ──────────────────────────────────────── */}
      <main className="main-container">
        {page === "Home" && (
          <Home
            filter={filter}
            setFilter={setFilter}
            saved={saved}
            setSaved={setSaved}
            destination={destination}
            setDestination={setDestination}
            checkin={checkin}
            setCheckin={setCheckin}
            checkout={checkout}
            setCheckout={setCheckout}
            guests={guests}
            setGuests={setGuests}
            searched={searched}
            setSearched={setSearched}
            showSaved={showSaved}
            setShowSaved={setShowSaved}
            message={message}
            setMessage={setMessage}
            visibleHotels={visibleHotels}
            openHotel={openHotel}
            navigate={navigate}
            page={page}
            setPage={setPage}
            validDates={validDates}
          />
        )}

        {page === "Nearby" && (
          <Nearby
            coords={coords}
            locate={locate}
            locating={locating}
            locationStatus={locationStatus}
            distance={distance}
            openHotel={openHotel}
            saved={saved}
            setSaved={setSaved}
          />
        )}

        {page === "Deal" && (
          <Deal openHotel={openHotel} saved={saved} setSaved={setSaved} />
        )}

        {page === "Booking" && (
          <Booking
            bookings={bookings}
            navigate={navigate}
            openHotel={openHotel}
            saved={saved}
            setSaved={setSaved}
          />
        )}

        {page === "Profile" && (
          <Profile
            user={user}
            setUser={setUser}
            bookings={bookings}
            navigate={navigate}
            editing={editing}
            setEditing={setEditing}
            message={message}
            setMessage={setMessage}
            demoProfiles={demoProfiles}
            setDemoProfiles={setDemoProfiles}
            setAuth={setAuth}
          />
        )}
      </main>

      {/* ── Footer ──────────────────────────────────────────── */}
      <footer className="footer">
        <div>
          <button className="brand" onClick={() => navigate("Home")}>
            CAMP<span className="brand-dot">.</span>
          </button>
          <span>Find a place. Make a memory.</span>
        </div>
        <p>© {new Date().getFullYear()} CAMP. A little escape, made simple.</p>
        <span className="footer-demo">
          <span /> Made for exploring · Interface demo
        </span>
      </footer>

      {/* ── Hotel detail / booking modal ────────────────────── */}
      {selected && (
        <Modal
          onClose={() => setSelected(null)}
          title={
            step === "success"
              ? "A little adventure, planned."
              : step === "review"
                ? "Make it your next memory."
                : selected.name
          }
        >
          {step === "success" && lastBooking ? (
            <div className="booking-success">
              <span className="success-icon">
                <Icon name="check" size={36} />
              </span>
              <span className="eyebrow">
                YOU'RE ALL SET — DEMO CONFIRMATION
              </span>
              <h2>Your escape is on the calendar.</h2>
              <p>
                {selected.name} · {lastBooking.id}
              </p>
              <div className="confirmation-details">
                <span>
                  Check in
                  <strong>{displayDate(lastBooking.checkin)} · 2:00 PM</strong>
                </span>
                <span>
                  Check out
                  <strong>
                    {displayDate(lastBooking.checkout)} · 12:00 PM
                  </strong>
                </span>
                <span>
                  Room
                  <strong>
                    {lastBooking.room} · {lastBooking.guests} guests
                  </strong>
                </span>
                <span>
                  Total<strong>${lastBooking.total}</strong>
                </span>
              </div>
              <p className="demo-note">
                This is a sample reservation. No payment was collected and no
                hotel has been booked.
              </p>
              <button
                className="button primary full-width"
                onClick={() => {
                  setSelected(null);
                  navigate("Booking");
                }}
              >
                View my bookings <Icon name="arrow" size={17} />
              </button>
            </div>
          ) : step === "room" ? (
            <>
              <img
                className="detail-image"
                src={selected.image}
                alt={selected.name}
              />
              <div className="detail-top">
                <span>
                  <Icon name="pin" size={15} />
                  {selected.area}
                </span>
                <span className="rating">
                  <Icon name="star" size={14} />
                  {selected.rating} ({selected.reviews} reviews)
                </span>
              </div>
              <p className="detail-description">
                A welcoming little retreat after a day of exploring{" "}
                {selected.province}. Relax in a thoughtfully furnished room with
                air conditioning, a private bathroom, complimentary Wi-Fi, and
                all the essentials for a comfortable stay.
              </p>
              <h3>Find your kind of room</h3>
              <div className="room-options">
                {["Deluxe double", "Family suite"].map((r, i) => (
                  <button
                    className={`room-option ${room === r ? "chosen" : ""}`}
                    onClick={() => {
                      setRoom(r);
                      if (r === "Deluxe double") setGuests(Math.min(guests, 2));
                    }}
                    key={r}
                  >
                    <span className="radio-dot" />
                    <div>
                      <strong>{r}</strong>
                      <span>
                        <Icon name="bed" size={14} />
                        {i ? "2 queen beds" : "1 king bed"}
                        <Icon name="people" size={14} />
                        Up to {i ? 4 : 2} guests
                      </span>
                      <small>
                        {i ? "48" : "28"} m² · Air conditioning · Private
                        bathroom
                      </small>
                    </div>
                    <b>
                      ${selected.price + (i ? 30 : 0)}
                      <small>/night</small>
                    </b>
                  </button>
                ))}
              </div>
              <div className="detail-perks">
                <span>
                  <Icon name="wifi" size={17} />
                  Free Wi-Fi
                </span>
                {selected.amenities.includes("pool") && (
                  <span>
                    <Icon name="pool" size={17} />
                    Swimming pool
                  </span>
                )}
                <span>
                  <Icon name="coffee" size={17} />
                  {selected.amenities.includes("breakfast")
                    ? "Breakfast included"
                    : "Café on site"}
                </span>
              </div>
              <button
                className="button primary full-width"
                onClick={() => setStep("review")}
              >
                Choose this room <Icon name="arrow" size={17} />
              </button>
              <p className="demo-note">
                Sample rooms and availability. No payment required.
              </p>
            </>
          ) : (
            <form className="review-form" onSubmit={submitBooking}>
              <div className="review-hotel">
                <img src={selected.image} alt={selected.name} />
                <div>
                  <h3>{selected.name}</h3>
                  <p>{selected.area}</p>
                  <span>
                    {room} ·{" "}
                    {room === "Family suite" ? "2 queen beds" : "1 king bed"}
                  </span>
                </div>
              </div>
              <div className="form-grid">
                <label>
                  Check in
                  <input
                    type="date"
                    value={checkin}
                    min={dateAfter(0)}
                    onChange={(e) => setCheckin(e.target.value)}
                    required
                  />
                </label>
                <label>
                  Check out
                  <input
                    type="date"
                    value={checkout}
                    min={checkin}
                    onChange={(e) => setCheckout(e.target.value)}
                    required
                  />
                </label>
                <label>
                  Guests
                  <select
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                  >
                    {Array.from(
                      { length: room === "Family suite" ? 4 : 2 },
                      (_, i) => (
                        <option key={i} value={i + 1}>
                          {i + 1} {i ? "guests" : "guest"}
                        </option>
                      ),
                    )}
                  </select>
                </label>
                <label>
                  Room type
                  <select
                    value={room}
                    onChange={(e) => {
                      setRoom(e.target.value);
                      if (e.target.value === "Deluxe double")
                        setGuests(Math.min(guests, 2));
                    }}
                  >
                    <option>Deluxe double</option>
                    <option>Family suite</option>
                  </select>
                </label>
                <label>
                  Guest full name
                  <input
                    name="name"
                    placeholder="Your full name"
                    autoComplete="name"
                    defaultValue={user?.name}
                    required
                  />
                </label>
                <label>
                  Email address
                  <input
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    autoComplete="email"
                    defaultValue={user?.email}
                    required
                  />
                </label>
              </div>
              <div className="price-summary">
                <span>
                  ${selected.price + roomExtra} × {validDates ? nights : "—"}{" "}
                  nights
                  <b>
                    ${validDates ? (selected.price + roomExtra) * nights : "—"}
                  </b>
                </span>
                <span>
                  Booking fee<b className="free">On us</b>
                </span>
                <div>
                  <strong>Total · USD</strong>
                  <strong>
                    ${validDates ? (selected.price + roomExtra) * nights : "—"}
                  </strong>
                </div>
              </div>
              <div className="notice">
                <Icon name="shield" size={18} />
                Demo reservation only. No payment and no real hotel booking.
              </div>
              {message && (
                <p className="form-message" role="alert">
                  {message}
                </p>
              )}
              <button
                className="button primary full-width"
                disabled={
                  !validDates || guests > (room === "Family suite" ? 4 : 2)
                }
              >
                Confirm demo booking <Icon name="arrow" size={17} />
              </button>
              <button
                className="text-link back-link"
                type="button"
                onClick={() => setStep("room")}
              >
                Back to room details
              </button>
            </form>
          )}
        </Modal>
      )}

      {/* ── Auth modal ──────────────────────────────────────── */}
      {auth && (
        <Modal
          title={
            auth === "signup"
              ? "Find your home at CAMP."
              : "Welcome back, explorer."
          }
          onClose={() => setAuth(null)}
        >
          <p className="auth-description">
            {auth === "signup"
              ? "A few little details. A world of possibilities."
              : "Try the login flow with any email and a password of 6 or more characters."}
          </p>
          <div className="notice">
            <Icon name="shield" size={18} />
            Demo only — use sample details, not your real password. Nothing is
            verified or saved after refresh.
          </div>
          <form
            className="auth-form"
            onSubmit={(e) => {
              e.preventDefault();
              const data = new FormData(e.currentTarget);
              const email = String(data.get("email"));
              const profile =
                auth === "signup"
                  ? {
                      name: String(data.get("name")),
                      email,
                      phone: String(data.get("phone")),
                    }
                  : demoProfiles.find(
                      (p) => p.email.toLowerCase() === email.toLowerCase(),
                    ) || {
                      name: "CAMP Explorer",
                      email,
                      phone: "",
                    };
              if (auth === "signup")
                setDemoProfiles([
                  ...demoProfiles.filter(
                    (p) => p.email.toLowerCase() !== email.toLowerCase(),
                  ),
                  profile,
                ]);
              setUser(profile);
              setAuth(null);
              setMessage(
                auth === "signup"
                  ? "Your demo profile is ready. Make yourself at home."
                  : "You're now viewing a demo profile.",
              );
              navigate("Profile");
            }}
          >
            {auth === "signup" && (
              <>
                <label>
                  Full name
                  <input
                    name="name"
                    placeholder="e.g. Alex Morgan"
                    autoComplete="off"
                    required
                  />
                </label>
                <label>
                  Phone number
                  <input
                    type="tel"
                    name="phone"
                    placeholder="+855 12 345 678"
                    autoComplete="off"
                    required
                  />
                </label>
              </>
            )}
            <label>
              Email address
              <input
                type="email"
                name="email"
                placeholder="alex@example.com"
                autoComplete="off"
                required
              />
            </label>
            <label>
              Password
              <input
                type="password"
                name="password"
                placeholder="At least 6 characters"
                minLength={6}
                autoComplete="new-password"
                required
              />
            </label>
            <button className="button primary full-width">
              {auth === "signup" ? "Create demo account" : "Try demo login"}
              <Icon name="arrow" size={17} />
            </button>
          </form>
          <p className="auth-switch">
            {auth === "signup"
              ? "Already exploring with CAMP?"
              : "New around here?"}{" "}
            <button
              onClick={() => setAuth(auth === "signup" ? "login" : "signup")}
            >
              {auth === "signup" ? "Log in" : "Create an account"}
            </button>
          </p>
        </Modal>
      )}
    </div>
  );
}
