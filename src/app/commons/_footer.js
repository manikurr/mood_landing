import svgService from '../../svg_service';

const FOOTER_SERVICES = ['HAIR', 'NAILS', 'MAKEUP', 'SKIN', 'BARBER'];

const FOOTER_INFO_COLUMNS = [
  {
    id: 'westlands',
    heading: 'ADDRESS',
    lines: [
      <>
        14<sup>th</sup> Floor
      </>,
      'GTC Building',
      'Westlands, Nairobi',
    ],
  },
  {
    id: 'hours',
    heading: 'OPENING HOURS',
    lines: ['Mon – Sat: 9:00 AM – 8:00 PM', 'Sunday: 10:00 AM – 6:00 PM', 'Public Holidays: Open'],
  },
  {
    id: 'contact',
    heading: 'CONTACT',
    lines: ['+254 700 000 000', 'concierge@moodstudio.co.ke', 'Westlands, Nairobi'],
  },
];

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
            We offer a wide range of hair services that cater to the unique needs and preferences of
            every client.
          </p>
        </div>

        {FOOTER_INFO_COLUMNS.map((column) => (
          <div key={column.id} className="footer_wrapper_container_cont">
            <div className="footer_wrapper_container_cont_address_icon">
              {svgService.locationPin}
            </div>
            <h2 className="footer_wrapper_container_cont_h6">{column.heading}</h2>
            <ul className="footer_wrapper_container_cont_address_ul">
              {column.lines.map((line, index) => (
                <li
                  key={`${column.id}-${index}`}
                  className="footer_wrapper_container_cont_address_ul_li"
                >
                  {line}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </footer>
);

export default Footer;
