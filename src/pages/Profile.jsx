import "./Profile.css";
import Icon from "../components/Icon";
import BookingList from "../components/BookingList";

export default function Profile({
  user, setUser,
  bookings,
  navigate,
  editing, setEditing,
  message, setMessage,
  demoProfiles, setDemoProfiles,
  setAuth,
}) {
  return (
    <>
      <section className="page-intro compact-intro">
        <span className="eyebrow">YOUR LITTLE CORNER OF CAMP</span>
        <h1>{user ? `Hello, ${user.name.split(" ")[0]}.` : "Good to have you here."}</h1>
        <p>
          {user
            ? "Your details, your travels, your next adventure."
            : "Make yourself at home. Your next adventure starts here."}
        </p>
      </section>

      <div className="profile-layout">
        <section className="profile-card">
          <div className="profile-avatar">
            {user ? user.name.charAt(0).toUpperCase() : <Icon name="user" size={31} />}
          </div>
          <h2>{user ? user.name : "A little more you."}</h2>
          <p>
            {user
              ? user.email
              : "Try the CAMP account experience to see your profile and stays together."}
          </p>

          {user ? (
            <>
              <dl className="profile-details">
                <dt>Full name</dt>
                <dd>{user.name}</dd>
                <dt>Email address</dt>
                <dd>{user.email}</dd>
                <dt>Phone number</dt>
                <dd>{user.phone || "Not added yet"}</dd>
              </dl>

              {editing && (
                <form
                  className="edit-form"
                  onSubmit={(e) => {
                    e.preventDefault();
                    const phone = String(new FormData(e.currentTarget).get("phone"));
                    setUser({ ...user, phone });
                    setDemoProfiles((profiles) =>
                      profiles.map((profile) =>
                        profile.email === user.email ? { ...profile, phone } : profile,
                      ),
                    );
                    setEditing(false);
                    setMessage("Your demo phone number has been updated.");
                  }}
                >
                  <label>
                    Phone number
                    <input name="phone" type="tel" defaultValue={user.phone} required />
                  </label>
                  <button className="button primary">Save phone number</button>
                  <button type="button" className="text-link" onClick={() => setEditing(false)}>
                    Cancel
                  </button>
                </form>
              )}

              <button
                className="button primary full-width"
                onClick={() => setEditing(!editing)}
              >
                Edit phone number
              </button>
              <button
                className="button secondary full-width"
                onClick={() => {
                  setUser(null);
                  setEditing(false);
                  setMessage("You've logged out of your demo profile.");
                }}
              >
                <Icon name="logout" size={16} />
                Log out
              </button>
            </>
          ) : (
            <>
              <button className="button primary full-width" onClick={() => setAuth("signup")}>
                Create an account <Icon name="arrow" size={16} />
              </button>
              <button className="button secondary full-width" onClick={() => setAuth("login")}>
                Log in
              </button>
            </>
          )}

          <p className="demo-note">
            Interface demo only. No real account is created. Details clear when you refresh.
          </p>
          {message && (
            <p className="success-message" role="status">{message}</p>
          )}
        </section>

        <section className="profile-history">
          <div className="section-heading">
            <div>
              <h2>Booking history</h2>
              <p>Your stays, all in one little place.</p>
            </div>
            <Icon name="calendar" size={23} />
          </div>
          {bookings.length ? (
            <BookingList bookings={bookings} />
          ) : (
            <div className="empty-state">
              <Icon name="calendar" size={36} />
              <h3>A blank page for new memories.</h3>
              <p>Your booking history will appear here after you try a reservation.</p>
              <button className="text-link" onClick={() => navigate("Home")}>
                Explore stays <Icon name="arrow" size={16} />
              </button>
            </div>
          )}
        </section>
      </div>
    </>
  );
}
