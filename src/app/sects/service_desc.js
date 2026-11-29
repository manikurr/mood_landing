import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

import Header from '../commons/_header';
import Footer from '../commons/_footer';
import svgService from '../../svg_service';
import { useRitual } from '../context/RitualContext';
import {
  SERVICE_CATEGORIES,
  SERVICE_MENU_ITEMS,
  STUDIO_PACKAGES,
} from '../data/studioCatalog';
import Meet from '../../assets/img/meet.png';

const normalizeCategory = (rawCategory) => {
  if (!rawCategory) return 'Hair Styling';
  const normalized = rawCategory.replace(/_/g, ' ').toLowerCase();
  const match = SERVICE_CATEGORIES.find((cat) => cat.toLowerCase() === normalized);
  return match || 'Hair Styling';
};

const ServicesDesc = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { selectedServiceIds, selectedServices, toggleServiceId, setServiceIds, clearSuites } =
    useRitual();
  const [selectedCategory, setSelectedCategory] = useState(() =>
    normalizeCategory(location.state?.from)
  );

  useEffect(() => {
    if (location.state?.from) {
      setSelectedCategory(normalizeCategory(location.state.from));
    }
  }, [location.state?.from]);

  const activeItems = SERVICE_MENU_ITEMS.filter((item) => item.category === selectedCategory);
  const totalSelectedPrice = selectedServices.reduce((sum, item) => sum + item.price, 0);
  const totalSelectedMins = selectedServices.reduce((sum, item) => sum + item.durationMins, 0);

  const handleBookPackage = (pkg) => {
    setServiceIds(pkg.serviceIds);
    navigate('/booking');
  };

  return (
    <div className="services desc">
      <Header />
      <main id="main-content" className="services_wrapper">
        <div className="services_wrapper_header service_desc" data-sc-spotlight>
          <h1 className="services_wrapper_header_subheadings" data-sc-in data-sc-stagger="70">
            <span>MOOD HAIR</span>
            <span>EXTENSIONS STUDIO</span>
            <span>FROM KES 850</span>
          </h1>
          <button
            type="button"
            className="services_wrapper_header_btn"
            onClick={() => navigate('/booking')}
          >
            Book Appointment
          </button>
        </div>

        {/* Prices & Categories */}
        <section
          className="services_wrapper_welcome service_prices_section"
          aria-labelledby="prices-heading"
          data-sc-in
          data-sc-stagger="55"
        >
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
            Select one or more treatments below to build your custom visit, then continue straight
            into your preferred specialist and time slot.
          </p>
        </section>

        {/* Interactive Price Breakdown */}
        <section className="services_wrapper_meet" aria-label={`${selectedCategory} price list`}>
          <div className="services_wrapper_meet_wrapper">
            <div className="member_wrapper menu_interactive_grid" data-sc-in data-sc-stagger="70">
              <div className="member">
                <div className="member_initials">
                  <span className="member_initials_name">Place Where</span>
                  <span className="member_initials_name">Your Health</span>
                  <span className="member_initials_name">And Beauty Starts</span>
                </div>
              </div>
              <div className="member" data-sc-tilt="5">
                <img
                  src={Meet}
                  alt="Mood studio stylist crafting a signature look"
                  width="640"
                  height="860"
                  loading="lazy"
                />
              </div>
              <div className="member">
                <ul className="services_quote_list sc-nums">
                  {activeItems.map((item) => {
                    const isPicked = selectedServiceIds.includes(item.id);
                    return (
                      <li
                        key={item.id}
                        className={`services_quote_list_l interactive_item${
                          isPicked ? ' is-picked' : ''
                        }`}
                      >
                        <div className="menu_item_copy">
                          <div className="menu_item_top">
                            <span className="menu_item_title">{item.name}</span>
                            <span className="price">KES {item.price.toLocaleString()}</span>
                          </div>
                          <p className="menu_item_desc">{item.description}</p>
                          <div className="menu_item_meta">
                            <span>{item.durationMins} mins</span>
                            <button
                              type="button"
                              aria-pressed={isPicked}
                              className={`menu_pick_btn${isPicked ? ' active' : ''}`}
                              onClick={() => toggleServiceId(item.id)}
                            >
                              {isPicked ? 'Selected' : '+ Select Treatment'}
                            </button>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
                <div className="consult_btns quote_cta">
                  <button
                    type="button"
                    data-sc-magnet="0.22"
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

        {/* Curated Sanctuary Packages */}
        <section className="menu_packages_section" aria-labelledby="packages-heading">
          <div className="sc-wrap">
            <h2 id="packages-heading" className="services_wrapper_welcome_heading">
              SIGNATURE PACKAGES
            </h2>
            <p className="menu_packages_lead">
              Bundled multi-suite rituals designed for unhurried half-day restoration and bridal
              preparations.
            </p>
            <div className="menu_packages_grid">
              {STUDIO_PACKAGES.map((pkg) => (
                <article key={pkg.id} className="menu_package_card">
                  <div className="menu_package_top">
                    <span className="menu_package_badge">{pkg.savings}</span>
                    <span className="menu_package_dur">{pkg.duration}</span>
                  </div>
                  <h3 className="menu_package_title">{pkg.title}</h3>
                  <p className="menu_package_price sc-nums">KES {pkg.price.toLocaleString()}</p>
                  <ul className="menu_package_list">
                    {pkg.includes.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    className="menu_package_btn"
                    onClick={() => handleBookPackage(pkg)}
                  >
                    Book This Package
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Studio Overview */}
        <section
          className="base_container"
          aria-labelledby="hair-at-mood-heading"
          data-sc-in
          data-sc-stagger="60"
        >
          <h2 id="hair-at-mood-heading" className="services_wrapper_welcome_heading">
            HAIR AT MOOD
          </h2>
          <p>
            Every service on the 14th Floor of GTC Building begins with a diagnostic scalp or skin
            check, complimentary Kenyan single-origin coffee or hibiscus infusion, and 3-hour
            validated basement parking. Private curtain-screened suites are available on request.
          </p>
        </section>

        {/* Sticky Ritual Selection Tray */}
        {selectedServices.length > 0 && (
          <aside className="ritual_sticky_tray sc-nums" aria-label="Selected treatments summary">
            <div className="ritual_sticky_info">
              <strong>
                {selectedServices.length}{' '}
                {selectedServices.length === 1 ? 'Treatment' : 'Treatments'} Selected
              </strong>
              <span>
                Approx. {totalSelectedMins} mins &middot; KES {totalSelectedPrice.toLocaleString()}
              </span>
            </div>
            <div className="ritual_sticky_actions">
              <button type="button" className="ritual_tray_clear" onClick={clearSuites}>
                Clear
              </button>
              <button
                type="button"
                className="ritual_tray_book"
                onClick={() => navigate('/booking')}
              >
                Continue to Booking
              </button>
            </div>
          </aside>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default ServicesDesc;
