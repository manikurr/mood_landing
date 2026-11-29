import { useNavigate } from 'react-router-dom';
import Header from '../commons/_header';
import Footer from '../commons/_footer';
import { useRitual } from '../context/RitualContext';
import { STUDIO_PACKAGES } from '../data/studioCatalog';
import urbanBackdrop from '../../assets/img/asset-2.png';

const UrbanLux = () => {
  const navigate = useNavigate();
  const { setServiceIds } = useRitual();

  const handleSelectPackage = (pkg) => {
    setServiceIds(pkg.serviceIds);
    navigate('/booking');
  };

  return (
    <div id="landing_lux" className="landing_lux mood_subpage">
      <Header />
      <main id="main-content">
        <section className="landing_lux_wrapper" data-sc-spotlight>
          <div className="landing_lux_wrapper_img">
            <img
              src={urbanBackdrop}
              alt=""
              width="1920"
              height="1080"
              {...{ fetchpriority: 'high' }}
            />
          </div>
          <div className="sc-scrim sc-scrim--lead" aria-hidden="true" />
          <div className="landing_lux_wrapper_container" data-sc-in data-sc-stagger="70">
            <p className="sc-label mood_kicker">Curated Multi-Suite Rituals</p>
            <h1 className="landing_lux_wrapper_container_heading">Your Urban Luxury</h1>
            <p className="landing_lux_wrapper_container_p">
              In a city of constant motion, traffic, and back-to-back meetings, Mood Studio gives
              you two uninterrupted hours above Westlands where hair, nails, and skin are cared for
              in seamless harmony.
            </p>
            <button
              type="button"
              data-sc-magnet="0.24"
              className="landing_lux_wrapper_container_btn"
              onClick={() => navigate('/booking')}
            >
              Book Custom Visit
            </button>
          </div>
        </section>

        {/* Signature Packages */}
        <section
          className="sc-section mood_subpage_section"
          aria-labelledby="urban-packages-heading"
        >
          <div className="sc-wrap">
            <div className="sc-stack" data-sc-in data-sc-stagger="60">
              <h2 id="urban-packages-heading" className="sc-display sc-display--lg">
                Signature Sanctuary Packages
              </h2>
              <p className="sc-body">
                Select any curated package below to load all included treatments straight into your
                booking summary with bundled privileges.
              </p>
            </div>

            <div className="mood_dark_packages_grid" data-sc-in data-sc-stagger="70">
              {STUDIO_PACKAGES.map((pkg) => (
                <article key={pkg.id} className="mood_dark_pkg_card" data-sc-tilt="5">
                  <div className="mood_dark_pkg_meta">
                    <span className="mood_dark_pkg_savings">{pkg.savings}</span>
                    <span>{pkg.duration}</span>
                  </div>
                  <h3 className="mood_dark_pkg_title">{pkg.title}</h3>
                  <p className="mood_dark_pkg_price sc-nums">KES {pkg.price.toLocaleString()}</p>
                  <ul className="mood_dark_pkg_list">
                    {pkg.includes.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    className="mood_btn_solid"
                    onClick={() => handleSelectPackage(pkg)}
                  >
                    Select Package &amp; Book
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* GTC Resident & Bridal Privileges */}
        <section
          className="sc-section mood_subpage_section mood_subpage_alt"
          aria-labelledby="privileges-heading"
        >
          <div className="sc-wrap mood_privileges_grid" data-sc-in data-sc-stagger="65">
            <div className="mood_privilege_block">
              <h2 id="privileges-heading" className="sc-display sc-display--md">
                Bridal &amp; Dowry Suite Buyouts
              </h2>
              <p className="sc-body">
                Reserve our private wing for bridal parties of 3 to 10 guests. Includes dedicated
                hair directors, nail artists, lash aestheticians, refreshment styling, and use of
                code <strong>BRIDAL15</strong> for 15% party privilege.
              </p>
              <button
                type="button"
                className="mood_link_cta"
                onClick={() => navigate('/contact-us')}
              >
                Request Bridal Suite Proposal
              </button>
            </div>

            <div className="mood_privilege_block">
              <h2 className="sc-display sc-display--md">GTC Tower Resident &amp; Executive Perks</h2>
              <p className="sc-body">
                Working or residing within Global Trade Centre? Enjoy priority 7:45 AM pre-office
                blowout requests, complimentary 3-hour Level B2 parking validation, and first-visit
                privilege with code <strong>FIRSTMOOD</strong>.
              </p>
              <button
                type="button"
                className="mood_link_cta"
                onClick={() => navigate('/booking')}
              >
                Reserve Executive Slot
              </button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default UrbanLux;
