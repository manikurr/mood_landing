import { useNavigate } from 'react-router-dom';
import Header from '../commons/_header';
import Footer from '../commons/_footer';
import { useRitual } from '../context/RitualContext';
import {
  STUDIO_FAQS,
  STUDIO_INFO,
  STUDIO_SPECIALISTS,
} from '../data/studioCatalog';

import heroBackdrop from '../../assets/img/asset-5.png';
import Prod1 from '../../assets/img/prodcut_1.png';
import Prod2 from '../../assets/img/product_2.png';

const About = () => {
  const navigate = useNavigate();
  const { setPreferredSpecialistId } = useRitual();

  const teamMembers = STUDIO_SPECIALISTS.filter((sp) => sp.id !== 'any-specialist');

  const handleBookWithSpecialist = (specialistId) => {
    setPreferredSpecialistId(specialistId);
    navigate('/booking');
  };

  return (
    <div id="landing_lux" className="landing_lux mood_subpage">
      <Header />
      <main id="main-content">
        {/* Hero */}
        <section className="landing_lux_wrapper" data-sc-spotlight>
          <div className="landing_lux_wrapper_img">
            <img
              src={heroBackdrop}
              alt=""
              width="1920"
              height="1080"
              {...{ fetchpriority: 'high' }}
            />
          </div>
          <div className="sc-scrim sc-scrim--lead" aria-hidden="true" />
          <div className="landing_lux_wrapper_container" data-sc-in data-sc-stagger="70">
            <p className="sc-label mood_kicker">14th Floor &middot; GTC Tower Westlands</p>
            <h1 className="landing_lux_wrapper_container_heading">About Mood Studio</h1>
            <p className="landing_lux_wrapper_container_p">
              Designed above the Westlands skyline, Mood Studio unites hair couture, BIAB nail
              architecture, barrier-first dermal therapy, and executive barbering in a calm,
              sunlit sanctuary.
            </p>
            <p className="landing_lux_wrapper_container_p">{STUDIO_INFO.privateSuiteNote}</p>
            <button
              type="button"
              data-sc-magnet="0.24"
              className="landing_lux_wrapper_container_btn"
              onClick={() => navigate('/booking')}
            >
              Book Appointment
            </button>
          </div>
        </section>

        {/* Master Specialists Roster */}
        <section className="sc-section mood_subpage_section" aria-labelledby="team-heading">
          <div className="sc-wrap">
            <div className="sc-stack" data-sc-in data-sc-stagger="60">
              <h2 id="team-heading" className="sc-display sc-display--lg">
                Meet Our Master Specialists
              </h2>
              <p className="sc-body">
                Every chair at Mood Studio is led by a senior craftsperson trained in textured,
                relaxed, coiled, and European hair structures as well as clinical nail and dermal
                hygiene.
              </p>
            </div>

            <div className="mood_team_grid" data-sc-in data-sc-stagger="65">
              {teamMembers.map((member) => (
                <article key={member.id} className="mood_team_card" data-sc-tilt="4">
                  <div className="mood_team_meta">
                    <span className="mood_team_specialty">{member.specialty}</span>
                    <span className="mood_team_exp">{member.experience}</span>
                  </div>
                  <h3 className="mood_team_name">{member.name}</h3>
                  <p className="mood_team_role">{member.role}</p>
                  <p className="mood_team_bio">{member.bio}</p>
                  <button
                    type="button"
                    className="mood_link_cta"
                    onClick={() => handleBookWithSpecialist(member.id)}
                  >
                    Book with {member.name.split(' ')[0]}
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Apothecary & Hygiene Standards */}
        <section
          className="sc-section mood_subpage_section mood_subpage_alt"
          aria-labelledby="apothecary-heading"
        >
          <div className="sc-wrap mood_apothecary_split">
            <div className="sc-stack" data-sc-in data-sc-stagger="60">
              <h2 id="apothecary-heading" className="sc-display sc-display--md">
                Clean Formulations &amp; Hospital-Grade Sterilization
              </h2>
              <p className="sc-body">
                We partner exclusively with Certified B-Corp Davines sustainable botanicals from
                Parma, patented Olaplex disulfide bond technology, and formaldehyde-free Amazon
                Keratin Protein + Caviar therapy. All manicure and barbering steel instruments
                undergo medical autoclave sterilization between every guest.
              </p>
              <button
                type="button"
                className="mood_btn_solid"
                onClick={() => navigate('/serve')}
              >
                View Full Treatment Menu
              </button>
            </div>

            <div className="mood_apothecary_showcase" data-sc-in>
              <img
                src={Prod1}
                alt="Davines botanical hair care apothecary"
                width="700"
                height="480"
                loading="lazy"
              />
              <img
                src={Prod2}
                alt="Amazon Keratin Protein and Caviar treatment"
                width="700"
                height="320"
                loading="lazy"
              />
            </div>
          </div>
        </section>

        {/* Frequently Asked Questions */}
        <section className="sc-section mood_subpage_section" aria-labelledby="faq-heading">
          <div className="sc-wrap mood_faq_wrap">
            <h2 id="faq-heading" className="sc-display sc-display--md">
              Frequently Asked Questions
            </h2>
            <div className="mood_faq_list">
              {STUDIO_FAQS.map((item, idx) => (
                <details
                  key={item.q}
                  name="mood-faq"
                  open={idx === 0}
                  className="mood_faq_item"
                >
                  <summary className="mood_faq_summary">{item.q}</summary>
                  <p className="mood_faq_answer">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default About;
