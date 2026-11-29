import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import Header from '../commons/_header';
import Footer from '../commons/_footer';
import { useRitual } from '../context/RitualContext';
import { SERVICE_MENU_ITEMS } from '../data/studioCatalog';

import Asset1 from '../../assets/img/webp/asset-1.webp';
import Asset2 from '../../assets/img/webp/asset-2.webp';
import Asset3 from '../../assets/img/webp/asset-3.webp';
import Asset4 from '../../assets/img/webp/asset-4.webp';
import LadiesImg from '../../assets/img/webp/ladies.webp';
import MenImg from '../../assets/img/webp/men.webp';
import MassageImg from '../../assets/img/webp/massage.webp';
import MeetImg from '../../assets/img/webp/meet.webp';
import QuoteImg from '../../assets/img/webp/quote.webp';
import Prod1 from '../../assets/img/webp/product-1.webp';
import Prod2 from '../../assets/img/webp/product-2.webp';

const HERO_SLIDES = [
  {
    id: 'mirror-gallery',
    eyebrow: '14th Floor · GTC Tower, Westlands, Nairobi',
    titleLead: 'Welcome to fourteen floors',
    titleEmphasis: 'of calm.',
    subtitle:
      'Hair couture, nail architecture, dermal care, and executive barbering in one sunlit Nairobi sanctuary.',
    image: Asset2,
    alt: 'Mood Studio mirror gallery and styling stations on the 14th floor of GTC Westlands',
    primaryLabel: 'Book Appointment',
    primaryTo: '/booking',
    secondaryLabel: 'Explore Price Menu',
    secondaryTo: '/serve',
  },
  {
    id: 'studio-lounge',
    eyebrow: 'Single-Seat Attention · Private Suites Available',
    titleLead: 'Leave the street rush',
    titleEmphasis: 'at the ground floor.',
    subtitle:
      'Award-winning stylists, complimentary 3-hour GTC Level B2 parking, and discreet curtain-screened suites tailored to your comfort.',
    image: Asset1,
    alt: 'Mood Studio interior lounge overlooking Westlands, Nairobi',
    primaryLabel: 'Book Appointment',
    primaryTo: '/booking',
    secondaryLabel: 'Signature Packages',
    secondaryTo: '/urban',
  },
  {
    id: 'nail-sanctuary',
    eyebrow: 'BIAB Nails · Hair Couture · Dermal & Barbering',
    titleLead: 'Ready for your',
    titleEmphasis: 'Transformation?',
    subtitle:
      'Transparent KES pricing starting from KES 850, backed by Certified B-Corp Davines, patented Olaplex, and Amazon Keratin.',
    image: Asset3,
    alt: 'Mood Studio manicure tables and quilted pedicure thrones',
    primaryLabel: 'View Price Menu',
    primaryTo: '/serve',
    secondaryLabel: 'Meet Our Specialists',
    secondaryTo: '/about-us',
  },
  {
    id: 'bond-care',
    eyebrow: 'Molecular Bond Architecture · Olaplex & Davines',
    titleLead: 'Beauty doesn\u2019t require sacrifice.',
    titleEmphasis: 'Beauty needs care.',
    subtitle:
      'Led by Creative Hair Director Flani Poetic and our senior roster — unhurried craft paced around long-term hair and skin health.',
    image: Asset4,
    alt: 'Mood Studio styling sanctuary on the 14th floor of GTC Westlands',
    primaryLabel: 'Meet the Team',
    primaryTo: '/about-us',
    secondaryLabel: 'Book Appointment',
    secondaryTo: '/booking',
  },
] as const;

const DISCIPLINES = [
  {
    key: 'hair',
    suiteId: 'hair-styling',
    category: 'Hair Styling',
    name: 'Hair Styling',
    priceFrom: 'From KES 2,000',
    brief: 'Precision cuts, silk press, dimensional balayage, and custom extensions',
    note: 'Honoring the unique structure, porosity, and rhythm of every client with Olaplex bond protection and Davines botanicals.',
    meta: '60 - 180 min · Daylight & Private Chairs',
    image: LadiesImg,
    alt: 'Natural textured curl styling at Mood Studio',
  },
  {
    key: 'nails',
    suiteId: 'nails',
    category: 'Nails',
    name: 'Nails',
    priceFrom: 'From KES 2,000',
    brief: 'BIAB builder gel architecture, sculpted sets, and botanical pedicure thrones',
    note: 'Russian cuticle care, strengthening builder overlays for natural nail growth, and restorative mineral pedicures.',
    meta: '45 - 90 min · Quilted Pedicure Sanctuary',
    image: Asset3,
    alt: 'Mood Studio manicure tables and quilted pedicure sanctuary',
  },
  {
    key: 'facials',
    suiteId: 'facials',
    category: 'Facials',
    name: 'Eyelashes / Eyebrows',
    priceFrom: 'From KES 2,500',
    brief: 'Brow lamination, cashmere lash extensions, and candlelit dermal rituals',
    note: 'Vitamin C enzyme radiance facials, ultrasonic deep pore care, architectural brow lamination, and featherlight lash sets.',
    meta: '45 - 90 min · Candlelit Dermal Suites',
    image: MassageImg,
    alt: 'Candlelit skin and spa therapy at Mood Studio',
  },
  {
    key: 'barbershop',
    suiteId: 'barbershop',
    category: 'Barbershop',
    name: 'Barbershop',
    priceFrom: 'From KES 1,200',
    brief: 'Executive skin fades, hot-towel shaves, and conditioning beard craft',
    note: 'Scissor-over-comb precision, eucalyptus three-towel shaves, cold stone pore sealing, and argan-cedarwood beard care.',
    meta: '30 - 80 min · Executive Grooming Chair',
    image: MenImg,
    alt: 'Hot-towel executive barbershop ritual at Mood Studio',
  },
] as const;

const PRODUCT_LINE = [
  {
    id: 'davines-botanicals',
    origin: 'Parma, Italy · Certified B-Corp',
    name: 'Davines Sustainable Botanicals',
    volume: 'In-Studio & Take-Home',
    desc: 'Roucou oil OI All In One Milk, NOUNOU nourishing masks, and ammonia-free Vibrachrom color engineered for weightless gloss and thermal protection.',
    priceLabel: 'Take-home from KES 2,800',
    image: Prod1,
    alt: 'Davines sustainable hair care collection at Mood Studio',
  },
  {
    id: 'keratin-olaplex',
    origin: 'Molecular Bond & Silk Repair',
    name: 'Amazon Keratin Protein + Caviar & Olaplex',
    volume: 'Salon Ritual & No.3 Home Care',
    desc: 'Formaldehyde-free frizz discipline lasting up to 12 weeks paired with patented Olaplex disulfide bond reconstruction for resilient, mirror-shine lengths.',
    priceLabel: 'Take-home from KES 3,600',
    image: Prod2,
    alt: 'Amazon Keratin Detox Revive and Protein + Caviar therapy at Mood Studio',
  },
] as const;

const RITUAL_TAB_MAP = [
  { key: 'hair', label: 'Hair', categories: ['Hair Styling', 'Hair Cut', 'Hair Treatment'] },
  { key: 'nails', label: 'Nails', categories: ['Nails'] },
  { key: 'dermal', label: 'Facials & Brows', categories: ['Facials'] },
  { key: 'barber', label: 'Barbershop', categories: ['Barbershop'] },
] as const;

const Services: React.FC = () => {
  const navigate = useNavigate();
  const { selectedSuites, selectedServiceIds, toggleSuite, toggleServiceId } = useRitual();

  const [slideIdx, setSlideIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [activeDisciplineKey, setActiveDisciplineKey] = useState<string>('hair');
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
        {/* ACT 1: REAL SHOP INTERIOR HERO SLIDESHOW */}
        <section className="hero" aria-label="Mood Studio 14th Floor Sanctuary Slideshow">
          <div className="hero-bg">
            <img
              src={activeSlide.image}
              alt={activeSlide.alt}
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
              <nav className="hero-markers" aria-label="Choose studio slide">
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

        {/* ACT 2: SUNLIT TRAVERTINE PHILOSOPHY SPREAD (ORIGINAL MANIFESTO + REAL PHOTOS) */}
        <section className="section-light" aria-labelledby="craft-heading">
          <div className="container philosophy-grid">
            <div>
              <p className="eyebrow">Place Where Your Health &amp; Beauty Starts</p>
              <h2 id="craft-heading" className="section-heading">
                Unhurried craft, tailored to every <em>strand.</em>
              </h2>
              <p className="lead-body">
                We offer a wide range of hair and beauty rituals that honor the unique structure,
                porosity, and rhythm of every client. From precision cuts and silk blowouts to
                dimensional color, extensions, and restorative scalp therapy, every chair is paced
                around care rather than volume.
              </p>
              <p className="secondary-body">
                Pause for one breath. Every strand remembers how it was treated — which is why every
                appointment on the 14th floor opens with a diagnostic consultation and unhurried
                attention.
              </p>

              <dl className="sanctuary-notes">
                <div>
                  <dt>Verified Formulation Houses</dt>
                  <dd>Davines sustainable botanicals, Olaplex bond builders, Amazon Keratin</dd>
                </div>
                <div>
                  <dt>14th-Floor Hospitality</dt>
                  <dd>3-hour validated GTC Level B2 parking &amp; private hijab-friendly suites</dd>
                </div>
              </dl>

              <button type="button" className="link-action" onClick={() => navigate('/serve')}>
                Explore Full Price Menu
              </button>
            </div>

            <div className="philosophy-media">
              <figure className="editorial-frame editorial-frame--primary">
                <img
                  src={MeetImg}
                  alt="Editorial braided styling crafted by Mood Studio"
                  width={868}
                  height={1168}
                  loading="lazy"
                />
              </figure>
              <figure className="editorial-frame editorial-frame--overlap">
                <img
                  src={QuoteImg}
                  alt="Warm sunlight illuminating healthy skin and eyes at Mood Studio"
                  width={1400}
                  height={620}
                  loading="lazy"
                />
              </figure>
            </div>
          </div>
        </section>

        {/* ACT 3: FOUR DEDICATED SUITES (INTERACTIVE ATELIER INDEX WITH REAL STUDIO PHOTOS) */}
        <section className="section-dark" aria-labelledby="transformation-heading">
          <div className="container">
            <div className="disciplines-header">
              <h2 id="transformation-heading" className="section-heading section-heading--light">
                Ready for your
                <br />
                <em>Transformation?</em>
              </h2>
              <p className="body-dark-soft">
                Explore our four dedicated suites on the 14th floor. Add any discipline to weave it
                straight into your personal booking ritual in the header.
              </p>
            </div>

            <div className="disciplines-layout">
              <div className="disciplines-list" role="tablist" aria-label="Studio Suites">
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
                      <span className="discipline-brief">
                        {disc.priceFrom} &middot; {disc.brief}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="disciplines-stage">
                <div className="discipline-visual-stack">
                  <img
                    src={activeDiscipline.image}
                    alt={activeDiscipline.alt}
                    width={1280}
                    height={1414}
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
                        View More
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ACT 4: OUR PRODUCT LINE + FLANI POETIC EDITORIAL QUOTE (SUNLIT TRAVERTINE) */}
        <section className="section-light" aria-labelledby="products-heading">
          <div className="container">
            <div className="section-header-row">
              <div>
                <p className="eyebrow">Molecular Bond &amp; Botanical Care</p>
                <h2 id="products-heading" className="section-heading">
                  Our Product <em>Line</em>
                </h2>
                <p className="secondary-body">
                  Formulated with Davines sustainable botanicals, patented Olaplex bond repair, and
                  Amazon Keratin Protein + Caviar therapy.
                </p>
              </div>
              <button type="button" className="link-action" onClick={() => navigate('/about-us')}>
                Our Hygiene &amp; Formulation Standards
              </button>
            </div>

            <div className="product-grid">
              {PRODUCT_LINE.map((product) => (
                <article key={product.id} className="product-card">
                  <div className="product-media">
                    <img
                      src={product.image}
                      alt={product.alt}
                      width={700}
                      height={480}
                      loading="lazy"
                    />
                    <span className="product-origin">{product.origin}</span>
                  </div>
                  <div className="product-body">
                    <div className="product-head">
                      <h3>{product.name}</h3>
                      <span className="product-volume">{product.volume}</span>
                    </div>
                    <p className="product-desc">{product.desc}</p>
                    <div className="product-footer">
                      <span className="product-price tabular">{product.priceLabel}</span>
                      <button
                        type="button"
                        className="btn-dark"
                        onClick={() => navigate('/booking')}
                      >
                        Add in Booking Extras
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div
              className="apothecary-assurance"
              style={{ marginTop: '3.5rem', flexDirection: 'column', alignItems: 'flex-start', gap: '0.5rem' }}
            >
              <blockquote
                style={{
                  margin: 0,
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.6rem, 2.8vw, 2.35rem)',
                  fontStyle: 'italic',
                  fontWeight: 400,
                  textTransform: 'none',
                  letterSpacing: '-0.01em',
                  color: 'var(--ink-dark)',
                }}
              >
                &ldquo;Beauty doesn&rsquo;t require sacrifice. Beauty needs care.&rdquo;
              </blockquote>
              <span>Hair Stylist Flani Poetic &middot; Patented Olaplex &amp; Davines Rituals</span>
            </div>
          </div>
        </section>

        {/* ACT 5: SIGNATURE RITUALS QUICK MENU (OBSIDIAN EDITORIAL) */}
        <section className="section-dark" aria-labelledby="rituals-heading">
          <div className="container">
            <div className="section-header-row">
              <div>
                <h2 id="rituals-heading" className="section-heading section-heading--light">
                  Signature <em>Rituals</em>
                </h2>
                <p className="body-dark-soft">
                  Transparent timing and KES pricing. Every appointment includes complimentary Kenyan
                  single-origin coffee or hibiscus infusion and 3-hour GTC parking.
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

        {/* ACT 6: VERIFIED STUDIO FACTS & PRIVATE CONSULTATION (SUNLIT TRAVERTINE) */}
        <section className="section-light" aria-labelledby="consult-heading">
          <div className="container cards-grid-2">
            <div>
              <div className="facts-row tabular">
                <div className="fact-item">
                  <strong>14</strong>
                  <span>Floor, GTC Westlands</span>
                </div>
                <div className="fact-item">
                  <strong>KES 850</strong>
                  <span>Express Touch-Ups</span>
                </div>
                <div className="fact-item">
                  <strong>7</strong>
                  <span>Days Open Weekly</span>
                </div>
              </div>

              <p className="eyebrow">Speak With Our Senior Team</p>
              <h2 id="consult-heading" className="section-heading">
                In need of a <em>consultation?</em>
              </h2>
              <p className="secondary-body">
                Speak with our senior stylists and aestheticians to plan a custom color, extension,
                nail, or dermal care session before your visit.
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
                  <label htmlFor="consult-phone">Mobile / WhatsApp (optional)</label>
                  <input
                    id="consult-phone"
                    name="phone"
                    type="tel"
                    placeholder="+254 7XX XXX XXX"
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
                  Send Request
                </button>
                {consultSubmitted && (
                  <p className="form-status" role="status">
                    Thank you! Our concierge team will reach out shortly to schedule your
                    consultation.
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
