import React from 'react';
import { SERVICE_MENU_ITEMS, STUDIO_SPECIALISTS } from '../../data/studioCatalog';
import { useBooking } from './BookingContext';

const MIN_GUESTS = 1;
const MAX_GUESTS = 10;

const FEATURED_BOOKING_SERVICES = [
  'signature-silk-press',
  'precision-cut',
  'full-balayage-gloss',
  'olaplex-bond-repair',
  'gel-builder-manicure',
  'luxury-spa-pedicure',
  'radiance-glow-facial',
  'executive-skin-fade',
];

const People: React.FC = () => {
  const {
    guests,
    setGuests,
    privateSuite,
    setPrivateSuite,
    selectedServiceIds,
    toggleServiceId,
    preferredSpecialistId,
    setPreferredSpecialistId,
    nextStep,
  } = useBooking();

  const quickServices = SERVICE_MENU_ITEMS.filter((item) =>
    FEATURED_BOOKING_SERVICES.includes(item.id)
  );

  return (
    <div className="step-panel">
      <div>
        <h2 className="step-heading">How many people?</h2>
        <p className="step-sub">
          Choose your party size, tailor your treatments, and select your preferred Mood Studio
          specialist.
        </p>
      </div>

      <div>
        <div className="guest-stepper tabular" role="group" aria-label="Number of people">
          <span style={{ fontSize: '0.74rem', letterSpacing: '0.14em', textTransform: 'uppercase' }}>
            People
          </span>
          <button
            type="button"
            onClick={() => setGuests((prev) => Math.max(MIN_GUESTS, prev - 1))}
            aria-label="Decrease number of people"
            disabled={guests <= MIN_GUESTS}
          >
            &minus;
          </button>
          <strong aria-live="polite">{guests}</strong>
          <button
            type="button"
            onClick={() => setGuests((prev) => Math.min(MAX_GUESTS, prev + 1))}
            aria-label="Increase number of people"
            disabled={guests >= MAX_GUESTS}
          >
            +
          </button>
        </div>
      </div>

      <div>
        <p className="eyebrow">Select Treatments (optional or customize at studio)</p>
        <div className="option-grid" role="group" aria-label="Popular treatments">
          {quickServices.map((srv) => {
            const active = selectedServiceIds.includes(srv.id);
            return (
              <button
                key={srv.id}
                type="button"
                aria-pressed={active}
                onClick={() => toggleServiceId(srv.id)}
                className={`option-btn${active ? ' is-active' : ''}`}
              >
                <span>{srv.name}</span>
                <strong>KES {srv.price.toLocaleString()}</strong>
              </button>
            );
          })}
        </div>
      </div>

      <div className="field">
        <label htmlFor="booking-specialist">Preferred Senior Specialist</label>
        <select
          id="booking-specialist"
          name="specialist"
          value={preferredSpecialistId}
          onChange={(e) => setPreferredSpecialistId(e.target.value)}
        >
          {STUDIO_SPECIALISTS.map((sp) => (
            <option key={sp.id} value={sp.id}>
              {sp.name} ({sp.role})
            </option>
          ))}
        </select>
      </div>

      <label className="checkbox-row" htmlFor="booking-private-suite">
        <input
          type="checkbox"
          id="booking-private-suite"
          checked={privateSuite}
          onChange={(e) => setPrivateSuite(e.target.checked)}
        />
        <span>Reserve our complimentary private curtain-screened / hijab-friendly suite</span>
      </label>

      <div>
        <button type="button" className="btn-primary" onClick={nextStep}>
          Continue
        </button>
      </div>
    </div>
  );
};

export default People;
