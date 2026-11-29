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

const People = () => {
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

  const handleDecrement = () => {
    setGuests((prev) => Math.max(MIN_GUESTS, prev - 1));
  };

  const handleIncrement = () => {
    setGuests((prev) => Math.min(MAX_GUESTS, prev + 1));
  };

  return (
    <div className="people">
      <div className="people_wrapper">
        <h2 className="people_wrapper_heading">How many people?</h2>
        <p className="people_wrapper_p">
          Choose your party size, tailor your treatments, and select your preferred Mood Studio
          specialist.
        </p>

        <div className="people_wrapper_input">
          <div className="people_wrapper_input_wrapper" role="group" aria-label="Number of people">
            <span className="people_wrapper_input_wrapper_span">People</span>
            <span className="people_wrapper_input_wrapper_span">
              <button
                type="button"
                onClick={handleDecrement}
                aria-label="Decrease number of people"
                disabled={guests <= MIN_GUESTS}
              >
                &minus;
              </button>
            </span>
            <span className="people_wrapper_input_wrapper_span" aria-live="polite">
              {guests}
            </span>
            <span className="people_wrapper_input_wrapper_span">
              <button
                type="button"
                onClick={handleIncrement}
                aria-label="Increase number of people"
                disabled={guests >= MAX_GUESTS}
              >
                +
              </button>
            </span>
          </div>
        </div>

        {/* Treatment Selection Pills */}
        <div className="booking_step_block">
          <span className="booking_step_label">Select Treatments (optional or customize at studio)</span>
          <div className="booking_service_pills" role="group" aria-label="Popular treatments">
            {quickServices.map((srv) => {
              const active = selectedServiceIds.includes(srv.id);
              return (
                <button
                  key={srv.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => toggleServiceId(srv.id)}
                  className={`booking_service_pill${active ? ' active' : ''}`}
                >
                  <span>{srv.name}</span>
                  <strong>KES {srv.price.toLocaleString()}</strong>
                </button>
              );
            })}
          </div>
        </div>

        {/* Specialist Selector */}
        <div className="booking_step_block">
          <label htmlFor="booking-specialist" className="booking_step_label">
            Preferred Senior Specialist
          </label>
          <select
            id="booking-specialist"
            name="specialist"
            value={preferredSpecialistId}
            onChange={(e) => setPreferredSpecialistId(e.target.value)}
            className="booking_select_control"
          >
            {STUDIO_SPECIALISTS.map((sp) => (
              <option key={sp.id} value={sp.id}>
                {sp.name} ({sp.role})
              </option>
            ))}
          </select>
        </div>

        {/* Private Hijab-Friendly / VIP Screened Suite Toggle */}
        <div className="booking_private_toggle">
          <input
            type="checkbox"
            id="booking-private-suite"
            checked={privateSuite}
            onChange={(e) => setPrivateSuite(e.target.checked)}
          />
          <label htmlFor="booking-private-suite">
            Reserve our complimentary private curtain-screened / hijab-friendly suite
          </label>
        </div>

        <button type="button" className="button_next" onClick={nextStep}>
          Continue
        </button>
      </div>
    </div>
  );
};

export default People;
