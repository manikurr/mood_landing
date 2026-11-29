import { useBooking } from './BookingContext';

const TIME_SLOTS = [
  '09:00',
  '10:00',
  '11:30',
  '13:00',
  '14:30',
  '16:00',
  '17:30',
  '19:00',
];

const BookingTime = () => {
  const { selectedTime, setSelectedTime, nextStep } = useBooking();

  return (
    <div className="time">
      <div className="people_wrapper">
        <h2 className="people_wrapper_heading">Select a time slot</h2>
        <p className="people_wrapper_p">
          Pick an available stylist appointment slot for your session.
        </p>
        <div className="time_slots_grid" role="group" aria-label="Available appointment times">
          {TIME_SLOTS.map((slot) => {
            const isSelected = selectedTime === slot;
            return (
              <button
                key={slot}
                type="button"
                aria-pressed={isSelected}
                className={`time_slot_btn${isSelected ? ' active' : ''}`}
                onClick={() => setSelectedTime(slot)}
              >
                {slot}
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

export default BookingTime;
