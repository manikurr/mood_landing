import React, { useEffect, useId, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

import Header from '../commons/_header';
import Footer from '../commons/_footer';
import { useRitual } from '../context/RitualContext';
import {
  SERVICE_CATEGORIES,
  SERVICE_MENU_ITEMS,
  STUDIO_PACKAGES,
  StudioPackage,
} from '../data/studioCatalog';
import HeroApothecary from '../../assets/img/nairobi/hero-apothecary.webp';

interface LocationState {
  from?: string;
}

const normalizeCategory = (rawCategory?: string): string => {
  if (!rawCategory) return 'Hair Styling';
  const normalized = rawCategory.replace(/_/g, ' ').toLowerCase();
  const match = SERVICE_CATEGORIES.find((cat) => cat.toLowerCase() === normalized);
  return match || 'Hair Styling';
};

const ServicesDesc: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const searchId = useId();
  const locState = (location.state as LocationState | null) || null;

  const { selectedServiceIds, selectedServices, toggleServiceId, setServiceIds, clearSuites } =
    useRitual();
  const [selectedCategory, setSelectedCategory] = useState<string>(() =>
    normalizeCategory(locState?.from)
  );
  const [searchQuery, setSearchQuery] = useState<string>('');

  useEffect(() => {
    if (locState?.from) {
      setSelectedCategory(normalizeCategory(locState.from));
    }
  }, [locState?.from]);

  const trimmedQuery = searchQuery.trim().toLowerCase();
  const activeItems = trimmedQuery
    ? SERVICE_MENU_ITEMS.filter(
        (item) =>
          item.name.toLowerCase().includes(trimmedQuery) ||
          item.description.toLowerCase().includes(trimmedQuery) ||
          item.category.toLowerCase().includes(trimmedQuery)
      )
    : SERVICE_MENU_ITEMS.filter((item) => item.category === selectedCategory);

  const totalSelectedPrice = selectedServices.reduce((sum, item) => sum + item.price, 0);
  const totalSelectedMins = selectedServices.reduce((sum, item) => sum + item.durationMins, 0);

  const handleBookPackage = (pkg: StudioPackage) => {
    setServiceIds(pkg.serviceIds);
    navigate('/booking');
  };

  return (
    <div>
      <Header />
      <main id="main-content">
        {/* Subpage Hero */}
        <section className="page-hero">
          <div className="hero-bg">
            <img
              src={HeroApothecary}
              alt="MOOD Studio apothecary and treatment lounge overlooking Westlands"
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
              <p className="eyebrow">14th Floor GTC Westlands &middot; From KES 850</p>
              <h1 className="hero-title">
                Service &amp; <em>Price Menu</em>
              </h1>
              <p className="hero-subtitle">
                Transparent timing and KES pricing across hair couture, bond repair, BIAB nails,
                dermal rituals, and executive barbering.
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

        {/* Sunlit Travertine Category Filter & Search */}
        <section className="section-light" aria-labelledby="prices-heading">
          <div className="container">
            <p className="eyebrow">Tailor Your Visit</p>
            <h2 id="prices-heading" className="section-heading">
              Our <em>Prices</em>
            </h2>
            <p className="secondary-body">
              Select one or more treatments below to assemble your custom session, then continue
              directly into specialist and time selection.
            </p>

            <div className="menu-search-bar">
              <label htmlFor={searchId} className="visually-hidden">
                Search treatments across all categories
              </label>
              <input
                id={searchId}
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search treatments (e.g. Olaplex, BIAB, Silk Press, Fade)..."
              />
            </div>

            <div className="tab-strip" style={{ marginTop: '1.75rem' }} role="tablist" aria-label="Service categories">
              {SERVICE_CATEGORIES.map((category) => {
                const isSelected = !trimmedQuery && selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    className={`tab-btn${isSelected ? ' is-active' : ''}`}
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory(category);
                    }}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Obsidian Hairline Treatment List */}
        <section className="section-dark" aria-label={`${selectedCategory} price list`}>
          <div className="container">
            {activeItems.length === 0 ? (
              <div style={{ paddingBlock: '2rem' }}>
                <p className="body-dark-soft" style={{ marginBottom: '1.25rem' }}>
                  No treatments found matching &ldquo;{searchQuery}&rdquo;.
                </p>
                <button
                  type="button"
                  className="btn-outline"
                  onClick={() => setSearchQuery('')}
                >
                  Reset Search
                </button>
              </div>
            ) : (
              <ul className="ritual-list">
                {activeItems.map((item) => {
                  const isPicked = selectedServiceIds.includes(item.id);
                  return (
                    <li
                      key={item.id}
                      className={`ritual-item${isPicked ? ' is-selected' : ''}`}
                    >
                      <div className="ritual-info">
                        <h3>{item.name}</h3>
                        <p>{item.description}</p>
                      </div>
                      <div className="ritual-meta tabular">
                        <span className="ritual-time">{item.durationMins} mins</span>
                        <span className="ritual-price">KES {item.price.toLocaleString()}</span>
                        <button
                          type="button"
                          aria-pressed={isPicked}
                          className={`btn-outline${isPicked ? ' is-active' : ''}`}
                          onClick={() => toggleServiceId(item.id)}
                        >
                          {isPicked ? 'Selected' : '+ Select Treatment'}
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}

            {selectedServices.length > 0 && (
              <aside className="ritual-sticky-tray tabular" aria-label="Selected treatments summary">
                <div className="ritual-tray-info">
                  <strong>
                    {selectedServices.length}{' '}
                    {selectedServices.length === 1 ? 'Treatment' : 'Treatments'} Selected
                  </strong>
                  <span>
                    Approx. {totalSelectedMins} mins &middot; KES{' '}
                    {totalSelectedPrice.toLocaleString()}
                  </span>
                </div>
                <div className="ritual-tray-actions">
                  <button type="button" className="btn-outline" onClick={clearSuites}>
                    Clear
                  </button>
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => navigate('/booking')}
                  >
                    Continue to Booking
                  </button>
                </div>
              </aside>
            )}
          </div>
        </section>

        {/* Sunlit Travertine Signature Packages */}
        <section className="section-light" aria-labelledby="packages-heading">
          <div className="container">
            <div className="section-header-row">
              <div>
                <p className="eyebrow">Curated Multi-Suite Rituals</p>
                <h2 id="packages-heading" className="section-heading">
                  Signature <em>Packages</em>
                </h2>
              </div>
              <p className="secondary-body">
                Bundled half-day restoration and bridal suite preparations with complimentary
                Kenyan coffee and 3-hour GTC parking.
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
                    className="btn-dark"
                    onClick={() => handleBookPackage(pkg)}
                  >
                    Book This Package
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default ServicesDesc;
