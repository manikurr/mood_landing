import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import logo from '../../assets/img/webp/logo.webp';
import { STUDIO_INFO } from '../data/studioCatalog';

const Footer: React.FC = () => {
  const navigate = useNavigate();

  return (
    <>
      <section className="closing-sanctuary" aria-label="Visit and reservation details">
        <div className="container closing-grid">
          <div className="closing-statement">
            <p className="eyebrow">14th Floor, GTC Tower &middot; Westlands, Nairobi</p>
            <h2 className="closing-title">
              Your chair is waiting
              <br />
              <em>at sunset.</em>
            </h2>
            <button type="button" className="btn-primary" onClick={() => navigate('/booking')}>
              Book Appointment
            </button>
          </div>

          <div className="closing-details">
            <div className="detail-block">
              <h3>Sanctuary Location</h3>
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
                  <NavLink to="/about-us">Meet Our Specialists &amp; FAQ</NavLink>
                </li>
                <li>
                  <NavLink to="/contact-us">Directions &amp; Event Inquiry</NavLink>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container footer-inner">
          <NavLink to="/" className="brand-mark" aria-label="Mood Studio Home">
            <img src={logo} alt="MOOD Studio" className="footer-logo" width={84} height={24} />
          </NavLink>
          <span>
            HAIR &middot; NAILS &middot; MAKEUP &middot; SKIN &middot; BARBER &middot; 14th Floor,
            GTC Westlands
          </span>
        </div>
      </footer>
    </>
  );
};

export default Footer;
