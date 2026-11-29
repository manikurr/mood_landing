import { useNavigate } from 'react-router-dom';
import Header from '../commons/_header';
import urbanBackdrop from '../../assets/img/asset-2.png';

const UrbanLux = () => {
  const navigate = useNavigate();

  return (
    <div id="landing_lux" className="landing_lux">
      <Header />
      <main id="main-content" className="landing_lux_wrapper">
        <div className="landing_lux_wrapper_img">
          <img
            src={urbanBackdrop}
            alt=""
            width="1920"
            height="1080"
            {...{ fetchpriority: 'high' }}
          />
        </div>
        <div className="landing_lux_wrapper_container">
          <h1 className="landing_lux_wrapper_container_heading">Your Urban Luxury</h1>
          <p className="landing_lux_wrapper_container_p">
            In A World Of Constant Buzzing, Ringing, Beeping, And Email Stacking&hellip; The Stress
            Of Modern-Day Life Has The Power To Hold Us Captive, To Wear Down Our Bodies And Minds,
            And Make Us Feel Defeated. But You Have A Secret Weapon.
          </p>
          <p className="landing_lux_wrapper_container_p">
            The Refuge Spa Is Your Tool For Recovery So You Can Get Back Out And Rise. Rise Above
            The Stress, The Noise, The Pressure, And Live Life To Its Fullest. You Aren&rsquo;t
            Going To Be A Victim Of Overwhelm. Instead, You&rsquo;re Going To Take Time To Take Care
            Of Yourself So That You Can Get Back Out There And Thrive.
          </p>
          <button
            type="button"
            className="landing_lux_wrapper_container_btn"
            onClick={() => navigate('/booking')}
          >
            Book Now
          </button>
        </div>
      </main>
    </div>
  );
};

export default UrbanLux;
