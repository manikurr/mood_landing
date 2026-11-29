import { useEffect, useState } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import logo from '../../assets/img/logo.png';
import svgService from '../../svg_service';
import { RITUAL_SUITES, useRitual } from '../context/RitualContext';
import { SERVICE_CATEGORIES } from '../data/studioCatalog';

const Header = () => {
  const [showMenu, setShowMenu] = useState(false);
  const [showServices, setShowServices] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { selectedSuites, selectedServiceIds, eclipseRatio } = useRitual();

  useEffect(() => {
    setShowMenu(false);
    setShowServices(false);
  }, [location.pathname, location.state]);

  useEffect(() => {
    if (!showMenu && !showServices) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setShowMenu(false);
        setShowServices(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showMenu, showServices]);

  const toggleServices = () => {
    setShowServices((prev) => !prev);
    setShowMenu(false);
  };

  const toggleMenu = () => {
    setShowMenu((prev) => !prev);
    setShowServices(false);
  };

  const closeOverlays = () => {
    setShowMenu(false);
    setShowServices(false);
  };

  const spread = 13 - eclipseRatio * 8.5;
  const isEclipsed = eclipseRatio > 0.9;
  const selectedCount = selectedServiceIds.length;

  return (
    <header className="mood_header">
      <div className="mood_header_menu">
        <div className="mood_header_menu_wrapper">
          <div className="mood_header_menu_wrapper_logo">
            <NavLink to="/" onClick={closeOverlays}>
              <img src={logo} alt="Mood Studio Home" width="100" height="40" />
            </NavLink>
          </div>

          {/* Signature Move: The Interlocking Mood Eclipse & Live Ritual Thread */}
          <div className={`mood_eclipse_cluster${isEclipsed ? ' is-eclipsed' : ''}`}>
            <button
              type="button"
              onClick={() => navigate('/booking')}
              className="mood_eclipse_btn"
              aria-label={
                selectedCount > 0
                  ? `Book Appointment with ${selectedCount} selected ritual suites`
                  : 'Book Appointment'
              }
            >
              <svg
                className="mood_eclipse_svg"
                viewBox="0 0 72 32"
                aria-hidden="true"
                focusable="false"
              >
                <circle
                  cx={(36 - spread).toFixed(2)}
                  cy="16"
                  r="10.5"
                  className="mood_eclipse_ring mood_eclipse_ring--left"
                />
                <circle
                  cx={(36 + spread).toFixed(2)}
                  cy="16"
                  r="10.5"
                  className="mood_eclipse_ring mood_eclipse_ring--right"
                />
                {RITUAL_SUITES.map((suite, idx) => {
                  const active = selectedSuites.includes(suite.id);
                  const dotX = 21 + idx * 10;
                  return (
                    <circle
                      key={suite.id}
                      cx={dotX}
                      cy="29"
                      r={active ? '2.1' : '1.1'}
                      className={`mood_eclipse_pip${active ? ' is-lit' : ''}`}
                    />
                  );
                })}
              </svg>
              {selectedCount > 0 && (
                <span className="mood_eclipse_badge">Ritual &middot; {selectedCount}</span>
              )}
            </button>
          </div>

          <div className="mood_header_actions">
            <div className="mood_header_menu_wrapper_service">
              <button
                type="button"
                onClick={toggleServices}
                aria-expanded={showServices}
                aria-controls="mood-services-nav"
                className={`mood_header_menu_wrapper_menu_btn header_services${
                  showServices ? ' close zindex_4' : ''
                }`}
              >
                <span className="mood_header_menu_wrapper_menu_span zindex_4">Services</span>
                {showServices ? svgService.minus : svgService.add}
              </button>
            </div>

            <div className="mood_header_menu_wrapper_menu">
              <button
                type="button"
                onClick={toggleMenu}
                aria-expanded={showMenu}
                aria-controls="mood-primary-nav"
                aria-label={showMenu ? 'Close menu' : 'Open menu'}
                className={`mood_header_menu_wrapper_menu_btn header_menu_trigger${
                  showMenu ? ' close zindex_4' : ''
                }`}
              >
                <span className="mood_header_menu_wrapper_menu_span">Menu</span>
                {showMenu ? <span aria-hidden="true">&times;</span> : svgService.Menu}
              </button>
            </div>
          </div>
        </div>
      </div>

      <FullMenu showMenu={showMenu} onClose={closeOverlays} />
      <ServicesMenu
        showServices={showServices}
        onClose={closeOverlays}
        activeCategory={location.state?.from}
      />
    </header>
  );
};

const FullMenu = ({ showMenu, onClose }) => {
  if (!showMenu) return null;

  return (
    <div className="mood_header_links" id="mood-primary-nav">
      <nav className="mood_header_links_nav" aria-label="Primary">
        <ul className="mood_header_links_nav_ul">
          <li className="mood_header_links_nav_ul_li">
            <NavLink to="/" end onClick={onClose}>
              Home
            </NavLink>
          </li>
          <li className="mood_header_links_nav_ul_li">
            <NavLink to="/serve" onClick={onClose}>
              Service Menu
            </NavLink>
          </li>
          <li className="mood_header_links_nav_ul_li">
            <NavLink to="/urban" onClick={onClose}>
              Packages
            </NavLink>
          </li>
          <li className="mood_header_links_nav_ul_li">
            <NavLink to="/about-us" onClick={onClose}>
              About &amp; Team
            </NavLink>
          </li>
          <li className="mood_header_links_nav_ul_li">
            <NavLink to="/contact-us" onClick={onClose}>
              Visit &amp; Contact
            </NavLink>
          </li>
          <li className="mood_header_links_nav_ul_li">
            <NavLink to="/booking" onClick={onClose}>
              Book Now
            </NavLink>
          </li>
        </ul>
      </nav>
    </div>
  );
};

const ServicesMenu = ({ showServices, onClose, activeCategory }) => {
  if (!showServices) return null;

  return (
    <div className="mood_header_links" id="mood-services-nav">
      <nav className="mood_header_links_nav" aria-label="Services">
        <ul className="mood_header_links_nav_ul services_drawer_list">
          {SERVICE_CATEGORIES.map((category) => (
            <li key={category} className="mood_header_links_nav_ul_li">
              <NavLink
                to="/serve"
                state={{ from: category }}
                onClick={onClose}
                className={({ isActive }) =>
                  isActive && (!activeCategory || activeCategory === category) ? 'active' : ''
                }
              >
                {category}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
};

export default Header;
