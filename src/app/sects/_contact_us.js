import { useNavigate } from 'react-router-dom';
import Header from '../commons/_header';
import urbanBackdrop from '../../assets/img/asset-2.png';

const Contact = () => {
  const navigate = useNavigate();

  return (
    <div id="landing_lux" className="landing_lux">
      <Header />
      <main id="main-content" className="landing_lux_wrapper">
        <div className="landing_lux_wrapper_img">
          <img src={urbanBackdrop} alt="" width="1920" height="1080" loading="lazy" />
        </div>
        <div className="landing_lux_wrapper_container">
          <h1 className="landing_lux_wrapper_container_heading">Visit Mood Studio</h1>
          <p className="landing_lux_wrapper_container_p">
            14th Floor, GTC Building, Westlands, Nairobi. Open Monday to Saturday from 9:00 AM to
            8:00 PM, and Sundays from 10:00 AM to 6:00 PM.
          </p>
          <p className="landing_lux_wrapper_container_p">
            Call us on +254 700 000 000 or email concierge@moodstudio.co.ke for private suite
            bookings and bridal consultations.
          </p>
          <button
            type="button"
            className="landing_lux_wrapper_container_btn"
            onClick={() => navigate('/booking')}
          >
            Book Appointment
          </button>
        </div>
      </main>
    </div>
  );
};

export default Contact;
