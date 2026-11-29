import React from 'react';
import { useBooking } from './BookingContext';

const WEEKDAY_SLOTS = [
  '09:00',
  '10:00',
  '11:30',
  '13:00',
  '14:30',
  '16:00',
  '17:30',
  '19:00',
];

const SUNDAY_SLOTS = ['10:00', '11:30', '13:00', '14:30', '16:00', '17:00'];

const computeEndTime = (startHHMM: string, durationMins: number): string => {
  const parts = (startHHMM || '10:00').split(':').map(Number);
  const totalMins = parts[0] * 60 + parts[1] + durationMins;
  const endH = Math.floor(totalMins / 60) % 24;
  const endM = totalMins % 60;
  return `${String(endH).padStart(2, '0')}:${String(endM).padStart(2, '0')}`;
};

const BookingTime: React.FC = () => {
  const { selectedDate, selectedTime, setSelectedTime, totalDurationMins, nextStep } =
    useBooking();

  const isSunday = selectedDate ? new Date(`${selectedDate}T12:00:00`).getDay() === 0 : false;
  const slots = isSunday ? SUNDAY_SLOTS : WEEKDAY_SLOTS;
  const finishTime = computeEndTime(selectedTime, totalDurationMins);

  return (
    <div className="step-panel">
      <div>
        <h2 className="step-heading">Select a time slot</h2>
        <p className="step-sub">
          {isSunday
            ? 'Sunday sanctuary hours (10:00 AM to 6:00 PM).'
            : 'Monday to Saturday studio hours (9:00 AM to 8:00 PM).'}{' '}
          Estimated completion around <strong>{finishTime}</strong> ({totalDurationMins} mins).
        </p>
      </div>

      <div className="slot-grid tabular" role="group" aria-label="Available appointment times">
        {slots.map((slot) => {
          const isSelected = selectedTime === slot;
          return (
            <button
              key={slot}
              type="button"
              aria-pressed={isSelected}
              className={`slot-btn${isSelected ? ' is-active' : ''}`}
              onClick={() => setSelectedTime(slot)}
            >
              {slot}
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

export default BookingTime;
