import extrasImg from '../../../assets/img/extras.svg';
import { EXTRA_PRODUCTS, useBooking } from './BookingContext';

const Extras = () => {
  const { selectedExtras, toggleExtra, nextStep } = useBooking();

  return (
    <div className="extras">
      <div className="people_wrapper">
        <h2 className="people_wrapper_heading">Enhance your visit</h2>
        <p className="people_wrapper_p">
          You may like to add one of our signature products to your appointment.
        </p>

        <div className="extras_wrapper">
          {EXTRA_PRODUCTS.map((product) => {
            const isSelected = selectedExtras.includes(product.id);
            return (
              <button
                key={product.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => toggleExtra(product.id)}
                className={`extras_wrapper_extra${isSelected ? ' selected' : ''}`}
              >
                <div className="extras_wrapper_extra_thumbnail">
                  <img src={extrasImg} alt="" loading="lazy" />
                </div>
                <div className="extras_wrapper_extra_content">
                  <p className="extras_wrapper_extra_content_p">{product.name}</p>
                  <span className="extras_wrapper_extra_content_h2">
                    KES {product.price.toLocaleString()}.00
                  </span>
                  <p className="extras_wrapper_extra_content_p">{product.subtitle}</p>
                </div>
              </button>
            );
          })}
        </div>

        <button type="button" className="button_next" onClick={nextStep}>
          Continue
        </button>
      </div>
    </div>
  );
};

export default Extras;
