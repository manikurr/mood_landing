import React, { useState } from 'react';
import { PROMO_CODES, useBooking } from './BookingContext';

interface BookingReceipt {
  refCode: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  notes: string;
  paymentMethod: string;
}

const buildICSContent = (
  refCode: string,
  dateStr: string,
  timeStr: string,
  durationMins: number,
  summaryText: string
): string => {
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

const Checkout: React.FC = () => {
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
  const [bookingReceipt, setBookingReceipt] = useState<BookingReceipt | null>(null);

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

  const handleCheckoutSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const refCode = `MOOD-${String(Math.floor(1000 + Math.random() * 9000))}`;
    setBookingReceipt({
      refCode,
      firstName: String(formData.get('firstName') || 'Guest'),
      lastName: String(formData.get('lastName') || ''),
      email: String(formData.get('email') || ''),
      phone: String(formData.get('phone') || ''),
      notes: String(formData.get('notes') || ''),
      paymentMethod,
    });
  };

  const handleDownloadCalendar = () => {
    if (!bookingReceipt) return;
    const summaryText =
      selectedServices.length > 0
        ? selectedServices.map((s) => s.name).join(', ')
        : 'Consultation & Signature Styling';
    const ics = buildICSContent(
      bookingReceipt.refCode,
      selectedDate,
      selectedTime,
      totalDurationMins,
      `${summaryText} with ${activeSpecialist.name}. Total: KES ${totalAmount.toLocaleString()}`
    );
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
      <div className="booking-pass tabular" role="status">
        <p className="eyebrow" style={{ margin: 0 }}>
          Reservation Confirmed &middot; GTC Floor 14
        </p>
        <h2 className="step-heading">
          We look forward to hosting you, {bookingReceipt.firstName}.
        </h2>
        <p className="step-sub">
          Booking Reference: <strong>{bookingReceipt.refCode}</strong>
        </p>
        <div>
          <p className="summary-line">
            <span>Date &amp; Time</span>
            <strong>
              {formattedDate} at {selectedTime} ({totalDurationMins} mins)
            </strong>
          </p>
          <p className="summary-line">
            <span>Specialist</span>
            <strong>{activeSpecialist.name}</strong>
          </p>
          <p className="summary-line">
            <span>Party &amp; Suite</span>
            <strong>
              {guests} {guests === 1 ? 'Guest' : 'Guests'}
              {privateSuite ? ' (Private Screened Suite)' : ''}
            </strong>
          </p>
          <p className="summary-line summary-total">
            <span>Total Due at Studio</span>
            <strong>KES {totalAmount.toLocaleString()}</strong>
          </p>
        </div>
        <p className="step-sub">
          Present reference <strong>{bookingReceipt.refCode}</strong> at reception for 3-hour
          validated parking on GTC Basement Level B2.
        </p>
        <div className="pass-actions">
          <button type="button" className="btn-primary" onClick={handleDownloadCalendar}>
            Download Calendar Invite (.ics)
          </button>
          <button
            type="button"
            className="btn-outline"
            onClick={() => {
              setBookingReceipt(null);
              setActiveTab(0);
            }}
          >
            Book Another Visit
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="step-panel">
      <div>
        <h2 className="step-heading">Checkout Details</h2>
        <p className="step-sub tabular">
          Total for {guests} {guests === 1 ? 'guest' : 'guests'} on{' '}
          <strong>
            {formattedDate} at {selectedTime}: KES {totalAmount.toLocaleString()}
          </strong>
          {discountAmount > 0 && ` (Saved KES ${discountAmount.toLocaleString()})`}
        </p>
      </div>

      <form onSubmit={handleCheckoutSubmit} className="luxury-form">
        <div className="form-row">
          <div className="field">
            <label htmlFor="checkout-first-name">First Name</label>
            <input
              type="text"
              id="checkout-first-name"
              name="firstName"
              autoComplete="given-name"
              required
            />
          </div>
          <div className="field">
            <label htmlFor="checkout-last-name">Last Name</label>
            <input
              type="text"
              id="checkout-last-name"
              name="lastName"
              autoComplete="family-name"
              required
            />
          </div>
        </div>

        <div className="form-row">
          <div className="field">
            <label htmlFor="checkout-email">Email Address</label>
            <input
              type="email"
              id="checkout-email"
              name="email"
              autoComplete="email"
              required
            />
          </div>
          <div className="field">
            <label htmlFor="checkout-phone">Mobile Number (M-Pesa / WhatsApp)</label>
            <input
              type="tel"
              id="checkout-phone"
              name="phone"
              autoComplete="tel"
              placeholder="+254 7XX XXX XXX"
              required
            />
          </div>
        </div>

        <div className="field">
          <label htmlFor="checkout-promo">Promo Code / Privilege (try FIRSTMOOD)</label>
          <div className="promo-row">
            <input
              type="text"
              id="checkout-promo"
              name="promoCode"
              value={promoInput}
              onChange={(e) => setPromoInput(e.target.value)}
            />
            <button type="button" className="btn-outline" onClick={handleApplyPromo}>
              Apply
            </button>
          </div>
          {promoFeedback && (
            <p className="form-status" role="status">
              {promoFeedback}
            </p>
          )}
        </div>

        <fieldset className="payment-group">
          <legend>Studio Payment Preference (No upfront charge today)</legend>
          <label className="radio-row">
            <input
              type="radio"
              name="paymentPreference"
              value="mpesa-studio"
              checked={paymentMethod === 'mpesa-studio'}
              onChange={(e) => setPaymentMethod(e.target.value)}
            />
            <span>M-Pesa Buy Goods or Card at Studio Reception</span>
          </label>
          <label className="radio-row">
            <input
              type="radio"
              name="paymentPreference"
              value="mpesa-stk"
              checked={paymentMethod === 'mpesa-stk'}
              onChange={(e) => setPaymentMethod(e.target.value)}
            />
            <span>Send M-Pesa Express Prompt upon Check-In</span>
          </label>
          <label className="radio-row">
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

        <div className="field">
          <label htmlFor="checkout-notes">Texture, Sensitivity, or Beverage Notes (optional)</label>
          <textarea
            id="checkout-notes"
            name="notes"
            rows={2}
            placeholder="e.g. Sensitive scalp, previous henna/color history, Kericho tea on arrival"
          />
        </div>

        <label className="checkbox-row" htmlFor="checkout-cancellation-policy">
          <input
            type="checkbox"
            id="checkout-cancellation-policy"
            name="acceptPolicy"
            required
          />
          <span>I agree to the 24-hour rescheduling &amp; 15-minute grace window policy</span>
        </label>

        <button type="submit" className="btn-primary btn-full tabular">
          Confirm Booking (KES {totalAmount.toLocaleString()})
        </button>
      </form>
    </div>
  );
};

export default Checkout;
