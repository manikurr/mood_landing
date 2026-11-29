import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../commons/_header';
import Footer from '../commons/_footer';
import { useRitual } from '../context/RitualContext';
import { STUDIO_PACKAGES, StudioPackage } from '../data/studioCatalog';
import HeroSuites from '../../assets/img/nairobi/hero-suites.webp';

const UrbanLux: React.FC = () => {
  const navigate = useNavigate();
  const { setServiceIds } = useRitual();

  const handleSelectPackage = (pkg: StudioPackage) => {
    setServiceIds(pkg.serviceIds);
    navigate('/booking');
  };

  return (
    <div>
      <Header />
      <main id="main-content">
        <section className="page-hero">
          <div className="hero-bg">
            <img
              src={HeroSuites}
              alt="Private sunlit travertine sanctuary suite at MOOD GTC Westlands"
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
              <p className="eyebrow">Curated Multi-Suite Rituals</p>
              <h1 className="hero-title">
                Your Urban <em>Luxury</em>
              </h1>
              <p className="hero-subtitle">
                Two uninterrupted hours above Westlands where hair couture, BIAB nail architecture,
                and dermal care unfold in seamless harmony.
              </p>
              <div className="hero-cta-row">
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => navigate('/booking')}
                >
                  Book Custom Visit
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="section-dark" aria-labelledby="urban-packages-heading">
          <div className="container">
            <div className="section-header-row">
              <div>
                <p className="eyebrow">Half-Day Restoration</p>
                <h2 id="urban-packages-heading" className="section-heading section-heading--light">
                  Signature Sanctuary <em>Packages</em>
                </h2>
              </div>
              <p className="body-dark-soft">
                Select any curated package below to load all included treatments directly into your
                booking summary.
              </p>
            </div>

            <div className="cards-grid-3">
              {STUDIO_PACKAGES.map((pkg) => (
                <article key={pkg.id} className="atelier-card">
                  <div className="card-meta-row">
                    <span>{pkg.savings}</span>
                    <span>{pkg.duration}</span>
                  </div>
                  <h3 className="card-title">{pkg.title}</h3>
                  <p className="card-price tabular">KES {pkg.price.toLocaleString()}</p>
                  <ul className="card-bullets">
                    {pkg.includes.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    className="btn-primary btn-full"
                    onClick={() => handleSelectPackage(pkg)}
                  >
                    Select Package &amp; Book
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-light" aria-labelledby="privileges-heading">
          <div className="container cards-grid-2">
            <div className="atelier-card">
              <p className="eyebrow">Private Wing Buyouts</p>
              <h2 id="privileges-heading" className="card-title">
                Bridal &amp; Dowry Suite Buyouts
              </h2>
              <p className="secondary-body">
                Reserve our private wing for bridal parties of 3 to 10 guests. Includes dedicated
                hair directors, nail artists, lash aestheticians, refreshment styling, and use of
                code <strong>BRIDAL15</strong> for 15% party privilege.
              </p>
              <div>
                <button
                  type="button"
                  className="link-action"
                  onClick={() => navigate('/contact-us')}
                >
                  Request Bridal Suite Proposal
                </button>
              </div>
            </div>

            <div className="atelier-card">
              <p className="eyebrow">Westlands Executives</p>
              <h2 className="card-title">GTC Tower Resident &amp; Executive Perks</h2>
              <p className="secondary-body">
                Working or residing within Global Trade Centre? Enjoy priority pre-office blowout
                requests, complimentary 3-hour Level B2 parking validation, and first-visit
                privilege with code <strong>FIRSTMOOD</strong>.
              </p>
              <div>
                <button
                  type="button"
                  className="link-action"
                  onClick={() => navigate('/booking')}
                >
                  Reserve Executive Slot
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default UrbanLux;
