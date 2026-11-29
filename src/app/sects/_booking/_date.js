import { useBooking } from './BookingContext';

const BookingDate = () => {
  const { selectedDate, setSelectedDate, selectedTime, setSelectedTime, nextStep } = useBooking();

  return (
    <div className="date">
      <div className="people_wrapper">
        <h2 className="people_wrapper_heading">When are you coming?</h2>
        <p className="people_wrapper_p">
          Choose your preferred visit date and arrival window at our GTC Westlands studio.
        </p>
        <div className="people_wrapper_input">
          <div className="people_wrapper_input_wrapper">
            <span className="people_wrapper_input_wrapper_span">
              <label htmlFor="booking-date" className="visually-hidden">
                Appointment date
              </label>
              <input
                type="date"
                name="date_when"
                id="booking-date"
                value={selectedDate}
                onChange={(event) => setSelectedDate(event.target.value)}
              />
            </span>
          </div>
          <div className="people_wrapper_input_wrapper">
            <span className="people_wrapper_input_wrapper_span">
              <label htmlFor="booking-time" className="visually-hidden">
                Preferred arrival time
              </label>
              <input
                type="time"
                name="time_when"
                id="booking-time"
                value={selectedTime}
                onChange={(event) => setSelectedTime(event.target.value)}
              />
            </span>
          </div>
        </div>
        <button type="button" className="button_next" onClick={nextStep}>
          Continue
        </button>
      </div>
    </div>
  );
};

export default BookingDate;
