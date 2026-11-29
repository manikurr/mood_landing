import { useState } from 'react';
import { PROMO_CODES, useBooking } from './BookingContext';

const buildICSContent = ({ refCode, dateStr, timeStr, durationMins, summaryText }) => {
  const baseDate = dateStr ? dateStr.replace(/-/g, '') : '20261205';
  const [hh, mm] = (timeStr || '10:00').split(':').map(Number);
  const startStamp = `${baseDate}T${String(hh).padStart(2, '0')}${String(mm).padStart(2, '0')}00`;
  const endTotal = hh * 60 + mm + durationMins;
  const endH = Math.floor(endTotal / 60) % 24;
  const endM = endTotal % 60;
  const endStamp = `${baseDate}T${String(endH).padStart(2, '0')}${String(endM).padStart(2, '0')}00`;

  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Mood Studio Nairobi//Booking//EN',
    'BEGIN:VEVENT',
    `UID:${refCode}@moodstudio.co.ke`,
    `DTSTART:${startStamp}`,
    `DTEND:${endStamp}`,
    `SUMMARY:Mood Studio Appointment (${refCode})`,
    'LOCATION:14th Floor\\, GTC Tower\\, Westlands\\, Nairobi',
    `DESCRIPTION:${summaryText}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
};

const Checkout = () => {
  const {
    guests,
    privateSuite,
    selectedServices,
    activeSpecialist,
    selectedDate,
    selectedTime,
    totalDurationMins,
    discountAmount,
    totalAmount,
    appliedPromoCode,
    setAppliedPromoCode,
    setActiveTab,
  } = useBooking();

  const [promoInput, setPromoInput] = useState(appliedPromoCode || '');
  const [promoFeedback, setPromoFeedback] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('mpesa-studio');
  const [bookingReceipt, setBookingReceipt] = useState(null);

  const formattedDate = selectedDate || 'your selected date';

  const handleApplyPromo = () => {
    const normalized = promoInput.trim().toUpperCase();
    if (!normalized) {
      setAppliedPromoCode('');
      setPromoFeedback('');
      return;
    }
    const promo = PROMO_CODES[normalized];
    if (!promo) {
      setAppliedPromoCode('');
      setPromoFeedback('Code not recognized. Try FIRSTMOOD (10% off) or BRIDAL15 (3+ guests).');
      return;
    }
    if (guests < promo.minGuests) {
      setAppliedPromoCode('');
      setPromoFeedback(`${promo.code} requires at least ${promo.minGuests} guests.`);
      return;
    }
    setAppliedPromoCode(promo.code);
    setPromoFeedback(`Applied: ${promo.label}`);
  };

  const handleCheckoutSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const refCode = `MOOD-${String(Math.floor(1000 + Math.random() * 9000))}`;
    setBookingReceipt({
      refCode,
      firstName: formData.get('firstName') || 'Guest',
      lastName: formData.get('lastName') || '',
      email: formData.get('email') || '',
      phone: formData.get('phone') || '',
      notes: formData.get('notes') || '',
      paymentMethod,
    });
  };

  const handleDownloadCalendar = () => {
    if (!bookingReceipt) return;
    const summaryText =
      selectedServices.length > 0
        ? selectedServices.map((s) => s.name).join(', ')
        : 'Consultation & Signature Styling';
    const ics = buildICSContent({
      refCode: bookingReceipt.refCode,
      dateStr: selectedDate,
      timeStr: selectedTime,
      durationMins: totalDurationMins,
      summaryText: `${summaryText} with ${activeSpecialist.name}. Total: KES ${totalAmount.toLocaleString()}`,
    });
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${bookingReceipt.refCode}.ics`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  if (bookingReceipt) {
    return (
      <div className="checkout">
        <div className="people_wrapper">
          <div className="booking_pass_card sc-nums" role="status">
            <span className="booking_pass_kicker">Reservation Confirmed &middot; GTC Floor 14</span>
            <h2 className="people_wrapper_heading">We look forward to hosting you, {bookingReceipt.firstName}.</h2>
            <p className="booking_pass_ref">
              Booking Reference: <strong>{bookingReceipt.refCode}</strong>
            </p>
            <div className="booking_pass_details">
              <p>
                <span>Date &amp; Time</span>
                <strong>
                  {formattedDate} at {selectedTime} ({totalDurationMins} mins)
                </strong>
              </p>
              <p>
                <span>Specialist</span>
                <strong>{activeSpecialist.name}</strong>
              </p>
              <p>
                <span>Party &amp; Suite</span>
                <strong>
                  {guests} {guests === 1 ? 'Guest' : 'Guests'}
                  {privateSuite ? ' (Private Screened Suite Reserved)' : ''}
                </strong>
              </p>
              <p>
                <span>Payment Preference</span>
                <strong>
                  {bookingReceipt.paymentMethod === 'mpesa-stk'
                    ? 'M-Pesa Express Prompt on Arrival'
                    : bookingReceipt.paymentMethod === 'corporate'
                    ? 'Corporate / Bridal Invoice'
                    : 'M-Pesa or Card at Studio Concierge'}
                </strong>
              </p>
              <p className="booking_pass_total">
                <span>Total Due at Studio</span>
                <strong>KES {totalAmount.toLocaleString()}</strong>
              </p>
            </div>
            <p className="booking_pass_parking">
              Present reference <strong>{bookingReceipt.refCode}</strong> at our reception for 3-hour
              validated parking on GTC Basement Level B2. Confirmation sent to{' '}
              <strong>{bookingReceipt.email}</strong>.
            </p>
            <div className="booking_pass_actions">
              <button
                type="button"
                className="button_next"
                onClick={handleDownloadCalendar}
              >
                Download Calendar Invite (.ics)
              </button>
              <button
                type="button"
                className="booking_secondary_btn"
                onClick={() => {
                  setBookingReceipt(null);
                  setActiveTab(0);
                }}
              >
                Modify or Book Another Visit
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout">
      <div className="people_wrapper">
        <h2 className="people_wrapper_heading">Checkout Details</h2>
        <p className="people_wrapper_p sc-nums">
          Total for {guests} {guests === 1 ? 'guest' : 'guests'} on{' '}
          <strong>
            {formattedDate} at {selectedTime}:{' '}
            <span>KES {totalAmount.toLocaleString()}</span>
          </strong>
          {discountAmount > 0 && ` (Saved KES ${discountAmount.toLocaleString()})`}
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
                  Mobile Number (M-Pesa / WhatsApp)
                </label>
                <input
                  type="tel"
                  id="checkout-phone"
                  name="phone"
                  autoComplete="tel"
                  inputMode="tel"
                  placeholder="+254 7XX XXX XXX"
                  required
                  className="form_details_container_input"
                />
              </div>
            </div>

            {/* Working Promo Code Input */}
            <div className="form_details_container">
              <label htmlFor="checkout-promo" className="form_details_container_label">
                Promo Code / Privilege (try FIRSTMOOD)
              </label>
              <div className="promo_input_row">
                <input
                  type="text"
                  id="checkout-promo"
                  name="promoCode"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  autoCorrect="off"
                  autoCapitalize="characters"
                  spellCheck={false}
                  className="form_details_container_input"
                />
                <button
                  type="button"
                  className="promo_apply_btn"
                  onClick={handleApplyPromo}
                >
                  Apply
                </button>
              </div>
              {promoFeedback && (
                <p className="promo_feedback" role="status">
                  {promoFeedback}
                </p>
              )}
            </div>

            {/* Payment Preference (Radio group per forms accessibility matrix) */}
            <fieldset className="checkout_payment_fieldset">
              <legend className="form_details_container_label">
                Studio Payment Preference (No upfront charge today)
              </legend>
              <label className="payment_radio_option">
                <input
                  type="radio"
                  name="paymentPreference"
                  value="mpesa-studio"
                  checked={paymentMethod === 'mpesa-studio'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                <span>M-Pesa Buy Goods or Card at Studio Reception</span>
              </label>
              <label className="payment_radio_option">
                <input
                  type="radio"
                  name="paymentPreference"
                  value="mpesa-stk"
                  checked={paymentMethod === 'mpesa-stk'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                <span>Send M-Pesa Express Prompt upon Check-In</span>
              </label>
              <label className="payment_radio_option">
                <input
                  type="radio"
                  name="paymentPreference"
                  value="corporate"
                  checked={paymentMethod === 'corporate'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                <span>Corporate Wellness / Bridal Suite Account</span>
              </label>
            </fieldset>

            {/* Hair Texture / Allergy / Concierge Notes */}
            <div className="form_details_container">
              <label htmlFor="checkout-notes" className="form_details_container_label">
                Texture, Sensitivity, or Beverage Notes (optional)
              </label>
              <textarea
                id="checkout-notes"
                name="notes"
                rows={2}
                placeholder="e.g. Sensitive scalp, previous henna/color history, iced hibiscus tea on arrival"
                className="form_details_container_textarea"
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
                Send me WhatsApp &amp; SMS appointment reminders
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
                I agree to the 24-hour rescheduling &amp; 15-minute grace window policy
              </label>
            </div>
          </div>

          <button type="submit" className="button_next sc-nums">
            Confirm Booking (KES {totalAmount.toLocaleString()})
          </button>
        </form>
      </div>
    </div>
  );
};

export default Checkout;
