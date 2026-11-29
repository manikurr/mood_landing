import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import logo from '../../assets/img/logo.png';
import svgService from '../../svg_service';

const SERVICE_LINKS = [
  { label: 'Hair Styling', category: 'Hair Styling' },
  { label: 'Barbershop', category: 'Barbershop' },
  { label: 'Facials', category: 'Facials' },
  { label: 'Nails', category: 'Nails' },
];

const Header = () => {
  const [showMenu, setShowMenu] = useState(false);
  const [showServices, setShowServices] = useState(false);
  const location = useLocation();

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

  return (
    <header className="mood_header">
      <div className="mood_header_menu">
        <div className="mood_header_menu_wrapper">
          <div className="mood_header_menu_wrapper_logo">
            <NavLink to="/" onClick={closeOverlays}>
              <img src={logo} alt="Mood Studio Home" width="100" height="40" />
            </NavLink>
          </div>

          <div className="mood_header_menu_wrapper_service">
            <button
              type="button"
              onClick={toggleServices}
              aria-expanded={showServices}
              aria-controls="mood-services-nav"
              className={`mood_header_menu_wrapper_menu_btn header_services${showServices ? ' close zindex_4' : ''}`}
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
              className={`mood_header_menu_wrapper_menu_btn header_menu_trigger${showMenu ? ' close zindex_4' : ''}`}
            >
              <span className="mood_header_menu_wrapper_menu_span">Menu</span>
              {showMenu ? <span aria-hidden="true">&times;</span> : svgService.Menu}
            </button>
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
              Services
            </NavLink>
          </li>
          <li className="mood_header_links_nav_ul_li">
            <NavLink to="/about-us" onClick={onClose}>
              About us
            </NavLink>
          </li>
          <li className="mood_header_links_nav_ul_li">
            <NavLink to="/contact-us" onClick={onClose}>
              Contact us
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
        <ul className="mood_header_links_nav_ul">
          {SERVICE_LINKS.map(({ label, category }) => (
            <li key={category} className="mood_header_links_nav_ul_li">
              <NavLink
                to="/serve"
                state={{ from: category }}
                onClick={onClose}
                className={({ isActive }) =>
                  isActive && (!activeCategory || activeCategory === category) ? 'active' : ''
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
};

export default Header;
