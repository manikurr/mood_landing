import { useNavigate } from 'react-router-dom';
import Header from '../commons/_header';
import Footer from '../commons/_footer';
import heroBackdrop from '../../assets/img/asset-4.png';

const Landing = () => {
  const navigate = useNavigate();

  return (
    <div className="landing">
      <Header />
      <main id="main-content">
        <section data-sc-act="pin" data-sc-span="1.8" data-sc-drift="#0D0A09">
          <div data-sc-stage data-sc-spotlight className="landing_wrapper">
            <div className="landing_wrapper_svg" data-sc-parallax="-1.1">
              <img
                src={heroBackdrop}
                alt=""
                width="1920"
                height="1080"
                {...{ fetchpriority: 'high' }}
              />
            </div>
            <div className="sc-scrim sc-scrim--band" aria-hidden="true" />
            <div className="sc-copy sc-copy--center" data-sc-cue="0 1 0 0">
              <h1 className="landing_wrapper_heading" data-sc-kinetic="lines">
                Relax in Luxury
              </h1>
              <div className="mood_center_cta">
                <button
                  type="button"
                  data-sc-magnet="0.24"
                  data-sc-rise="0"
                  className="mood_btn_solid"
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

export default Landing;
