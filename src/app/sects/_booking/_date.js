import { STUDIO_INFO } from '../../data/studioCatalog';
import { useBooking } from './BookingContext';

const toISODate = (dateObj) => {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, '0');
  const d = String(dateObj.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
};

const getQuickDates = () => {
  const now = new Date();
  const tomorrow = new Date(now);
  tomorrow.setDate(now.getDate() + 1);

  const saturday = new Date(now);
  const daysUntilSat = (6 - now.getDay() + 7) % 7 || 7;
  saturday.setDate(now.getDate() + daysUntilSat);

  return [
    { label: 'Today', iso: toISODate(now) },
    { label: 'Tomorrow', iso: toISODate(tomorrow) },
    { label: 'Upcoming Saturday', iso: toISODate(saturday) },
  ];
};

const BookingDate = () => {
  const { selectedDate, setSelectedDate, nextStep } = useBooking();
  const quickDates = getQuickDates();
  const minDate = quickDates[0].iso;

  return (
    <div className="date">
      <div className="people_wrapper">
        <h2 className="people_wrapper_heading">When are you coming?</h2>
        <p className="people_wrapper_p">
          Choose your preferred visit date at GTC Tower, Floor 14, Westlands.
        </p>

        <div className="booking_quick_dates" role="group" aria-label="Quick date presets">
          {quickDates.map((preset) => (
            <button
              key={preset.label}
              type="button"
              aria-pressed={selectedDate === preset.iso}
              onClick={() => setSelectedDate(preset.iso)}
              className={`booking_quick_date_btn${selectedDate === preset.iso ? ' active' : ''}`}
            >
              <span>{preset.label}</span>
              <small>{preset.iso}</small>
            </button>
          ))}
        </div>

        <div className="people_wrapper_input single_date_grid">
          <div className="people_wrapper_input_wrapper">
            <span className="people_wrapper_input_wrapper_span">
              <label htmlFor="booking-date" className="visually-hidden">
                Appointment date
              </label>
              <input
                type="date"
                name="date_when"
                id="booking-date"
                min={minDate}
                value={selectedDate}
                onChange={(event) => setSelectedDate(event.target.value)}
              />
            </span>
          </div>
        </div>

        <div className="booking_hours_card">
          <strong>Studio Hours &amp; Complimentary Parking</strong>
          <ul>
            {STUDIO_INFO.hours.map((row) => (
              <li key={row.days}>
                <span>{row.days}</span>
                <span>{row.hours}</span>
              </li>
            ))}
          </ul>
        </div>

        <button type="button" className="button_next" onClick={nextStep}>
          Continue
        </button>
      </div>
    </div>
  );
};

export default BookingDate;
