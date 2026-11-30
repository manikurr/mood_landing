import React from 'react';
import { STUDIO_SPECIALISTS } from '../../data/studioCatalog';
import { useBooking } from './BookingContext';

import TreatPrecisionCut from '../../../assets/img/webp/treat-precision-cut.webp';
import TreatSilkPress from '../../../assets/img/webp/treat-silk-press.webp';
import TreatBalayage from '../../../assets/img/webp/treat-balayage.webp';
import TreatOlaplex from '../../../assets/img/webp/treat-olaplex.webp';
import TreatFade from '../../../assets/img/webp/treat-fade.webp';
import TreatFacial from '../../../assets/img/webp/treat-facial.webp';

const MIN_GUESTS = 1;
const MAX_GUESTS = 10;

interface FeaturedBookingTreatment {
  id: string;
  name: string;
  price: number;
  image: string;
}

const FEATURED_TREATMENTS: FeaturedBookingTreatment[] = [
  {
    id: 'precision-cut',
    name: 'Precision Cut & Silk Finish',
    price: 2500,
    image: TreatPrecisionCut,
  },
  {
    id: 'signature-silk-press',
    name: 'Signature Thermal Silk Press',
    price: 3000,
    image: TreatSilkPress,
  },
  {
    id: 'full-balayage-gloss',
    name: 'Dimensional Balayage & Olaplex Gloss',
    price: 6500,
    image: TreatBalayage,
  },
  {
    id: 'olaplex-bond-repair',
    name: 'Complete Olaplex Stand-Alone Bond Ritual',
    price: 4000,
    image: TreatOlaplex,
  },
  {
    id: 'executive-skin-fade',
    name: 'Executive Precision Fade & Wash',
    price: 1800,
    image: TreatFade,
  },
  {
    id: 'radiance-glow-facial',
    name: 'Vitamin C & Enzyme Radiance Facial',
    price: 4500,
    image: TreatFacial,
  },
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
  } = useBooking();

  return (
    <div className="step-panel">
      {/* ELEVATED PEOPLE CARD */}
      <div className="people-card">
        <h2 className="people-heading">How many people?</h2>
        <p className="people-sub">Perfect for you, your friends or your special someone.</p>

        <div className="people-stepper tabular" role="group" aria-label="Number of people">
          <button
            type="button"
            className="btn-stepper-round"
            onClick={() => setGuests((prev) => Math.max(MIN_GUESTS, prev - 1))}
            aria-label="Decrease number of people"
            disabled={guests <= MIN_GUESTS}
          >
            &minus;
          </button>
          <strong className="people-count" aria-live="polite">
            {guests}
          </strong>
          <button
            type="button"
            className="btn-stepper-round"
            onClick={() => setGuests((prev) => Math.min(MAX_GUESTS, prev + 1))}
            aria-label="Increase number of people"
            disabled={guests >= MAX_GUESTS}
          >
            +
          </button>
        </div>
      </div>

      {/* SELECT TREATMENTS GRID (OPTIONAL) */}
      <div className="treatments-section">
        <h3 className="treatments-heading">Select Treatments (Optional)</h3>
        <div className="treatments-grid" role="group" aria-label="Popular treatments">
          {FEATURED_TREATMENTS.map((srv) => {
            const active = selectedServiceIds.includes(srv.id);
            return (
              <div
                key={srv.id}
                className={`treatment-card${active ? ' is-active' : ''}`}
                onClick={() => toggleServiceId(srv.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggleServiceId(srv.id);
                  }
                }}
                aria-pressed={active}
              >
                <img
                  src={srv.image}
                  alt={srv.name}
                  className="treatment-thumb"
                  width={68}
                  height={50}
                  loading="lazy"
                />
                <div className="treatment-info">
                  <span className="treatment-name">{srv.name}</span>
                  <span className="treatment-price">KES {srv.price.toLocaleString()}</span>
                </div>
                <button
                  type="button"
                  className={`treatment-btn-toggle${active ? ' is-active' : ''}`}
                  aria-label={`${active ? 'Remove' : 'Add'} ${srv.name}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleServiceId(srv.id);
                  }}
                >
                  {active ? '✓' : '+'}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* SPECIALIST SELECTION */}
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

      {/* PRIVATE SUITE CHECKBOX */}
      <label className="checkbox-row" htmlFor="booking-private-suite">
        <input
          type="checkbox"
          id="booking-private-suite"
          checked={privateSuite}
          onChange={(e) => setPrivateSuite(e.target.checked)}
        />
        <span>Reserve our complimentary private curtain-screened / hijab-friendly suite</span>
      </label>
    </div>
  );
};

export default People;
