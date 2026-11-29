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

import HeroApothecary from '../../assets/img/nairobi/hero-apothecary.webp';
import ProductTsavo from '../../assets/img/nairobi/product-tsavo-clay.webp';
import ProductCedar from '../../assets/img/nairobi/product-cedar-beard.webp';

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
        <section className="page-hero">
          <div className="hero-bg">
            <img
              src={HeroApothecary}
              alt="MOOD Studio interior apothecary and skyline lounge"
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
              <p className="eyebrow">14th Floor &middot; GTC Tower Westlands</p>
              <h1 className="hero-title">
                About Mood <em>Studio</em>
              </h1>
              <p className="hero-subtitle">{STUDIO_INFO.privateSuiteNote}</p>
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
                Every chair at Mood Studio is led by a senior specialist trained in textured,
                coiled, relaxed, and European hair structures plus clinical nail and dermal care.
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

        <section className="section-light" aria-labelledby="standards-heading">
          <div className="container philosophy-grid">
            <div>
              <p className="eyebrow">Clean Formulations &amp; Hygiene</p>
              <h2 id="standards-heading" className="section-heading">
                Botanical discipline &amp; <em>hospital-grade sterilization.</em>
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
                  src={ProductTsavo}
                  alt="Stoneware clay vessel on warm travertine"
                  width={896}
                  height={1200}
                  loading="lazy"
                />
              </figure>
              <figure className="editorial-frame editorial-frame--overlap">
                <img
                  src={ProductCedar}
                  alt="Cedarwood and marula oil bottle with brushed brass cap"
                  width={896}
                  height={1200}
                  loading="lazy"
                />
              </figure>
            </div>
          </div>
        </section>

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
