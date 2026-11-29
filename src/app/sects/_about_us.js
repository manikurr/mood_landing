import Header from '../commons/_header';
import heroBackdrop from '../../assets/img/asset-4.png';

const About = () => (
  <div id="landing_lux" className="landing_lux">
    <Header />
    <main id="main-content" className="landing_lux_wrapper">
      <div className="landing_wrapper">
        <div className="landing_wrapper_svg">
          <img
            src={heroBackdrop}
            alt=""
            width="1920"
            height="1080"
            {...{ fetchpriority: 'high' }}
          />
        </div>
        <h1 className="landing_wrapper_heading">Relax in Luxury</h1>
      </div>
    </main>
  </div>
);

export default About;
