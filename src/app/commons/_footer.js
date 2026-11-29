import { NavLink } from 'react-router-dom';
import svgService from '../../svg_service';
import { STUDIO_INFO } from '../data/studioCatalog';

const FOOTER_SERVICES = ['HAIR', 'NAILS', 'MAKEUP', 'SKIN', 'BARBER'];

const Footer = () => (
  <footer className="footer">
    <div className="footer_wrapper">
      <div className="footer_wrapper_container">
        <div className="footer_wrapper_container_cont">
          <span className="footer_wrapper_container_cont_name">
            m<span>o</span>
            <span>o</span>d
          </span>
          <ul className="footer_wrapper_container_cont_services_ul">
            {FOOTER_SERVICES.map((service) => (
              <li key={service} className="footer_wrapper_container_cont_services_ul_li">
                {service}
              </li>
            ))}
          </ul>
          <p className="footer_wrapper_container_cont_p">
            Fourteen floors above Westlands at GTC Tower: hair couture, BIAB nail architecture,
            dermal rituals, and executive barbering with 3-hour validated basement parking.
          </p>
        </div>

        <div className="footer_wrapper_container_cont">
          <div className="footer_wrapper_container_cont_address_icon">
            {svgService.locationPin}
          </div>
          <h2 className="footer_wrapper_container_cont_h6">SANCTUARY LOCATION</h2>
          <ul className="footer_wrapper_container_cont_address_ul">
            <li className="footer_wrapper_container_cont_address_ul_li">
              14<sup>th</sup> Floor, GTC Tower
            </li>
            <li className="footer_wrapper_container_cont_address_ul_li">
              Waiyaki Way &amp; Chiromo Lane
            </li>
            <li className="footer_wrapper_container_cont_address_ul_li">
              Westlands, Nairobi (Level B2 Parking)
            </li>
          </ul>
        </div>

        <div className="footer_wrapper_container_cont">
          <div className="footer_wrapper_container_cont_address_icon">
            {svgService.locationPin}
          </div>
          <h2 className="footer_wrapper_container_cont_h6">HOURS &amp; CONCIERGE</h2>
          <ul className="footer_wrapper_container_cont_address_ul">
            <li className="footer_wrapper_container_cont_address_ul_li">
              Mon - Sat: 9:00 AM - 8:00 PM
            </li>
            <li className="footer_wrapper_container_cont_address_ul_li">
              Sun &amp; Holidays: 10:00 AM - 6:00 PM
            </li>
            <li className="footer_wrapper_container_cont_address_ul_li">
              <a href={STUDIO_INFO.phoneHref} className="footer_link">
                {STUDIO_INFO.phone}
              </a>
            </li>
            <li className="footer_wrapper_container_cont_address_ul_li">
              <a href={STUDIO_INFO.emailHref} className="footer_link">
                {STUDIO_INFO.email}
              </a>
            </li>
          </ul>
        </div>

        <div className="footer_wrapper_container_cont">
          <div className="footer_wrapper_container_cont_address_icon">
            {svgService.arrowRight}
          </div>
          <h2 className="footer_wrapper_container_cont_h6">EXPLORE</h2>
          <ul className="footer_wrapper_container_cont_address_ul footer_nav_links">
            <li className="footer_wrapper_container_cont_address_ul_li">
              <NavLink to="/serve" className="footer_link">
                Service &amp; Price Menu
              </NavLink>
            </li>
            <li className="footer_wrapper_container_cont_address_ul_li">
              <NavLink to="/urban" className="footer_link">
                Packages &amp; Bridal Suites
              </NavLink>
            </li>
            <li className="footer_wrapper_container_cont_address_ul_li">
              <NavLink to="/about-us" className="footer_link">
                Meet Our Specialists &amp; FAQ
              </NavLink>
            </li>
            <li className="footer_wrapper_container_cont_address_ul_li">
              <NavLink to="/contact-us" className="footer_link">
                Directions &amp; Event Inquiry
              </NavLink>
            </li>
            <li className="footer_wrapper_container_cont_address_ul_li">
              <NavLink to="/booking" className="footer_link">
                Book Appointment
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
