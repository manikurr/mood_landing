import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import Header from '../commons/_header';
import Footer from '../commons/_footer';
import svgService from '../../svg_service';
import { useRitual } from '../context/RitualContext';

import Asset1 from '../../assets/img/asset-1.png';
import Asset2 from '../../assets/img/asset-2.png';
import Asset3 from '../../assets/img/asset-3.png';
import LadiesImg from '../../assets/img/ladies.png';
import MenImg from '../../assets/img/men.png';
import MassageImg from '../../assets/img/massage.png';
import MeetImg from '../../assets/img/meet.png';
import QuoteImg from '../../assets/img/quote.png';
import Prod1 from '../../assets/img/prodcut_1.png';
import Prod2 from '../../assets/img/product_2.png';

const SUITE_RAIL_ITEMS = [
  {
    id: 'hair-styling',
    title: 'HAIR STYLING',
    category: 'Hair Styling',
    priceFrom: 'From KES 2,000',
    note: 'Precision cuts, silk press, dimensional balayage, and custom extensions.',
    img: LadiesImg,
    alt: 'Natural textured curl styling at Mood Studio',
  },
  {
    id: 'nails',
    title: 'Nails',
    category: 'Nails',
    priceFrom: 'From KES 2,000',
    note: 'Builder gel architecture, sculpted sets, and botanical pedicure thrones.',
    img: Asset3,
    alt: 'Mood Studio manicure tables and quilted pedicure sanctuary',
  },
  {
    id: 'facials',
    title: 'Eyelashes/Eyebrows',
    category: 'Facials',
    priceFrom: 'From KES 2,500',
    note: 'Brow lamination, classic lash extensions, and candlelit dermal rituals.',
    img: MassageImg,
    alt: 'Candlelit skin and spa therapy at Mood Studio',
  },
  {
    id: 'barbershop',
    title: 'Barbershop',
    category: 'Barbershop',
    priceFrom: 'From KES 1,200',
    note: 'Executive skin fades, hot-towel shaves, and conditioning beard craft.',
    img: MenImg,
    alt: 'Hot-towel executive barbershop ritual at Mood Studio',
  },
];

const Services = () => {
  const navigate = useNavigate();
  const { selectedSuites, toggleSuite } = useRitual();
  const [consultSubmitted, setConsultSubmitted] = useState(false);

  const handleConsultSubmit = (event) => {
    event.preventDefault();
    setConsultSubmitted(true);
    event.currentTarget.reset();
  };

  return (
    <div className="services sc_experience">
      <Header />
      <main id="main-content" className="services_wrapper sc_main">
        {/* ACT 1: 4-Plane Dimensional Sanctuary Hero (pin + parallax + kinetic greet) */}
        <section
          id="act-hero"
          data-sc-act="pin"
          data-sc-span="2.1"
          data-sc-drift="#0D0A09"
          aria-labelledby="welcome-heading"
          className="mood_hero_act"
        >
          <div data-sc-stage data-sc-spotlight className="mood_hero_stage">
            {/* Plane 1: Far architectural studio mirror gallery */}
            <div className="mood_plane mood_plane--far" data-sc-parallax="-1.35">
              <img
                src={Asset2}
                alt=""
                width="1920"
                height="1080"
                {...{ fetchpriority: 'high' }}
              />
            </div>

            {/* Plane 2: Midground warm sunbeam & interlocking brass geometry */}
            <div
              className="mood_plane mood_plane--mid"
              data-sc-parallax="-0.55"
              aria-hidden="true"
            >
              <svg viewBox="0 0 800 800" className="mood_hero_rings_svg">
                <circle cx="330" cy="400" r="210" />
                <circle cx="470" cy="400" r="210" />
              </svg>
            </div>

            {/* Sibling directional corner scrim (never inside copy block) */}
            <div className="sc-scrim sc-scrim--lead" aria-hidden="true" />
            <div className="sc-scrim sc-scrim--band mood_hero_floor" aria-hidden="true" />

            {/* Plane 4: Near foreground portrait plate (overtakes mid plane on scroll) */}
            <figure className="mood_plane mood_plane--near" data-sc-parallax="0.65">
              <div className="mood_hero_portrait_frame">
                <img
                  src={MeetImg}
                  alt="Editorial braided styling crafted at Mood Studio"
                  width="640"
                  height="860"
                />
              </div>
            </figure>

            {/* Plane 3A: Opening 1x semantic copy (greet form: full opacity at frame 0) */}
            <div className="sc-copy sc-copy--lead mood_hero_copy" data-sc-cue="0 0.66 0">
              <p className="sc-label mood_kicker">14th Floor &middot; GTC Westlands</p>
              <h1
                id="welcome-heading"
                className="sc-display sc-display--xl mood_hero_heading"
                data-sc-kinetic="lines"
              >
                Welcome to fourteen floors of calm.
              </h1>
              <p className="sc-lede mood_hero_sub">
                Hair couture, nail architecture, dermal care, and executive barbering in one
                sunlit Nairobi sanctuary.
              </p>
              <div className="mood_hero_cta_row">
                <button
                  type="button"
                  className="mood_btn_solid"
                  onClick={() => navigate('/booking')}
                >
                  Book Appointment
                </button>
              </div>
            </div>

            {/* Plane 3B: Second narrative beat as planes separate */}
            <div className="sc-copy sc-copy--trail mood_hero_beat2" data-sc-cue="0.58 0.98">
              <p className="sc-display sc-display--md mood_beat2_line">
                Leave the street rush at the ground floor.
              </p>
              <p className="sc-body mood_beat2_sub">
                Award-winning stylists, single-seat attention, and botanical formulations tailored
                to your texture.
              </p>
            </div>
          </div>
        </section>

        {/* ACT 2: Asymmetric Chiaroscuro Spread (flow + stagger in + edge-to-edge reveal) */}
        <section
          id="act-manifesto"
          data-sc-act="flow"
          className="sc-section mood_manifesto_section"
          aria-labelledby="craft-heading"
        >
          <div className="sc-wrap mood_manifesto_grid">
            <div className="sc-stack mood_manifesto_copy" data-sc-in data-sc-stagger="65">
              <h2 id="craft-heading" className="sc-display sc-display--lg">
                Unhurried craft, tailored to every strand.
              </h2>
              <p className="sc-body">
                We offer a wide range of hair and beauty rituals that honor the unique structure,
                porosity, and rhythm of every client. From precision cuts and silk blowouts to
                dimensional color, extensions, and restorative scalp therapy, every chair is
                paced around care rather than volume.
              </p>
              <button
                type="button"
                className="mood_link_cta"
                onClick={() => navigate('/serve')}
              >
                Explore Full Price Menu
              </button>
            </div>

            <figure
              className="mood_manifesto_media"
              data-sc-reveal="up"
              data-sc-reveal-at="0.06 0.52"
            >
              <img
                src={QuoteImg}
                alt="Warm sunlight illuminating healthy skin and eyes"
                width="1400"
                height="620"
                loading="lazy"
              />
            </figure>
          </div>
        </section>

        {/* ACT 3: Lateral Ritual Suites Rail (pan + tilt + interactive Ritual Thread) */}
        <section
          id="act-suites"
          data-sc-act="pan"
          data-sc-span="3.8"
          data-sc-drift="#14100E"
          aria-labelledby="transformation-heading"
          className="mood_pan_act"
        >
          <div data-sc-stage className="mood_pan_stage">
            <div className="mood_rail" data-sc-pan="0.06">
              {/* Rail Intro Panel (earns width + frames the lateral options) */}
              <div className="mood_rail_intro">
                <h2
                  id="transformation-heading"
                  className="sc-display sc-display--lg mood_rail_heading"
                >
                  Ready for your Transformation?
                </h2>
                <p className="sc-body">
                  Glide across our four dedicated suites. Tap any treatment to weave it into your
                  personal booking ritual in the header ring.
                </p>
              </div>

              {/* Four Sculptural Suite Cards */}
              {SUITE_RAIL_ITEMS.map((suite, index) => {
                const isAdded = selectedSuites.includes(suite.id);
                return (
                  <article
                    key={suite.id}
                    className={`mood_suite_card${isAdded ? ' is-selected' : ''}`}
                    style={{ '--suite-idx': index + 1 }}
                    data-sc-tilt="6"
                  >
                    <div className="mood_suite_media">
                      <img
                        src={suite.img}
                        alt={suite.alt}
                        width="680"
                        height="840"
                        loading="lazy"
                      />
                      <div className="sc-scrim sc-scrim--band" aria-hidden="true" />
                    </div>
                    <div className="mood_suite_body">
                      <span className="mood_suite_price sc-nums">{suite.priceFrom}</span>
                      <h3 className="mood_suite_title">{suite.title}</h3>
                      <p className="mood_suite_note">{suite.note}</p>
                      <div className="mood_suite_actions">
                        <button
                          type="button"
                          className="service_btn mood_suite_link"
                          aria-label={`View more about ${suite.title}`}
                          onClick={() => navigate('/serve', { state: { from: suite.category } })}
                        >
                          View More
                        </button>
                        <button
                          type="button"
                          aria-pressed={isAdded}
                          className={`mood_ritual_toggle${isAdded ? ' active' : ''}`}
                          onClick={() => toggleSuite(suite.id)}
                        >
                          {isAdded ? 'In Your Ritual' : '+ Add to Ritual'}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}

              {/* Apothecary Closing Panel on the Rail */}
              <article className="mood_apothecary_panel" data-sc-tilt="5">
                <div className="mood_apothecary_header">
                  <h3 className="sc-display sc-display--md">Our Product line</h3>
                  <p className="sc-body">
                    Formulated with Davines sustainable botanicals and Protein + Caviar bond
                    therapy.
                  </p>
                </div>
                <div className="mood_apothecary_pair">
                  <img
                    src={Prod1}
                    alt="Davines sustainable hair care collection at Mood Studio"
                    width="700"
                    height="480"
                    loading="lazy"
                  />
                  <img
                    src={Prod2}
                    alt="Amazon Keratin Detox Revive therapy spray"
                    width="700"
                    height="320"
                    loading="lazy"
                  />
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* ACT 4: Authored Silence (0.62vh quiet breath directly before the Peak) */}
        <section
          id="act-silence"
          data-sc-act="flow"
          className="mood_silence_act"
          aria-label="Sanctuary pause"
        >
          <div className="sc-wrap mood_silence_inner" data-sc-in>
            <p className="mood_silence_whisper">
              Pause for one breath. Every strand remembers how it was treated.
            </p>
          </div>
        </section>

        {/* ACT 5: THE ENGINEERED PEAK — Scroll-Scrubbed Bond Ritual (3.4vh + dwell 0.42) */}
        <section
          id="act-peak"
          data-sc-act="scrub"
          data-sc-span="3.4"
          data-sc-dwell="0.42"
          data-sc-drift="#0B0908"
          aria-labelledby="peak-quote-heading"
          className="mood_peak_act"
        >
          <div data-sc-stage className="mood_peak_stage">
            <div className="mood_peak_media_frame">
              <img
                className="sc-stage__poster"
                src="/sc-assets/bond-ritual-poster.jpg"
                alt=""
                width="1920"
                height="1080"
              />
              <video
                data-sc-scrub
                data-sc-src="/sc-assets/bond-ritual.mp4"
                data-sc-src-mobile="/sc-assets/bond-ritual-m.mp4"
                playsInline
                muted
                aria-hidden="true"
              />
            </div>

            {/* Sibling editorial column mask so copy sits on deep obsidian with >12:1 contrast */}
            <div className="mood_peak_column_mask" aria-hidden="true" />

            <figure
              className="sc-copy sc-copy--lead mood_peak_copy"
              data-sc-cue="0.14 0.90 0.22 0.24"
            >
              <p className="sc-label mood_kicker">Molecular Bond Architecture</p>
              <blockquote id="peak-quote-heading" className="sc-display sc-display--lg mood_peak_quote">
                &ldquo;Beauty doesn&rsquo;t require sacrifice. Beauty needs care.&rdquo;
              </blockquote>
              <figcaption className="mood_peak_caption">
                Hair Stylist Flani Poetic &middot; Patented Olaplex &amp; Davines Rituals
              </figcaption>
            </figure>
          </div>
        </section>

        {/* ACT 6: Verified Studio Facts & Private Consultation (flow + count + accessible form) */}
        <section
          id="act-consult"
          data-sc-act="flow"
          className="sc-section mood_consult_section"
          aria-labelledby="consult-heading"
        >
          <div className="sc-wrap mood_consult_layout">
            <div className="sc-stack mood_consult_intro" data-sc-in data-sc-stagger="60">
              <div className="mood_facts_strip">
                <div className="mood_fact">
                  <span className="mood_fact_num sc-nums" data-sc-count="0 14">
                    14
                  </span>
                  <span className="mood_fact_label">Floor, GTC Westlands</span>
                </div>
                <div className="mood_fact">
                  <span className="mood_fact_num sc-nums">
                    KES <span data-sc-count="0 850">850</span>
                  </span>
                  <span className="mood_fact_label">Express Studio Touch-Ups</span>
                </div>
                <div className="mood_fact">
                  <span className="mood_fact_num sc-nums" data-sc-count="0 7">
                    7
                  </span>
                  <span className="mood_fact_label">Days Open Weekly</span>
                </div>
              </div>

              <h2 id="consult-heading" className="sc-display sc-display--md">
                In need of a consultation?
              </h2>
              <p className="sc-body">
                Speak with our senior stylists and aestheticians to plan a custom color,
                extension, nail, or dermal care session before your visit.
              </p>
            </div>

            <div className="mood_consult_form_card" data-sc-in>
              <form
                onSubmit={handleConsultSubmit}
                aria-labelledby="consult-heading"
                className="consult"
              >
                <div className="consult_field">
                  <label htmlFor="consult-name" className="consult_label">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    id="consult-name"
                    autoComplete="name"
                    placeholder="e.g. Amara Ochieng"
                    required
                    className="consult_input"
                  />
                </div>
                <div className="consult_field">
                  <label htmlFor="consult-email" className="consult_label">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    id="consult-email"
                    autoComplete="email"
                    inputMode="email"
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    placeholder="you@example.com"
                    required
                    className="consult_input"
                  />
                </div>
                <div className="consult_field">
                  <label htmlFor="consult-phone" className="consult_label">
                    Mobile / WhatsApp (optional)
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    id="consult-phone"
                    autoComplete="tel"
                    inputMode="tel"
                    placeholder="+254 7XX XXX XXX"
                    className="consult_input"
                  />
                </div>
                <div className="consult_field">
                  <label htmlFor="consult-topic" className="consult_label">
                    Consultation Focus
                  </label>
                  <select
                    id="consult-topic"
                    name="topic"
                    defaultValue="Hair Color & Balayage"
                    className="consult_input consult_select"
                  >
                    <option value="Hair Color & Balayage">Hair Color, Balayage &amp; Bond Assessment</option>
                    <option value="Extensions & Silk Press">Extensions, Braids &amp; Silk Press</option>
                    <option value="Bridal & Group Suite">Bridal &amp; Dowry Private Suite</option>
                    <option value="Nails & Dermal Care">BIAB Nails, Brows &amp; Dermal Care</option>
                    <option value="Executive Barbering">Executive Barbering &amp; Scalp Care</option>
                  </select>
                </div>
                <div className="consult_btns">
                  <button type="submit" className="consult_btns btn_primary">
                    Send Request
                  </button>
                  {svgService.arrowRight}
                </div>
                {consultSubmitted && (
                  <p className="consult_status" role="status">
                    Thank you! Our concierge team will reach out shortly to schedule your
                    consultation.
                  </p>
                )}
              </form>
            </div>
          </div>
        </section>

        {/* ACT 7: Grounded Sanctuary Arrival & Magnetic Close (holds cleanly, never fades out) */}
        <section
          id="act-close"
          data-sc-act="pin"
          data-sc-span="1.45"
          data-sc-drift="#0D0A09"
          aria-labelledby="close-heading"
          className="mood_close_act"
        >
          <div data-sc-stage data-sc-spotlight className="mood_close_stage">
            <img
              className="sc-stage__poster mood_close_bg"
              src={Asset1}
              alt=""
              width="1920"
              height="1080"
              loading="lazy"
            />
            <div className="sc-scrim sc-scrim--band mood_close_scrim" aria-hidden="true" />

            <div className="sc-copy sc-copy--lead mood_close_copy" data-sc-cue="0 1 0 0">
              <h2 id="close-heading" className="sc-display sc-display--lg">
                Your chair is waiting at sunset.
              </h2>
              <p className="sc-body mood_close_sub">
                {selectedSuites.length > 0
                  ? `${selectedSuites.length} curated ritual ${
                      selectedSuites.length === 1 ? 'suite is' : 'suites are'
                    } ready in your booking summary.`
                  : '14th Floor, GTC Building, Westlands, Nairobi. Reserve your private session.'}
              </p>
              <div className="mood_close_cta_wrap">
                <button
                  type="button"
                  data-sc-magnet="0.26"
                  data-sc-rise="0"
                  className="mood_btn_solid mood_btn_magnetic"
                  onClick={() => navigate('/booking')}
                >
                  Book Appointment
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

export default Services;
