import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../commons/_header';
import Footer from '../commons/_footer';
import { STUDIO_INFO } from '../data/studioCatalog';
import urbanBackdrop from '../../assets/img/asset-1.png';

const Contact = () => {
  const navigate = useNavigate();
  const [inquiryRef, setInquiryRef] = useState('');

  const handleInquirySubmit = (event) => {
    event.preventDefault();
    const code = `INQ-${String(Math.floor(1000 + Math.random() * 9000))}`;
    setInquiryRef(code);
    event.currentTarget.reset();
  };

  return (
    <div id="landing_lux" className="landing_lux mood_subpage">
      <Header />
      <main id="main-content">
        <section className="landing_lux_wrapper" data-sc-spotlight>
          <div className="landing_lux_wrapper_img">
            <img src={urbanBackdrop} alt="" width="1920" height="1080" loading="lazy" />
          </div>
          <div className="sc-scrim sc-scrim--lead" aria-hidden="true" />
          <div className="landing_lux_wrapper_container" data-sc-in data-sc-stagger="70">
            <p className="sc-label mood_kicker">Directions, Parking &amp; Private Events</p>
            <h1 className="landing_lux_wrapper_container_heading">Visit Mood Studio</h1>
            <p className="landing_lux_wrapper_container_p">
              {STUDIO_INFO.floor}, {STUDIO_INFO.building}, {STUDIO_INFO.neighborhood}.
            </p>
            <p className="landing_lux_wrapper_container_p">{STUDIO_INFO.parkingNote}</p>
            <button
              type="button"
              data-sc-magnet="0.24"
              className="landing_lux_wrapper_container_btn"
              onClick={() => navigate('/booking')}
            >
              Book Appointment
            </button>
          </div>
        </section>

        {/* Arrival Details & Direct Inquiry Form */}
        <section
          className="sc-section mood_subpage_section"
          aria-labelledby="concierge-form-heading"
        >
          <div className="sc-wrap mood_contact_grid">
            <div className="sc-stack mood_contact_info" data-sc-in data-sc-stagger="60">
              <h2 className="sc-display sc-display--md">Concierge &amp; Arrival Guide</h2>
              <div className="mood_contact_cards">
                <div className="mood_contact_card">
                  <h3>Direct Concierge</h3>
                  <p>
                    Phone / WhatsApp:{' '}
                    <a href={STUDIO_INFO.phoneHref}>{STUDIO_INFO.phone}</a>
                  </p>
                  <p>
                    Email: <a href={STUDIO_INFO.emailHref}>{STUDIO_INFO.email}</a>
                  </p>
                </div>

                <div className="mood_contact_card">
                  <h3>Opening Hours</h3>
                  <ul>
                    {STUDIO_INFO.hours.map((row) => (
                      <li key={row.days}>
                        <span>{row.days}:</span> <strong>{row.hours}</strong>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mood_contact_card">
                  <h3>GTC Tower Access</h3>
                  <p>
                    Vehicle entry via Chiromo Lane or Waiyaki Way service lane. Park on Basement
                    Level B2 near the Retail &amp; Wellness lobby and take the high-speed lift to
                    Floor 14.
                  </p>
                </div>
              </div>
            </div>

            <div className="mood_consult_form_card" data-sc-in>
              <h2 id="concierge-form-heading" className="sc-display sc-display--md mood_form_title">
                Send a Private Inquiry
              </h2>
              <p className="sc-body mood_form_sub">
                Planning a bridal suite buyout, corporate wellness day, or custom hair color
                transformation? Write to our lead concierge.
              </p>
              <form
                onSubmit={handleInquirySubmit}
                aria-labelledby="concierge-form-heading"
                className="consult"
              >
                <div className="consult_field">
                  <label htmlFor="contact-full-name" className="consult_label">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="contact-full-name"
                    name="fullName"
                    autoComplete="name"
                    required
                    placeholder="e.g. Wanjiku Njoroge"
                    className="consult_input"
                  />
                </div>

                <div className="consult_field">
                  <label htmlFor="contact-email" className="consult_label">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="contact-email"
                    name="email"
                    autoComplete="email"
                    inputMode="email"
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    required
                    placeholder="you@example.com"
                    className="consult_input"
                  />
                </div>

                <div className="consult_field">
                  <label htmlFor="contact-phone" className="consult_label">
                    Mobile / WhatsApp Number
                  </label>
                  <input
                    type="tel"
                    id="contact-phone"
                    name="phone"
                    autoComplete="tel"
                    inputMode="tel"
                    required
                    placeholder="+254 7XX XXX XXX"
                    className="consult_input"
                  />
                </div>

                <div className="consult_field">
                  <label htmlFor="contact-inquiry-type" className="consult_label">
                    Inquiry Type
                  </label>
                  <select
                    id="contact-inquiry-type"
                    name="inquiryType"
                    defaultValue="Bridal & Group Suite"
                    className="consult_input consult_select"
                  >
                    <option value="Bridal & Group Suite">Bridal &amp; Dowry Suite Buyout</option>
                    <option value="Corporate Wellness">Corporate Group / Executive Account</option>
                    <option value="Custom Extensions & Color">
                      Custom Hair Extensions / Color Quote
                    </option>
                    <option value="Private Suite Request">
                      Private Curtain-Screened Suite Request
                    </option>
                  </select>
                </div>

                <div className="consult_field">
                  <label htmlFor="contact-message" className="consult_label">
                    How can we tailor your visit?
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={3}
                    required
                    placeholder="Preferred dates, party size, or treatment goals"
                    className="consult_input consult_textarea"
                  />
                </div>

                <div className="consult_btns">
                  <button type="submit" className="consult_btns btn_primary">
                    Send Inquiry
                  </button>
                </div>

                {inquiryRef && (
                  <p className="consult_status" role="status">
                    Inquiry received ({inquiryRef}). Our Westlands concierge desk responds within 2
                    studio hours.
                  </p>
                )}
              </form>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Contact;
