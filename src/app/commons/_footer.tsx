import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { STUDIO_INFO } from '../data/studioCatalog';

const Footer: React.FC = () => {
  const navigate = useNavigate();

  return (
    <>
      <section className="closing-sanctuary" aria-label="Visit and reservation details">
        <div className="container closing-grid">
          <div className="closing-statement">
            <p className="eyebrow">GTC Office Tower &middot; Westlands, Nairobi</p>
            <h2 className="closing-title">
              Step out of the elevator.
              <br />
              <em>Leave the city behind.</em>
            </h2>
            <button type="button" className="btn-primary" onClick={() => navigate('/booking')}>
              Reserve a Session
            </button>
          </div>

          <div className="closing-details">
            <div className="detail-block">
              <h3>Location</h3>
              <p>
                {STUDIO_INFO.floor}
                <br />
                Waiyaki Way &amp; Chiromo Lane, Westlands
                <br />
                3-hour validated Level B2 parking
              </p>
            </div>
            <div className="detail-block">
              <h3>Hours (EAT)</h3>
              <p>
                Mon - Sat: 9:00 AM - 8:00 PM
                <br />
                Sun &amp; Holidays: 10:00 AM - 6:00 PM
              </p>
            </div>
            <div className="detail-block">
              <h3>Concierge</h3>
              <p>
                <a href={STUDIO_INFO.phoneHref}>{STUDIO_INFO.phone}</a>
                <br />
                <a href={STUDIO_INFO.emailHref}>{STUDIO_INFO.email}</a>
              </p>
            </div>
            <div className="detail-block">
              <h3>Explore</h3>
              <ul>
                <li>
                  <NavLink to="/serve">Service &amp; Price Menu</NavLink>
                </li>
                <li>
                  <NavLink to="/urban">Packages &amp; Bridal Suites</NavLink>
                </li>
                <li>
                  <NavLink to="/about-us">Specialists &amp; FAQ</NavLink>
                </li>
                <li>
                  <NavLink to="/contact-us">Directions &amp; Inquiry</NavLink>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container footer-inner">
          <span className="footer-brand">MOOD &middot; NAIROBI, KENYA</span>
          <span>&copy; 2026 MOOD Studio. 14th Floor, GTC Westlands.</span>
        </div>
      </footer>
    </>
  );
};

export default Footer;
