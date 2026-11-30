import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../commons/_header';
import Footer from '../commons/_footer';
import { useRitual } from '../context/RitualContext';
import {
  STUDIO_FAQS,
  STUDIO_INFO,
  STUDIO_SPECIALISTS,
} from '../data/studioCatalog';

import Asset1 from '../../assets/img/webp/asset-1.webp';
import Asset2 from '../../assets/img/webp/asset-2.webp';
import Asset3 from '../../assets/img/webp/asset-3.webp';
import Asset5 from '../../assets/img/webp/asset-5.webp';
import Prod1 from '../../assets/img/webp/product-davines.webp';
import Prod2 from '../../assets/img/webp/product-keratin-olaplex.webp';

const SHOP_GALLERY = [
  {
    src: Asset2,
    title: 'The Mirror Gallery',
    caption: 'Daylight-calibrated styling chairs for true color and extension blending.',
  },
  {
    src: Asset1,
    title: '14th-Floor Reception & Lounge',
    caption: 'Acoustic calm above Westlands with single-origin Kenyan coffee and hibiscus tea.',
  },
  {
    src: Asset3,
    title: 'Manicure & Pedicure Sanctuary',
    caption: 'BIAB nail architecture tables and quilted botanical pedicure thrones.',
  },
] as const;

const About: React.FC = () => {
  const navigate = useNavigate();
  const { setPreferredSpecialistId } = useRitual();

  const teamMembers = STUDIO_SPECIALISTS.filter((sp) => sp.id !== 'any-specialist');

  const handleBookWithSpecialist = (specialistId: string) => {
    setPreferredSpecialistId(specialistId);
    navigate('/booking');
  };

  return (
    <div>
      <Header />
      <main id="main-content">
        {/* Real Shop Hero */}
        <section className="page-hero">
          <div className="hero-bg">
            <img
              src={Asset5}
              alt="Inside Mood Studio on the 14th floor of GTC Tower Westlands"
              width={1920}
              height={1080}
              fetchpriority="high"
            />
          </div>
          <div className="hero-scrim-lead" aria-hidden="true" />
          <div className="hero-scrim-top" aria-hidden="true" />
          <div className="architectural-frame" aria-hidden="true" />

          <div className="hero-inner">
            <div className="hero-content">
              <p className="eyebrow">14th Floor &middot; GTC Tower Westlands</p>
              <h1 className="hero-title">
                About Mood <em>Studio</em>
              </h1>
              <p className="hero-subtitle">
                Designed above the Westlands skyline, Mood Studio unites hair couture, BIAB nail
                architecture, barrier-first dermal therapy, and executive barbering in a calm,
                sunlit sanctuary. {STUDIO_INFO.privateSuiteNote}
              </p>
              <div className="hero-cta-row">
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => navigate('/booking')}
                >
                  Book Appointment
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Real Interior Gallery Strip */}
        <section className="section-light" aria-labelledby="gallery-heading">
          <div className="container">
            <div className="section-header-row">
              <div>
                <p className="eyebrow">Inside GTC Floor 14</p>
                <h2 id="gallery-heading" className="section-heading">
                  Step inside <em>our studio.</em>
                </h2>
              </div>
              <p className="secondary-body">
                Real views of our styling chairs, reception lounge, and quilted pedicure sanctuary in
                Westlands, Nairobi.
              </p>
            </div>

            <div className="cards-grid-3">
              {SHOP_GALLERY.map((photo) => (
                <article key={photo.title} className="product-card">
                  <div className="product-media" style={{ aspectRatio: '4 / 3' }}>
                    <img src={photo.src} alt={photo.title} width={1920} height={1080} loading="lazy" />
                  </div>
                  <div className="product-body">
                    <div className="product-head">
                      <h3>{photo.title}</h3>
                    </div>
                    <p className="product-desc">{photo.caption}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Master Specialists Roster */}
        <section className="section-dark" aria-labelledby="team-heading">
          <div className="container">
            <div className="section-header-row">
              <div>
                <p className="eyebrow">Senior Craftspeople</p>
                <h2 id="team-heading" className="section-heading section-heading--light">
                  Meet Our Master <em>Specialists</em>
                </h2>
              </div>
              <p className="body-dark-soft">
                Every chair at Mood Studio is led by a senior craftsperson trained in textured,
                relaxed, coiled, and European hair structures as well as clinical nail and dermal
                hygiene.
              </p>
            </div>

            <div className="cards-grid-2">
              {teamMembers.map((member) => (
                <article key={member.id} className="atelier-card">
                  <div className="card-meta-row">
                    <span>{member.specialty}</span>
                    <span>{member.experience}</span>
                  </div>
                  <h3 className="card-title">{member.name}</h3>
                  <p className="eyebrow" style={{ margin: 0 }}>
                    {member.role}
                  </p>
                  <p className="body-dark-soft">{member.bio}</p>
                  <div style={{ marginTop: 'auto', paddingTop: '0.5rem' }}>
                    <button
                      type="button"
                      className="link-action"
                      onClick={() => handleBookWithSpecialist(member.id)}
                    >
                      Book with {member.name.split(' ')[0]}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Clean Formulations & Hospital-Grade Sterilization (Real Product Photos) */}
        <section className="section-light" aria-labelledby="standards-heading">
          <div className="container philosophy-grid">
            <div>
              <p className="eyebrow">Apothecary &amp; Clinical Standards</p>
              <h2 id="standards-heading" className="section-heading">
                Clean Formulations &amp; <em>Hospital-Grade Sterilization</em>
              </h2>
              <p className="lead-body">
                We partner exclusively with Certified B-Corp Davines sustainable botanicals from
                Parma, patented Olaplex disulfide bond technology, and formaldehyde-free Amazon
                Keratin Protein + Caviar therapy.
              </p>
              <p className="secondary-body" style={{ marginBottom: '2rem' }}>
                All manicure and barbering steel instruments undergo medical autoclave sterilization
                between every guest.
              </p>
              <button type="button" className="btn-dark" onClick={() => navigate('/serve')}>
                View Full Treatment Menu
              </button>
            </div>

            <div className="philosophy-media">
              <figure className="editorial-frame editorial-frame--primary">
                <img
                  src={Prod1}
                  alt="Davines botanical hair care collection at Mood Studio"
                  width={700}
                  height={467}
                  loading="lazy"
                />
              </figure>
              <figure className="editorial-frame editorial-frame--overlap">
                <img
                  src={Prod2}
                  alt="Amazon Keratin Protein and Caviar treatment at Mood Studio"
                  width={1920}
                  height={528}
                  loading="lazy"
                />
              </figure>
            </div>
          </div>
        </section>

        {/* FAQ Accordion */}
        <section className="section-dark" aria-labelledby="faq-heading">
          <div className="container">
            <p className="eyebrow">Before You Arrive</p>
            <h2 id="faq-heading" className="section-heading section-heading--light">
              Frequently Asked <em>Questions</em>
            </h2>
            <div className="faq-list">
              {STUDIO_FAQS.map((item, idx) => (
                <details key={item.q} open={idx === 0} className="faq-item">
                  <summary>{item.q}</summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default About;
