import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ImageGallery from 'react-image-gallery';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';

import Header from '../commons/_header';
import Footer from '../commons/_footer';
import svgService from '../../svg_service';

import olaplexVideo from '../../assets/vids/Olaplex Video.mp4';
import Prod1 from '../../assets/img/prodcut_1.png';
import Prod2 from '../../assets/img/product_2.png';

import Asset1 from '../../assets/img/asset-1.png';
import Asset2 from '../../assets/img/asset-2.png';
import Asset3 from '../../assets/img/asset-3.png';
import Asset4 from '../../assets/img/asset-4.png';
import Asset5 from '../../assets/img/asset-5.png';

const HERO_IMAGES = [
  { original: Asset1, originalAlt: 'Mood hair styling showcase' },
  { original: Asset2, originalAlt: 'Luxury beauty and wellness interior at Mood' },
  { original: Asset3, originalAlt: 'Precision hair treatment at Mood Studio' },
  { original: Asset4, originalAlt: 'Relaxing spa atmosphere at Mood Studio' },
  { original: Asset5, originalAlt: 'Signature salon finish at Mood Studio' },
];

const TRANSFORMATION_SERVICES = [
  { title: 'HAIR STYLING', category: 'Hair Styling' },
  { title: 'Nails', category: 'Nails' },
  { title: 'Eyelashes/Eyebrows', category: 'Facials' },
];

const PRODUCT_SLIDES = [
  { id: 'prod-1', src: Prod1, alt: 'Mood signature hair care bottle' },
  { id: 'prod-2', src: Prod2, alt: 'Mood nourishing treatment formula' },
];

const Services = () => {
  const navigate = useNavigate();
  const [consultSubmitted, setConsultSubmitted] = useState(false);

  const handleConsultSubmit = (event) => {
    event.preventDefault();
    setConsultSubmitted(true);
    event.currentTarget.reset();
  };

  return (
    <div className="services">
      <Header />
      <main id="main-content" className="services_wrapper">
        <div className="services_wrapper_header">
          <ImageGallery
            items={HERO_IMAGES}
            lazyLoad={false}
            infinite
            showBullets={false}
            autoPlay
            showFullscreenButton={false}
            showPlayButton
            showNav={false}
          />
        </div>

        {/* Welcome */}
        <section className="services_wrapper_welcome" aria-labelledby="welcome-heading">
          <div className="liner" aria-hidden="true" />
          <h1 id="welcome-heading" className="services_wrapper_welcome_heading">
            WELCOME
          </h1>
          <p className="services_wrapper_welcome_p">
            We offer a wide range of hair services that cater to the unique needs and preferences of
            every client. Our team of award-winning hair stylists provides the highest quality
            services, from hair cuts &amp; blow drys, to hair coloring, hair treatments, and hair
            extensions. We use the latest techniques and best-in-class products to create a flawless
            finish.
          </p>
          <div className="liner" aria-hidden="true" />
        </section>

        {/* Transformation */}
        <section
          className="services_wrapper_transformation"
          aria-labelledby="transformation-heading"
        >
          <div className="services_wrapper_transformation_wrapper">
            <h2
              id="transformation-heading"
              className="services_wrapper_transformation_wrapper_heading"
            >
              Ready for your <br />
              <span>Transformation?</span>
            </h2>
            <div className="services_wrapper_transformation_wrapper_services">
              {TRANSFORMATION_SERVICES.map(({ title, category }) => (
                <div key={title} className="service">
                  <h3 className="service_heading">{title}</h3>
                  <div className="service_line" aria-hidden="true" />
                  <button
                    type="button"
                    className="service_btn"
                    aria-label={`View more about ${title}`}
                    onClick={() => navigate('/serve', { state: { from: category } })}
                  >
                    View More
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Product line */}
        <section className="services_wrapper_meet" aria-labelledby="products-heading">
          <div className="services_wrapper_meet_wrapper">
            <h2 id="products-heading" className="services_wrapper_meet_wrapper_heading">
              Our Product line
            </h2>

            <div className="member_wrapper video_prev">
              <video
                className="product_video"
                src={olaplexVideo}
                autoPlay
                loop
                muted
                playsInline
                aria-hidden="true"
              />
            </div>

            <Swiper
              spaceBetween={30}
              centeredSlides
              autoplay={{
                delay: 2500,
                disableOnInteraction: false,
              }}
              pagination={{
                clickable: true,
              }}
              navigation
              modules={[Autoplay, Pagination, Navigation]}
              className="mySwiper"
            >
              {PRODUCT_SLIDES.map((product) => (
                <SwiperSlide key={product.id}>
                  <div className="member_wrapper product_slide">
                    <div className="member">
                      <img src={product.src} alt={product.alt} loading="lazy" />
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </section>

        {/* Middle quote banner */}
        <figure className="services_wrapper_banner">
          <blockquote className="services_wrapper_banner_wrapper">
            <p className="sub_heading white">
              &ldquo;Beauty doesn&rsquo;t require sacrifice. <br /> Beauty needs care.&rdquo;
            </p>
            <figcaption className="p_content white">Hair Stylist Flani Poetic</figcaption>
          </blockquote>
        </figure>

        {/* Consultation */}
        <section className="services_wrapper_consult" aria-labelledby="consult-heading">
          <div className="services_wrapper_consult_wrapper">
            <div className="services_wrapper_consult_wrapper_container">
              <h2 id="consult-heading" className="sub_heading">
                In need of a consultation?
              </h2>
              <p className="p_content">
                Speak with our senior stylists and aestheticians to tailor a personalized hair,
                skin, or nail care regimen suited to your goals.
              </p>
            </div>
            <div className="services_wrapper_consult_wrapper_container">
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
      </main>
      <Footer />
    </div>
  );
};

export default Services;
