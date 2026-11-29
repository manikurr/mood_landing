import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../commons/_header';
import Footer from '../commons/_footer';
import HeroSanctuary from '../../assets/img/nairobi/hero-sanctuary.webp';

const Landing: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div>
      <Header />
      <main id="main-content">
        <section className="page-hero page-hero--full">
          <div className="hero-bg">
            <img
              src={HeroSanctuary}
              alt="Sunlit 14th-floor luxury salon interior at GTC Westlands"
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
              <p className="eyebrow">14th Floor &middot; GTC Westlands, Nairobi</p>
              <h1 className="hero-title">
                Relax in <em>Luxury</em>
              </h1>
              <p className="hero-subtitle" style={{ marginInline: 'auto' }}>
                Architectural hair couture, nail architecture, dermal care, and executive barbering
                above Westlands.
              </p>
              <div className="hero-cta-row">
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => navigate('/booking')}
                >
                  Reserve a Session
                </button>
                <button
                  type="button"
                  className="link-action"
                  onClick={() => navigate('/serve')}
                >
                  Explore Service Menu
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

export default Landing;
