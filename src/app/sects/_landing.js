import Header from '../commons/_header';
import heroBackdrop from '../../assets/img/asset-4.png';

const Landing = () => (
  <div className="landing">
    <Header />
    <main id="main-content" className="landing_wrapper">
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
    </main>
  </div>
);

export default Landing;
