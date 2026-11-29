import React from 'react';
import { STUDIO_INFO } from '../../data/studioCatalog';
import { useBooking } from './BookingContext';

const toISODate = (dateObj: Date): string => {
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

const BookingDate: React.FC = () => {
  const { selectedDate, setSelectedDate, nextStep } = useBooking();
  const quickDates = getQuickDates();
  const minDate = quickDates[0].iso;

  return (
    <div className="step-panel">
      <div>
        <h2 className="step-heading">When are you coming?</h2>
        <p className="step-sub">
          Choose your preferred visit date at GTC Tower, Floor 14, Westlands.
        </p>
      </div>

      <div className="option-grid" role="group" aria-label="Quick date presets">
        {quickDates.map((preset) => (
          <button
            key={preset.label}
            type="button"
            aria-pressed={selectedDate === preset.iso}
            onClick={() => setSelectedDate(preset.iso)}
            className={`option-btn${selectedDate === preset.iso ? ' is-active' : ''}`}
          >
            <span>{preset.label}</span>
            <small className="tabular">{preset.iso}</small>
          </button>
        ))}
      </div>

      <div className="field">
        <label htmlFor="booking-date">Appointment Date</label>
        <input
          type="date"
          name="date_when"
          id="booking-date"
          min={minDate}
          value={selectedDate}
          onChange={(event) => setSelectedDate(event.target.value)}
        />
      </div>

      <div className="atelier-card" style={{ padding: '1.25rem' }}>
        <p className="eyebrow" style={{ marginBottom: '0.5rem' }}>
          Studio Hours &amp; Complimentary Parking
        </p>
        <ul className="card-bullets">
          {STUDIO_INFO.hours.map((row) => (
            <li key={row.days}>
              <strong>{row.days}:</strong> {row.hours}
            </li>
          ))}
        </ul>
      </div>

      <div>
        <button type="button" className="btn-primary" onClick={nextStep}>
          Continue
        </button>
      </div>
    </div>
  );
};

export default BookingDate;
