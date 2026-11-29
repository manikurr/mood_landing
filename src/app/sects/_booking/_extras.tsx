import React from 'react';
import { EXTRA_PRODUCTS, useBooking } from './BookingContext';

const Extras: React.FC = () => {
  const { selectedExtras, toggleExtra, nextStep } = useBooking();

  return (
    <div className="step-panel">
      <div>
        <h2 className="step-heading">Enhance your visit</h2>
        <p className="step-sub">
          Add an in-chair tension ritual, take-home Davines or Olaplex care, or complimentary GTC
          parking validation.
        </p>
      </div>

      <div className="option-grid tabular">
        {EXTRA_PRODUCTS.map((product) => {
          const isSelected = selectedExtras.includes(product.id);
          return (
            <button
              key={product.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => toggleExtra(product.id)}
              className={`option-btn${isSelected ? ' is-active' : ''}`}
            >
              <span>{product.name}</span>
              <strong>
                {product.price === 0
                  ? 'Complimentary'
                  : `KES ${product.price.toLocaleString()}.00`}
              </strong>
              <small>{product.subtitle}</small>
            </button>
          );
        })}
      </div>

      <div>
        <button type="button" className="btn-primary" onClick={nextStep}>
          Continue
        </button>
      </div>
    </div>
  );
};

export default Extras;
