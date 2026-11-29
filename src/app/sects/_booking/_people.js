import { useBooking } from './BookingContext';

const MIN_GUESTS = 1;
const MAX_GUESTS = 10;

const People = () => {
  const { guests, setGuests, nextStep } = useBooking();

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
          Select the number of guests joining your appointment so we can reserve dedicated stylists
          for your group.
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
        <button type="button" className="button_next" onClick={nextStep}>
          Continue
        </button>
      </div>
    </div>
  );
};

export default People;
