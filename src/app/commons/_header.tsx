import React, { useEffect, useState } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useRitual } from '../context/RitualContext';
import { STUDIO_INFO } from '../data/studioCatalog';

const Header: React.FC = () => {
  const [showMenu, setShowMenu] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { selectedServiceIds } = useRitual();

  useEffect(() => {
    setShowMenu(false);
  }, [location.pathname, location.state]);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 36 || location.pathname === '/booking');
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [location.pathname]);

  useEffect(() => {
    if (!showMenu) return undefined;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setShowMenu(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showMenu]);

  const selectedCount = selectedServiceIds.length;

  return (
    <>
      <header className={`site-header${isScrolled ? ' is-scrolled' : ''}`}>
        <NavLink to="/" className="brand-mark" aria-label="MOOD Kenya Home">
          <span className="brand-word">M</span>
          <span className="brand-monogram" aria-hidden="true">
            <svg width="26" height="14" viewBox="0 0 26 14" fill="none">
              <circle cx="8" cy="7" r="5.6" stroke="currentColor" strokeWidth="1.15" />
              <circle cx="18" cy="7" r="5.6" stroke="currentColor" strokeWidth="1.15" />
            </svg>
          </span>
          <span className="brand-word">D</span>
        </NavLink>

        <nav className="site-nav" aria-label="Primary">
          <NavLink to="/" end>
            Sanctuary
          </NavLink>
          <NavLink to="/serve">Services</NavLink>
          <NavLink to="/urban">Packages</NavLink>
          <NavLink to="/about-us">About &amp; Team</NavLink>
          <NavLink to="/contact-us">Visit</NavLink>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="btn-bag"
            onClick={() => navigate('/booking')}
            aria-label={
              selectedCount > 0
                ? `Book Appointment with ${selectedCount} selected ritual suites`
                : 'Book Appointment'
            }
          >
            <span>{selectedCount > 0 ? `Ritual · ${selectedCount}` : 'Ritual'}</span>
            <span className="bag-count">{selectedCount}</span>
          </button>

          <button
            type="button"
            className="btn-header-reserve"
            onClick={() => navigate('/booking')}
          >
            Reserve a Session
          </button>

          <button
            type="button"
            className="btn-menu"
            aria-expanded={showMenu}
            aria-controls="mood-primary-nav"
            aria-label={showMenu ? 'Close menu' : 'Open navigation menu'}
            onClick={() => setShowMenu((prev) => !prev)}
          >
            <span className="btn-menu-label">Menu</span>
            <span className="btn-menu-lines" aria-hidden="true">
              <span />
              <span />
            </span>
          </button>
        </div>
      </header>

      {showMenu && (
        <div
          id="mood-primary-nav"
          className="menu-drawer-backdrop"
          role="dialog"
          aria-label="Navigation menu"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowMenu(false);
          }}
        >
          <div className="menu-drawer-panel">
            <div className="menu-dialog-top">
              <span className="menu-dialog-label">MOOD &middot; 14F GTC Westlands</span>
              <button
                type="button"
                className="dialog-close"
                aria-label="Close navigation menu"
                onClick={() => setShowMenu(false)}
              >
                &times;
              </button>
            </div>

            <nav className="menu-dialog-nav" aria-label="Mobile navigation">
              <NavLink to="/" end onClick={() => setShowMenu(false)}>
                Sanctuary
              </NavLink>
              <NavLink to="/serve" onClick={() => setShowMenu(false)}>
                Service &amp; Price Menu
              </NavLink>
              <NavLink to="/urban" onClick={() => setShowMenu(false)}>
                Signature Packages
              </NavLink>
              <NavLink to="/about-us" onClick={() => setShowMenu(false)}>
                About &amp; Specialists
              </NavLink>
              <NavLink to="/contact-us" onClick={() => setShowMenu(false)}>
                Visit &amp; Concierge
              </NavLink>
              <NavLink to="/booking" onClick={() => setShowMenu(false)}>
                Reserve a Session
              </NavLink>
            </nav>

            <div className="menu-dialog-footer">
              <button
                type="button"
                className="btn-primary btn-full"
                onClick={() => {
                  setShowMenu(false);
                  navigate('/booking');
                }}
              >
                Reserve a Session
              </button>
              <p className="menu-dialog-contact">
                {STUDIO_INFO.floor}, {STUDIO_INFO.neighborhood} &middot; {STUDIO_INFO.phone}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
