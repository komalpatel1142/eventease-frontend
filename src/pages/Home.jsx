import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="page">
      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow">Professional Event Planning Services</p>
          <h1>EventEase Booking Management Portal</h1>
          <p>
            EventEase Planners helps clients request venue booking, catering,
            photography, and decoration packages through a simple online event
            booking management portal.
          </p>

          <div className="hero-actions">
            <Link to="/packages" className="btn-primary">
              View Packages
            </Link>
            <Link to="/register" className="btn-secondary">
              Create Account
            </Link>
          </div>
        </div>

        <div className="hero-box">
          <h2>Packages</h2>
          <ul>
            <li>Venue Booking</li>
            <li>Catering Package</li>
            <li>Photography Package</li>
            <li>Decoration Package</li>
          </ul>
        </div>
      </section>

      <section className="section">
        <h2>Project Objective</h2>
        <p>
          This portal helps clients submit event booking requests while
          administrators manage packages, review client bookings, and update
          booking statuses. The system uses React, Node.js, Express.js, JWT
          authentication, and MySQL database integration.
        </p>
      </section>
    </div>
  );
};

export default Home;
