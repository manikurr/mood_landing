import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import Header from '../commons/_header';
import Footer from '../commons/_footer';
import { useRitual } from '../context/RitualContext';
import { SERVICE_MENU_ITEMS } from '../data/studioCatalog';

import HeroSanctuary from '../../assets/img/nairobi/hero-sanctuary.webp';
import HeroApothecary from '../../assets/img/nairobi/hero-apothecary.webp';
import HeroSuites from '../../assets/img/nairobi/hero-suites.webp';
import DisciplineHair from '../../assets/img/nairobi/discipline-hair.webp';
import DisciplineNails from '../../assets/img/nairobi/discipline-nails.webp';
import DisciplineDermal from '../../assets/img/nairobi/discipline-dermal.webp';
import DisciplineBarber from '../../assets/img/nairobi/discipline-barber.webp';
import ProductBaobab from '../../assets/img/nairobi/product-baobab-elixir.webp';
import ProductRosehip from '../../assets/img/nairobi/product-rosehip-oil.webp';
import ProductTsavo from '../../assets/img/nairobi/product-tsavo-clay.webp';
import ProductCedar from '../../assets/img/nairobi/product-cedar-beard.webp';

const HERO_SLIDES = [
  {
    id: 'sanctuary',
    eyebrow: '14th Floor · GTC Westlands, Nairobi, Kenya',
    titleLead: 'Fourteen floors',
    titleEmphasis: 'of sunlit calm.',
    subtitle:
      'Kenyan hair couture, nail architecture, dermal care, executive barbering, and highland botanical formulations in one unhurried Nairobi sanctuary.',
    image: HeroSanctuary,
    alt: 'Sunlit 14th-floor luxury salon interior at GTC Westlands Nairobi with travertine and brushed brass',
    primaryLabel: 'Reserve a Session',
    primaryTo: '/booking',
    secondaryLabel: 'Explore Service Menu',
    secondaryTo: '/serve',
  },
  {
    id: 'apothecary',
    eyebrow: 'Single-Origin Botanicals · Davines, Olaplex & Keratin',
    titleLead: 'Botanicals of the',
    titleEmphasis: 'Kenyan highlands.',
    subtitle:
      'Molecular bond repair, sustainable Parma botanicals, and small-batch Kenyan oils curated for hair integrity and effortless gloss.',
    image: HeroApothecary,
    alt: 'Sunlit apothecary table with smoked-amber botanical dropper bottles and stoneware jars overlooking Nairobi',
    primaryLabel: 'View Price Menu',
    primaryTo: '/serve',
    secondaryLabel: 'Signature Packages',
    secondaryTo: '/urban',
  },
  {
    id: 'suites',
    eyebrow: 'Private Suites · Sound-Insulated Travertine & Linen',
    titleLead: 'Unhurried craft',
    titleEmphasis: 'in private light.',
    subtitle:
      'Hijab-friendly curtain-screened suites, buccal facial sculpting, and executive hot-towel grooming served with warm Kericho highland tea.',
    image: HeroSuites,
    alt: 'Private sunlit Nairobi dermal and grooming suite with travertine basin and raw linen',
    primaryLabel: 'Reserve a Session',
    primaryTo: '/booking',
    secondaryLabel: 'Meet Our Specialists',
    secondaryTo: '/about-us',
  },
] as const;

const DISCIPLINES = [
  {
    key: 'hair',
    suiteId: 'hair-styling',
    category: 'Hair Styling',
    name: 'Hair Couture',
    brief: 'Precision cuts, thermal silk press, dimensional balayage, seamless extensions',
    note: 'Tension-free braiding, custom color protected by Olaplex bond architecture, and warm steam scalp rituals tailored to every texture.',
    meta: '60 – 180 min · Private & Daylight Chairs',
    image: DisciplineHair,
    alt: 'Editorial hair couture against sunlit fluted travertine',
  },
  {
    key: 'nails',
    suiteId: 'nails',
    category: 'Nails',
    name: 'Nail Architecture',
    brief: 'Russian cuticle work, BIAB builder gel, botanical throne pedicures',
    note: 'Precision Russian e-file preparation, breathable builder gel overlays, and warm mineral stone hand and foot therapy.',
    meta: '45 – 90 min · Panorama Nail Bar',
    image: DisciplineNails,
    alt: 'Sheer architectural manicure on warm travertine stone',
  },
  {
    key: 'dermal',
    suiteId: 'facials',
    category: 'Facials',
    name: 'Dermal Care & Brows',
    brief: 'Enzyme radiance facials, brow lamination, featherlight cashmere lashes',
    note: 'Bespoke lymphatic sculpting paired with melanin-safe clinical actives and soothing botanical infusions inside sound-insulated suites.',
    meta: '45 – 90 min · Private Dermal Suites',
    image: DisciplineDermal,
    alt: 'Sunlit travertine dermal treatment basin and warm brass spout',
  },
  {
    key: 'barber',
    suiteId: 'barbershop',
    category: 'Barbershop',
    name: 'Executive Barbering',
    brief: 'Precision skin fades, beard architecture, eucalyptus hot-towel steam',
    note: 'Master-level scissor and clipper geometry, straight-razor detailing, and cold-pressed cedarwood conditioning.',
    meta: '30 – 80 min · Executive Grooming Wing',
    image: DisciplineBarber,
    alt: 'Bespoke cream leather and brushed-brass executive barber chair',
  },
] as const;

const APOTHECARY_ITEMS = [
  {
    id: 'baobab-elixir',
    category: 'hair',
    origin: 'Makueni & Lamu',
    name: 'Rift Valley Baobab & Moringa Elixir',
    volume: '50 ml',
    desc: 'Cold-pressed baobab seed oil and moringa for weightless braid sheen, scalp calm, and silk-press luster.',
    price: 5800,
    image: ProductBaobab,
  },
  {
    id: 'rosehip-oil',
    category: 'skin',
    origin: 'Mt. Kenya & Samburu',
    name: 'Mt. Kenya Rosehip & Frankincense Oil',
    volume: '30 ml',
    desc: 'High-altitude rosehip seed oil macerated with wild-harvested Samburu frankincense resin for overnight barrier luminosity.',
    price: 7400,
    image: ProductRosehip,
  },
  {
    id: 'tsavo-clay',
    category: 'skin',
    origin: 'Tsavo & Kericho',
    name: 'Tsavo Red Clay & Kericho Tea Mask',
    volume: '100 g',
    desc: 'Iron-rich Tsavo mineral clay milled with antioxidant Kericho highland green tea in a reusable stoneware vessel.',
    price: 4900,
    image: ProductTsavo,
  },
  {
    id: 'cedar-beard',
    category: 'grooming',
    origin: 'Aberdare Highlands',
    name: 'Aberdare Cedarwood & Marula Oil',
    volume: '50 ml',
    desc: 'Cold-pressed marula, highland cedarwood, and crisp eucalyptus notes crafted for razor-calm skin and soft beards.',
    price: 4500,
    image: ProductCedar,
  },
] as const;

const RITUAL_TAB_MAP = [
  { key: 'hair', label: 'Hair', categories: ['Hair Styling', 'Hair Cut', 'Hair Treatment'] },
  { key: 'nails', label: 'Nails', categories: ['Nails'] },
  { key: 'dermal', label: 'Dermal', categories: ['Facials'] },
  { key: 'barber', label: 'Barber', categories: ['Barbershop'] },
] as const;

const Services: React.FC = () => {
  const navigate = useNavigate();
  const { selectedSuites, selectedServiceIds, toggleSuite, toggleServiceId } = useRitual();

  const [slideIdx, setSlideIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [activeDisciplineKey, setActiveDisciplineKey] = useState<string>('hair');
  const [apothecaryFilter, setApothecaryFilter] = useState<string>('all');
  const [ritualTabKey, setRitualTabKey] = useState<string>('hair');
  const [consultSubmitted, setConsultSubmitted] = useState(false);

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const activeSlide = HERO_SLIDES[slideIdx];
  const activeDiscipline =
    DISCIPLINES.find((d) => d.key === activeDisciplineKey) || DISCIPLINES[0];
  const isDisciplineAdded = selectedSuites.includes(activeDiscipline.suiteId);

  const visibleProducts = APOTHECARY_ITEMS.filter(
    (p) => apothecaryFilter === 'all' || p.category === apothecaryFilter
  );

  const activeRitualGroup =
    RITUAL_TAB_MAP.find((t) => t.key === ritualTabKey) || RITUAL_TAB_MAP[0];
  const ritualItems = SERVICE_MENU_ITEMS.filter((item) =>
    (activeRitualGroup.categories as readonly string[]).includes(item.category)
  ).slice(0, 4);

  const handleConsultSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setConsultSubmitted(true);
    event.currentTarget.reset();
  };

  return (
    <div className="nairobi-home">
      <Header />

      <main id="main-content">
        {/* ACT 1: DIMENSIONAL SUNLIT HERO CAROUSEL */}
        <section className="hero" aria-label="MOOD 14th Floor Sanctuary Highlights">
          <div className="hero-bg">
            <img
              src={activeSlide.image}
              alt={activeSlide.alt}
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
              <p className="eyebrow">{activeSlide.eyebrow}</p>
              <h1 className="hero-title">
                {activeSlide.titleLead}
                <br />
                <em>{activeSlide.titleEmphasis}</em>
              </h1>
              <p className="hero-subtitle">{activeSlide.subtitle}</p>
              <div className="hero-cta-row">
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => navigate(activeSlide.primaryTo)}
                >
                  {activeSlide.primaryLabel}
                </button>
                <button
                  type="button"
                  className="link-action"
                  onClick={() => navigate(activeSlide.secondaryTo)}
                >
                  {activeSlide.secondaryLabel}
                </button>
              </div>
            </div>

            <div className="hero-controls-plinth">
              <nav className="hero-markers" aria-label="Choose hero slide">
                {HERO_SLIDES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    className="hero-marker"
                    aria-label={`Slide ${idx + 1}: ${s.titleLead}`}
                    aria-current={idx === slideIdx ? 'true' : 'false'}
                    onClick={() => setSlideIdx(idx)}
                  />
                ))}
              </nav>
              <div className="hero-meta-divider" aria-hidden="true" />
              <div className="hero-nav-buttons">
                <button
                  type="button"
                  className="hero-ctrl-btn"
                  aria-label="Previous slide"
                  onClick={() =>
                    setSlideIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
                  }
                >
                  &lsaquo;
                </button>
                <button
                  type="button"
                  className="hero-ctrl-btn"
                  aria-label="Next slide"
                  onClick={() => setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length)}
                >
                  &rsaquo;
                </button>
                <button
                  type="button"
                  className="hero-ctrl-btn"
                  aria-label={isPaused ? 'Play slideshow' : 'Pause slideshow'}
                  onClick={() => setIsPaused((p) => !p)}
                >
                  {isPaused ? '▶' : '❚❚'}
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ACT 2: SUNLIT TRAVERTINE PHILOSOPHY SPREAD */}
        <section className="section-light" aria-labelledby="philosophy-heading">
          <div className="container philosophy-grid">
            <div>
              <p className="eyebrow">14th Floor Sanctuary &middot; Westlands</p>
              <h2 id="philosophy-heading" className="section-heading">
                Crafted in Nairobi. Rooted in Kenyan <em>light, stone, and flora.</em>
              </h2>
              <p className="lead-body">
                MOOD was conceived as an architectural counterpoint to the pace of Westlands.
                Fourteen floors up, highland daylight sweeps across fluted travertine, acoustic
                stillness softens the city below, and every visit begins with a warm Kericho
                highland tea infusion.
              </p>
              <p className="secondary-body">
                From precision cuts and silk blowouts to Olaplex bond architecture, BIAB nail craft,
                and private curtain-screened suites, every chair is paced around care rather than
                volume.
              </p>

              <dl className="sanctuary-notes">
                <div>
                  <dt>Formulation Provenance</dt>
                  <dd>Davines Parma botanicals, Olaplex bond builders, Amazon Keratin</dd>
                </div>
                <div>
                  <dt>Sanctuary Atmosphere</dt>
                  <dd>Equatorial daylight, 3-hour GTC Level B2 parking, private suites</dd>
                </div>
              </dl>

              <button type="button" className="link-action" onClick={() => navigate('/about-us')}>
                Meet Our Master Specialists
              </button>
            </div>

            <div className="philosophy-media">
              <figure className="editorial-frame editorial-frame--primary">
                <img
                  src={DisciplineDermal}
                  alt="Warm travertine basin with sunlit water and brushed brass spout inside MOOD"
                  width={896}
                  height={1200}
                  loading="lazy"
                />
              </figure>
              <figure className="editorial-frame editorial-frame--overlap">
                <img
                  src={DisciplineNails}
                  alt="Manicured hands resting on warm travertine beside botanical oil"
                  width={896}
                  height={1200}
                  loading="lazy"
                />
              </figure>
            </div>
          </div>
        </section>

        {/* ACT 3: FOUR DISCIPLINES INTERACTIVE ATELIER INDEX */}
        <section className="section-dark" aria-labelledby="disciplines-heading">
          <div className="container">
            <div className="disciplines-header">
              <h2 id="disciplines-heading" className="section-heading section-heading--light">
                Four disciplines.
                <br />
                <em>One roof.</em>
              </h2>
              <p className="body-dark-soft">
                Select a discipline to explore the craft, atmosphere, and add it directly to your
                booking ritual tray.
              </p>
            </div>

            <div className="disciplines-layout">
              <div className="disciplines-list" role="tablist" aria-label="Sanctuary Disciplines">
                {DISCIPLINES.map((disc) => {
                  const isActive = disc.key === activeDiscipline.key;
                  return (
                    <button
                      key={disc.key}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`discipline-row${isActive ? ' is-active' : ''}`}
                      onClick={() => setActiveDisciplineKey(disc.key)}
                    >
                      <span className="discipline-name">{disc.name}</span>
                      <span className="discipline-brief">{disc.brief}</span>
                    </button>
                  );
                })}
              </div>

              <div className="disciplines-stage">
                <div className="discipline-visual-stack">
                  <img
                    src={activeDiscipline.image}
                    alt={activeDiscipline.alt}
                    width={896}
                    height={1200}
                    loading="lazy"
                  />
                </div>

                <div>
                  <p className="detail-note">{activeDiscipline.note}</p>
                  <div className="detail-footer">
                    <span className="detail-meta">{activeDiscipline.meta}</span>
                    <div className="detail-actions">
                      <button
                        type="button"
                        aria-pressed={isDisciplineAdded}
                        className={`btn-outline${isDisciplineAdded ? ' is-active' : ''}`}
                        onClick={() => toggleSuite(activeDiscipline.suiteId)}
                      >
                        {isDisciplineAdded ? 'In Your Ritual' : '+ Add to Ritual'}
                      </button>
                      <button
                        type="button"
                        className="link-action"
                        onClick={() =>
                          navigate('/serve', { state: { from: activeDiscipline.category } })
                        }
                      >
                        View Menu
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ACT 4: KENYAN APOTHECARY SHOWCASE (SUNLIT TRAVERTINE) */}
        <section className="section-light" aria-labelledby="apothecary-heading">
          <div className="container">
            <div className="section-header-row">
              <div>
                <p className="eyebrow">Small-Batch Studio Formulations</p>
                <h2 id="apothecary-heading" className="section-heading">
                  The MOOD <em>Apothecary</em>
                </h2>
                <p className="secondary-body">
                  Single-origin Kenyan botanicals and professional salon rituals curated for
                  in-studio pickup on the 14th floor.
                </p>
              </div>

              <div className="tab-strip" role="tablist" aria-label="Filter apothecary formulations">
                {[
                  { id: 'all', label: 'All' },
                  { id: 'hair', label: 'Hair & Scalp' },
                  { id: 'skin', label: 'Skin & Clay' },
                  { id: 'grooming', label: 'Grooming' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={apothecaryFilter === tab.id}
                    className={`tab-btn${apothecaryFilter === tab.id ? ' is-active' : ''}`}
                    onClick={() => setApothecaryFilter(tab.id)}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="product-grid">
              {visibleProducts.map((product) => (
                <article key={product.id} className="product-card">
                  <div className="product-media">
                    <img
                      src={product.image}
                      alt={product.name}
                      width={896}
                      height={1200}
                      loading="lazy"
                    />
                    <span className="product-origin">{product.origin}</span>
                  </div>
                  <div className="product-body">
                    <div className="product-head">
                      <h3>{product.name}</h3>
                      <span className="product-volume tabular">{product.volume}</span>
                    </div>
                    <p className="product-desc">{product.desc}</p>
                    <div className="product-footer">
                      <span className="product-price tabular">
                        KES {product.price.toLocaleString()}
                      </span>
                      <button
                        type="button"
                        className="btn-dark"
                        onClick={() => navigate('/booking')}
                      >
                        Reserve in Studio
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="apothecary-assurance">
              <span>M-Pesa Express &amp; Card</span>
              <span>Davines &middot; Olaplex &middot; Amazon Keratin</span>
              <span>Complimentary 14F GTC Pickup</span>
            </div>
          </div>
        </section>

        {/* ACT 5: SIGNATURE RITUALS MENU (OBSIDIAN EDITORIAL) */}
        <section className="section-dark" aria-labelledby="rituals-heading">
          <div className="container">
            <div className="section-header-row">
              <div>
                <h2 id="rituals-heading" className="section-heading section-heading--light">
                  Signature <em>Rituals</em>
                </h2>
                <p className="body-dark-soft">
                  Transparent timing and KES pricing. Every appointment includes a Kericho highland
                  tea welcome and private consultation.
                </p>
              </div>

              <div className="tab-strip" role="tablist" aria-label="Ritual Categories">
                {RITUAL_TAB_MAP.map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={ritualTabKey === tab.key}
                    className={`tab-btn${ritualTabKey === tab.key ? ' is-active' : ''}`}
                    onClick={() => setRitualTabKey(tab.key)}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <ul className="ritual-list">
              {ritualItems.map((item) => {
                const isSelected = selectedServiceIds.includes(item.id);
                return (
                  <li
                    key={item.id}
                    className={`ritual-item${isSelected ? ' is-selected' : ''}`}
                  >
                    <div className="ritual-info">
                      <h3>{item.name}</h3>
                      <p>{item.description}</p>
                    </div>
                    <div className="ritual-meta tabular">
                      <span className="ritual-time">{item.durationMins} min</span>
                      <span className="ritual-price">KES {item.price.toLocaleString()}</span>
                      <button
                        type="button"
                        className={`btn-outline${isSelected ? ' is-active' : ''}`}
                        onClick={() => {
                          if (!isSelected) toggleServiceId(item.id);
                          navigate('/booking');
                        }}
                      >
                        {isSelected ? 'Selected' : 'Select'}
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* ACT 6: PRIVATE CONSULTATION & STUDIO FACTS (SUNLIT TRAVERTINE) */}
        <section className="section-light" aria-labelledby="consult-heading">
          <div className="container cards-grid-2">
            <div>
              <div className="facts-row tabular">
                <div className="fact-item">
                  <strong>14F</strong>
                  <span>GTC Westlands</span>
                </div>
                <div className="fact-item">
                  <strong>KES 850</strong>
                  <span>Starting Touch-Up</span>
                </div>
                <div className="fact-item">
                  <strong>7 Days</strong>
                  <span>Open Weekly</span>
                </div>
              </div>

              <p className="eyebrow">Private Pre-Visit Brief</p>
              <h2 id="consult-heading" className="section-heading">
                In need of a <em>consultation?</em>
              </h2>
              <p className="secondary-body">
                Speak with Hair Stylist Flani Poetic and our senior team to plan custom color,
                seamless extensions, bridal suites, or dermal therapy before arriving on the 14th
                floor.
              </p>
            </div>

            <div className="dark-form-panel">
              <form onSubmit={handleConsultSubmit} className="luxury-form">
                <div className="field">
                  <label htmlFor="consult-name">Full Name</label>
                  <input
                    id="consult-name"
                    name="name"
                    type="text"
                    required
                    placeholder="e.g. Amara Ochieng"
                  />
                </div>
                <div className="field">
                  <label htmlFor="consult-email">Email Address</label>
                  <input
                    id="consult-email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                  />
                </div>
                <div className="field">
                  <label htmlFor="consult-topic">Consultation Focus</label>
                  <select
                    id="consult-topic"
                    name="topic"
                    defaultValue="Hair Color & Balayage"
                  >
                    <option value="Hair Color & Balayage">
                      Hair Color, Balayage &amp; Bond Assessment
                    </option>
                    <option value="Extensions & Silk Press">
                      Extensions, Braids &amp; Silk Press
                    </option>
                    <option value="Bridal & Group Suite">Bridal &amp; Dowry Private Suite</option>
                    <option value="Nails & Dermal Care">BIAB Nails, Brows &amp; Dermal Care</option>
                    <option value="Executive Barbering">Executive Barbering &amp; Scalp Care</option>
                  </select>
                </div>
                <button type="submit" className="btn-primary btn-full">
                  Send Consultation Request
                </button>
                {consultSubmitted && (
                  <p className="form-status" role="status">
                    Thank you. Our Westlands concierge team will reach out shortly to coordinate
                    your consultation.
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

export default Services;
