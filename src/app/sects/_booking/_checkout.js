import { useState } from 'react';
import { useBooking } from './BookingContext';

const Checkout = () => {
  const { guests, selectedDate, selectedTime, totalAmount } = useBooking();
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const handleCheckoutSubmit = (event) => {
    event.preventDefault();
    setBookingConfirmed(true);
  };

  const formattedDate = selectedDate || 'your selected date';

  return (
    <div className="checkout">
      <div className="people_wrapper">
        <h2 className="people_wrapper_heading">Checkout Details</h2>
        <p className="people_wrapper_p">
          Total for {guests} {guests === 1 ? 'guest' : 'guests'} on{' '}
          <strong>
            {formattedDate} at {selectedTime}:{' '}
            <span>KES {totalAmount.toLocaleString()}</span>
          </strong>
        </p>

        <form onSubmit={handleCheckoutSubmit} className="checkout_form">
          <div className="form_details">
            <div className="form_details_grid_cont">
              <div className="form_details_container">
                <label htmlFor="checkout-first-name" className="form_details_container_label">
                  First Name
                </label>
                <input
                  type="text"
                  id="checkout-first-name"
                  name="firstName"
                  autoComplete="given-name"
                  required
                  className="form_details_container_input"
                />
              </div>
              <div className="form_details_container">
                <label htmlFor="checkout-last-name" className="form_details_container_label">
                  Last Name
                </label>
                <input
                  type="text"
                  id="checkout-last-name"
                  name="lastName"
                  autoComplete="family-name"
                  required
                  className="form_details_container_input"
                />
              </div>
            </div>

            <div className="form_details_grid_cont">
              <div className="form_details_container">
                <label htmlFor="checkout-email" className="form_details_container_label">
                  Email Address
                </label>
                <input
                  type="email"
                  id="checkout-email"
                  name="email"
                  autoComplete="email"
                  inputMode="email"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  required
                  className="form_details_container_input"
                />
              </div>
              <div className="form_details_container">
                <label htmlFor="checkout-phone" className="form_details_container_label">
                  Mobile Number
                </label>
                <input
                  type="tel"
                  id="checkout-phone"
                  name="phone"
                  autoComplete="tel"
                  inputMode="tel"
                  required
                  className="form_details_container_input"
                />
              </div>
            </div>

            <div className="form_details_container">
              <label htmlFor="checkout-promo" className="form_details_container_label">
                Promo Code / Discount (optional)
              </label>
              <input
                type="text"
                id="checkout-promo"
                name="promoCode"
                autoCorrect="off"
                autoCapitalize="characters"
                spellCheck={false}
                className="form_details_container_input"
              />
            </div>

            <div className="form_details_container checkbox_row">
              <input
                type="checkbox"
                id="checkout-sms-reminders"
                name="smsReminders"
                defaultChecked
                className="form_details_container_checkbox"
              />
              <label htmlFor="checkout-sms-reminders" className="form_details_container_label">
                Send me SMS &amp; email appointment reminders
              </label>
            </div>

            <div className="form_details_container checkbox_row">
              <input
                type="checkbox"
                id="checkout-cancellation-policy"
                name="acceptPolicy"
                required
                className="form_details_container_checkbox"
              />
              <label
                htmlFor="checkout-cancellation-policy"
                className="form_details_container_label"
              >
                I agree to the studio booking &amp; 24-hour rescheduling policy
              </label>
            </div>
          </div>

          <button type="submit" className="button_next">
            Confirm Booking (KES {totalAmount.toLocaleString()})
          </button>

          {bookingConfirmed && (
            <p className="booking_confirmation" role="status">
              Your appointment request for {formattedDate} at {selectedTime} has been received! Check
              your email for confirmation details.
            </p>
          )}
        </form>
      </div>
    </div>
  );
};

export default Checkout;
