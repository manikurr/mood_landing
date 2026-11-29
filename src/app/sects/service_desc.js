import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

import Header from '../commons/_header';
import Footer from '../commons/_footer';
import svgService from '../../svg_service';
import Meet from '../../assets/img/meet.png';

const SERVICE_CATEGORIES = [
  'Hair Cut',
  'Hair Styling',
  'Hair Color',
  'Hair Treatment',
  'Barbershop',
  'Facials',
  'Nails',
];

const PRICE_BY_CATEGORY = {
  'Hair Cut': [
    { name: 'Precision Cut & Finish', price: 'KES 2,500' },
    { name: 'Restyle & Blow Dry', price: 'KES 3,500' },
    { name: 'Trim & Conditioning', price: 'KES 2,000' },
    { name: 'Fringe / Bangs Sculpt', price: 'KES 1,000' },
  ],
  'Hair Styling': [
    { name: 'Signature Silk Press', price: 'KES 3,000' },
    { name: 'Bridal & Editorial Updo', price: 'KES 5,500' },
    { name: 'Extensions Installation', price: 'KES 4,500' },
    { name: 'Luxury Wash & Blowout', price: 'KES 2,000' },
  ],
  'Hair Color': [
    { name: 'Full Balayage & Gloss', price: 'KES 8,500' },
    { name: 'Root Touch-Up', price: 'KES 3,500' },
    { name: 'Dimensional Highlights', price: 'KES 6,500' },
    { name: 'Toner & Shine Refresh', price: 'KES 2,500' },
  ],
  'Hair Treatment': [
    { name: 'Olaplex Bond Repair', price: 'KES 4,000' },
    { name: 'Deep Hydration Steam Spa', price: 'KES 2,800' },
    { name: 'Scalp Detox & Massage', price: 'KES 2,500' },
    { name: 'Keratin Smoothing Ritual', price: 'KES 9,000' },
  ],
  Barbershop: [
    { name: 'Executive Skin Fade', price: 'KES 1,800' },
    { name: 'Hot Towel Shave & Facial', price: 'KES 2,500' },
    { name: 'Beard Sculpt & Conditioning', price: 'KES 1,200' },
    { name: 'Full Grooming Package', price: 'KES 3,500' },
  ],
  Facials: [
    { name: 'Radiance Glow Facial', price: 'KES 4,500' },
    { name: 'Deep Pore Purifying Ritual', price: 'KES 4,000' },
    { name: 'Classic Lash Extensions', price: 'KES 5,000' },
    { name: 'Brow Lamination & Tint', price: 'KES 2,500' },
  ],
  Nails: [
    { name: 'Gel Builder Manicure', price: 'KES 2,500' },
    { name: 'Luxury Spa Pedicure', price: 'KES 3,000' },
    { name: 'Acrylic Sculpted Set', price: 'KES 4,200' },
    { name: 'Nail Art & Strengthening', price: 'KES 2,000' },
  ],
};

const normalizeCategory = (rawCategory) => {
  if (!rawCategory) return 'Hair Styling';
  const normalized = rawCategory.replace(/_/g, ' ').toLowerCase();
  const match = SERVICE_CATEGORIES.find((cat) => cat.toLowerCase() === normalized);
  return match || 'Hair Styling';
};

const ServicesDesc = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState(() =>
    normalizeCategory(location.state?.from)
  );

  useEffect(() => {
    if (location.state?.from) {
      setSelectedCategory(normalizeCategory(location.state.from));
    }
  }, [location.state?.from]);

  const activePrices = PRICE_BY_CATEGORY[selectedCategory] || PRICE_BY_CATEGORY['Hair Styling'];

  return (
    <div className="services desc">
      <Header />
      <main id="main-content" className="services_wrapper">
        <div className="services_wrapper_header service_desc">
          <h1 className="services_wrapper_header_subheadings">
            <span>MOOD HAIR</span>
            <span>EXTENSIONS STUDIO</span>
            <span>FROM KES 850</span>
          </h1>
          <button
            type="button"
            className="services_wrapper_header_btn"
            onClick={() => navigate('/booking')}
          >
            Book Now
          </button>
        </div>

        {/* Prices & Categories */}
        <section className="services_wrapper_welcome service_prices_section" aria-labelledby="prices-heading">
          <h2 id="prices-heading" className="services_wrapper_welcome_heading">
            OUR PRICES
          </h2>

          <ul className="services_wrapper_services_ul">
            {SERVICE_CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <li
                  key={category}
                  className={`services_wrapper_services_ul_li${isSelected ? ' a' : ''}`}
                >
                  <button
                    type="button"
                    className="services_category_btn"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedCategory(category)}
                  >
                    {category}
                  </button>
                </li>
              );
            })}
          </ul>

          <p className="services_wrapper_welcome_p">
            We offer a wide range of beauty and grooming services that cater to the unique needs and
            preferences of every client.
          </p>
        </section>

        {/* Price Breakdown */}
        <section className="services_wrapper_meet" aria-label={`${selectedCategory} price list`}>
          <div className="services_wrapper_meet_wrapper">
            <div className="member_wrapper">
              <div className="member">
                <div className="member_initials">
                  <span className="member_initials_name">Place Where</span>
                  <span className="member_initials_name">Your Health</span>
                  <span className="member_initials_name">And Beauty Starts</span>
                </div>
              </div>
              <div className="member">
                <img src={Meet} alt="Mood studio stylist crafting a signature look" loading="lazy" />
              </div>
              <div className="member">
                <ul className="services_quote_list">
                  {activePrices.map((item) => (
                    <li key={item.name} className="services_quote_list_l">
                      <span>{item.name}</span>
                      <span className="price">{item.price}</span>
                    </li>
                  ))}
                </ul>
                <div className="consult_btns quote_cta">
                  <button
                    type="button"
                    className="consult_btns btn_primary"
                    onClick={() => navigate('/booking')}
                  >
                    Book Appointment
                  </button>
                  {svgService.arrowRight}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Studio Overview */}
        <section className="base_container" aria-labelledby="hair-at-mood-heading">
          <h2 id="hair-at-mood-heading" className="services_wrapper_welcome_heading">
            HAIR AT MOOD
          </h2>
          <p>
            We offer a wide range of hair services that cater to the unique needs and preferences of
            every client. Our team of award-winning hair stylists provides the highest quality
            services, from hair cuts &amp; blow drys, to hair coloring, hair treatments, and hair
            extensions. We use the latest techniques and best-in-class products to create a flawless
            finish.
          </p>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default ServicesDesc;
