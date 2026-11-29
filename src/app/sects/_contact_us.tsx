import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../commons/_header';
import Footer from '../commons/_footer';
import { STUDIO_INFO } from '../data/studioCatalog';
import HeroSanctuary from '../../assets/img/nairobi/hero-sanctuary.webp';

const Contact: React.FC = () => {
  const navigate = useNavigate();
  const [inquiryRef, setInquiryRef] = useState('');

  const handleInquirySubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const code = `INQ-${String(Math.floor(1000 + Math.random() * 9000))}`;
    setInquiryRef(code);
    event.currentTarget.reset();
  };

  return (
    <div>
      <Header />
      <main id="main-content">
        <section className="page-hero">
          <div className="hero-bg">
            <img
              src={HeroSanctuary}
              alt="MOOD Studio reception on the 14th Floor of GTC Westlands"
              width={1376}
              height={768}
              fetchpriority="high"
            />
          </div>
          <div className="hero-scrim-lead" aria-hidden="true" />
          <div className="hero-scrim-top" aria-hidden="true" />
          <div className="architectural-frame" aria-hidden="true" />

          <div className="hero-inner">
            <div className="hero-content">
              <p className="eyebrow">Directions, Parking &amp; Private Events</p>
              <h1 className="hero-title">
                Visit Mood <em>Studio</em>
              </h1>
              <p className="hero-subtitle">
                {STUDIO_INFO.floor}, {STUDIO_INFO.building}, {STUDIO_INFO.neighborhood}.{' '}
                {STUDIO_INFO.parkingNote}
              </p>
              <div className="hero-cta-row">
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => navigate('/booking')}
                >
                  Reserve a Session
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="section-light" aria-labelledby="concierge-form-heading">
          <div className="container cards-grid-2">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div>
                <p className="eyebrow">Arrival &amp; Reception</p>
                <h2 className="section-heading">
                  Concierge &amp; <em>Arrival Guide</em>
                </h2>
              </div>

              <div className="atelier-card">
                <div className="card-meta-row">
                  <span>Direct Concierge</span>
                </div>
                <p className="secondary-body">
                  Phone / WhatsApp:{' '}
                  <a href={STUDIO_INFO.phoneHref} className="link-action">
                    {STUDIO_INFO.phone}
                  </a>
                </p>
                <p className="secondary-body">
                  Email:{' '}
                  <a href={STUDIO_INFO.emailHref} className="link-action">
                    {STUDIO_INFO.email}
                  </a>
                </p>
              </div>

              <div className="atelier-card">
                <div className="card-meta-row">
                  <span>Opening Hours (EAT)</span>
                </div>
                <ul className="card-bullets">
                  {STUDIO_INFO.hours.map((row) => (
                    <li key={row.days}>
                      <strong>{row.days}:</strong> {row.hours}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="atelier-card">
                <div className="card-meta-row">
                  <span>GTC Tower Access</span>
                </div>
                <p className="secondary-body">
                  Enter via Chiromo Lane or Waiyaki Way service lane. Park on Basement Level B2 near
                  the Retail &amp; Wellness lobby and take the high-speed lift to Floor 14.
                </p>
              </div>
            </div>

            <div className="dark-form-panel">
              <p className="eyebrow">Private Events &amp; Consultations</p>
              <h2 id="concierge-form-heading" className="section-heading section-heading--light">
                Send a Private <em>Inquiry</em>
              </h2>
              <p className="body-dark-soft" style={{ marginBottom: '1.5rem' }}>
                Planning a bridal suite buyout, corporate wellness day, or custom hair color
                transformation? Write to our lead concierge.
              </p>

              <form onSubmit={handleInquirySubmit} className="luxury-form">
                <div className="field">
                  <label htmlFor="contact-full-name">Full Name</label>
                  <input
                    id="contact-full-name"
                    name="fullName"
                    type="text"
                    required
                    placeholder="e.g. Wanjiku Njoroge"
                  />
                </div>
                <div className="form-row">
                  <div className="field">
                    <label htmlFor="contact-email">Email Address</label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      placeholder="you@example.com"
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="contact-phone">Mobile / WhatsApp Number</label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      required
                      placeholder="+254 7XX XXX XXX"
                    />
                  </div>
                </div>
                <div className="field">
                  <label htmlFor="contact-inquiry-type">Inquiry Type</label>
                  <select
                    id="contact-inquiry-type"
                    name="inquiryType"
                    defaultValue="Bridal & Group Suite"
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
                <div className="field">
                  <label htmlFor="contact-message">How can we tailor your visit?</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={3}
                    required
                    placeholder="Preferred dates, party size, or treatment goals"
                  />
                </div>
                <button type="submit" className="btn-primary btn-full">
                  Send Inquiry
                </button>
                {inquiryRef && (
                  <p className="form-status" role="status">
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
