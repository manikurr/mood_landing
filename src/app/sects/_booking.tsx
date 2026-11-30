import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import Header from '../commons/_header';
import Footer from '../commons/_footer';
import { useRitual } from '../context/RitualContext';
import { STUDIO_SPECIALISTS } from '../data/studioCatalog';
import {
  BASE_SERVICE_RATE,
  BookingContext,
  BookingContextValue,
  EXTRA_PRODUCTS,
  PROMO_CODES,
} from './_booking/BookingContext';
import People from './_booking/_people';
import BookingDate from './_booking/_date';
import BookingTime from './_booking/_time';
import Extras from './_booking/_extras';
import Checkout from './_booking/_checkout';

import SalonPhoto from '../../assets/img/webp/booking-salon-lounge.webp';

const TOTAL_STEPS = 5;
const STEP_LABELS = ['People', 'Date', 'Time', 'Extras', 'Checkout'] as const;

const Booking: React.FC = () => {
  const navigate = useNavigate();
  const {
    selectedServiceIds,
    selectedServices,
    toggleServiceId,
    preferredSpecialistId,
    setPreferredSpecialistId,
  } = useRitual();

  const [activeTab, setActiveTab] = useState(0);
  const [guests, setGuests] = useState(1);
  const [privateSuite, setPrivateSuite] = useState(false);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('10:00');
  const [selectedExtras, setSelectedExtras] = useState<string[]>([]);
  const [appliedPromoCode, setAppliedPromoCode] = useState('');

  const toggleExtra = (extraId: string) => {
    setSelectedExtras((prev) =>
      prev.includes(extraId) ? prev.filter((id) => id !== extraId) : [...prev, extraId]
    );
  };

  const activeSpecialist = useMemo(
    () =>
      STUDIO_SPECIALISTS.find((s) => s.id === preferredSpecialistId) || STUDIO_SPECIALISTS[0],
    [preferredSpecialistId]
  );

  const totalDurationMins = useMemo(() => {
    if (selectedServices.length === 0) return 60;
    const baseMins = selectedServices.reduce((sum, item) => sum + item.durationMins, 0);
    const basaltAdded = selectedExtras.includes('scalp-neck-melt') ? 15 : 0;
    return baseMins + basaltAdded;
  }, [selectedServices, selectedExtras]);

  const subtotalAmount = useMemo(() => {
    const perGuestRate =
      selectedServices.length > 0
        ? selectedServices.reduce((sum, item) => sum + item.price, 0)
        : BASE_SERVICE_RATE;
    const extrasSum = EXTRA_PRODUCTS.filter((item) => selectedExtras.includes(item.id)).reduce(
      (sum, item) => sum + item.price,
      0
    );
    return guests * perGuestRate + extrasSum;
  }, [guests, selectedServices, selectedExtras]);

  const discountAmount = useMemo(() => {
    if (!appliedPromoCode) return 0;
    const promo = PROMO_CODES[appliedPromoCode];
    if (!promo || guests < promo.minGuests) return 0;
    return Math.round((subtotalAmount * promo.discountPercent) / 100);
  }, [appliedPromoCode, guests, subtotalAmount]);

  const totalAmount = Math.max(0, subtotalAmount - discountAmount);

  const nextStep = () => {
    setActiveTab((prev) => Math.min(prev + 1, TOTAL_STEPS - 1));
  };

  const handleBack = () => {
    if (activeTab > 0) {
      setActiveTab((prev) => prev - 1);
    } else {
      navigate('/');
    }
  };

  const contextValue = useMemo<BookingContextValue>(
    () => ({
      activeTab,
      setActiveTab,
      nextStep,
      guests,
      setGuests,
      privateSuite,
      setPrivateSuite,
      selectedServiceIds,
      selectedServices,
      toggleServiceId,
      preferredSpecialistId,
      setPreferredSpecialistId,
      activeSpecialist,
      selectedDate,
      setSelectedDate,
      selectedTime,
      setSelectedTime,
      selectedExtras,
      toggleExtra,
      totalDurationMins,
      subtotalAmount,
      discountAmount,
      totalAmount,
      appliedPromoCode,
      setAppliedPromoCode,
    }),
    [
      activeTab,
      guests,
      privateSuite,
      selectedServiceIds,
      selectedServices,
      toggleServiceId,
      preferredSpecialistId,
      setPreferredSpecialistId,
      activeSpecialist,
      selectedDate,
      selectedTime,
      selectedExtras,
      totalDurationMins,
      subtotalAmount,
      discountAmount,
      totalAmount,
      appliedPromoCode,
    ]
  );

  return (
    <BookingContext.Provider value={contextValue}>
      <Header />
      <main id="main-content" className="booking-page">
        <div className="booking-shell">
          {/* TOP BAR / BREADCRUMB */}
          <div className="booking-topbar">
            <div>
              <div className="booking-eyebrow">
                <span>14TH FLOOR &middot; GTC WESTLANDS</span>
                <span className="booking-eyebrow-rule" aria-hidden="true" />
              </div>
              <h1 className="booking-title">
                Reserve a <em className="booking-title-gold">Session</em>
              </h1>
              <p className="booking-subtitle">
                Choose your party size, tailor your treatments, and select your preferred specialist.
              </p>
            </div>
            <div className="booking-actions-top">
              <button type="button" className="btn-outline-dark" onClick={handleBack}>
                &larr; Back
              </button>
              <button
                type="button"
                className="btn-outline-dark"
                onClick={() => navigate('/serve')}
              >
                Price Menu
              </button>
            </div>
          </div>

          {/* STEPPER PROGRESS TRACK */}
          <div className="booking-stepper-track" role="tablist" aria-label="Booking steps">
            {STEP_LABELS.map((label, idx) => {
              const isCurrent = idx === activeTab;
              const isComplete = idx < activeTab;
              return (
                <React.Fragment key={label}>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isCurrent}
                    className={`stepper-node${isCurrent ? ' is-current' : ''}${
                      isComplete ? ' is-complete' : ''
                    }`}
                    onClick={() => setActiveTab(idx)}
                  >
                    <span className="stepper-circle">{isComplete ? '✓' : idx + 1}</span>
                    <span className="stepper-label">{label}</span>
                  </button>
                  {idx < STEP_LABELS.length - 1 && (
                    <div
                      className={`stepper-line${isComplete ? ' is-complete' : ''}`}
                      aria-hidden="true"
                    />
                  )}
                </React.Fragment>
              );
            })}
          </div>

          {/* MAIN TWO-COLUMN WORKBENCH */}
          <div className="booking-grid">
            <div className="booking-workbench">
              {activeTab === 0 && <People />}
              {activeTab === 1 && <BookingDate />}
              {activeTab === 2 && <BookingTime />}
              {activeTab === 3 && <Extras />}
              {activeTab === 4 && <Checkout />}
            </div>

            {/* STICKY SUMMARY SIDEBAR ("YOUR VISIT") */}
            <aside className="booking-summary-wrap" aria-label="Booking summary">
              <img
                src={SalonPhoto}
                alt="Mood Studio 14th floor styling lounge overlooking Westlands"
                className="booking-salon-photo"
                width={540}
                height={296}
                loading="lazy"
              />

              <div className="booking-summary-card">
                <h2 className="summary-heading">Your Visit</h2>

                {/* SELECTED TREATMENTS LIST */}
                <div className="summary-selected-list">
                  {selectedServices.length > 0 ? (
                    selectedServices.map((srv) => (
                      <div key={srv.id} className="summary-selected-item">
                        <span className="summary-item-name">{srv.name}</span>
                        <span className="summary-item-price">KES {srv.price.toLocaleString()}</span>
                        <button
                          type="button"
                          className="summary-item-remove"
                          onClick={() => toggleServiceId(srv.id)}
                          aria-label={`Remove ${srv.name}`}
                        >
                          &times;
                        </button>
                      </div>
                    ))
                  ) : (
                    <div className="summary-selected-item summary-selected-item--default">
                      <span className="summary-item-name">
                        Standard Consultation &amp; Styling Session
                      </span>
                      <span className="summary-item-price">
                        KES {BASE_SERVICE_RATE.toLocaleString()}
                      </span>
                    </div>
                  )}
                </div>

                {/* METADATA ROWS */}
                <div className="summary-meta-block">
                  <div className="summary-meta-row">
                    <span className="summary-meta-label">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                        <circle cx="12" cy="7" r="4" />
                      </svg>
                      Guests
                    </span>
                    <strong className="summary-meta-val">
                      {guests} {privateSuite ? '(Private Suite)' : ''}
                    </strong>
                  </div>

                  <div className="summary-meta-row">
                    <span className="summary-meta-label">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                        <line x1="16" y1="2" x2="16" y2="6" />
                        <line x1="8" y1="2" x2="8" y2="6" />
                        <line x1="3" y1="10" x2="21" y2="10" />
                      </svg>
                      Date
                    </span>
                    <strong className="summary-meta-val">{selectedDate || 'Select date'}</strong>
                  </div>

                  <div className="summary-meta-row">
                    <span className="summary-meta-label">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <circle cx="12" cy="12" r="10" />
                        <polyline points="12 6 12 12 16 14" />
                      </svg>
                      Time &amp; Duration
                    </span>
                    <strong className="summary-meta-val">
                      {selectedTime} ({totalDurationMins}m)
                    </strong>
                  </div>

                  {discountAmount > 0 && (
                    <div className="summary-meta-row summary-meta-row--promo">
                      <span className="summary-meta-label">Promo ({appliedPromoCode})</span>
                      <strong className="summary-meta-val text-emerald-700">
                        -KES {discountAmount.toLocaleString()}
                      </strong>
                    </div>
                  )}
                </div>

                {/* ESTIMATED TOTAL ROW */}
                <div className="summary-total-pill">
                  <span className="summary-total-label">Estimated Total</span>
                  <span className="summary-total-amount">KES {totalAmount.toLocaleString()}</span>
                </div>

                {/* PRIMARY CTA */}
                <button
                  type="button"
                  className="btn-pill-dark btn-continue-booking"
                  onClick={nextStep}
                >
                  <span>
                    {activeTab === TOTAL_STEPS - 1 ? 'Complete Booking' : 'Continue to Booking'}
                  </span>
                  <span className="btn-pill-arrow" aria-hidden="true">
                    &rarr;
                  </span>
                </button>
              </div>
            </aside>
          </div>

          {/* BOTTOM TRUST RAIL */}
          <div className="booking-trust-rail" aria-label="Sanctuary trust signals">
            <div className="trust-rail-item">
              <span className="trust-rail-icon" aria-hidden="true">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M6 3h12l4 7-10 11L2 10l4-7z" />
                  <path d="M2 10h20" />
                  <path d="M10 3l-2 7 4 11 4-11-2-7" />
                </svg>
              </span>
              <span>Luxury Experience</span>
            </div>

            <div className="trust-rail-divider" aria-hidden="true" />

            <div className="trust-rail-item">
              <span className="trust-rail-icon" aria-hidden="true">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 3c-1.8 3.5-2.8 7-2 11 1.2-2.5 3-4 4-4s2.8 1.5 4 4c.8-4-.2-7.5-2-11-1.2-2-2.8-2-4 0z" />
                  <path d="M10 14c-2.5-3-6-3.5-7.5-.5-1 2 0 5 4 6 2 .5 4 0 5.5-1.5" />
                  <path d="M14 14c2.5-3 6-3.5 7.5-.5 1 2 0 5-4 6-2 .5-4 0-5.5-1.5" />
                  <path d="M6.5 19.5c2.5 1.5 5 1.5 5.5 1.5s3 0 5.5-1.5" />
                </svg>
              </span>
              <span>Expert Care</span>
            </div>

            <div className="trust-rail-divider" aria-hidden="true" />

            <div className="trust-rail-item">
              <span className="trust-rail-icon" aria-hidden="true">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <path d="M9 12l2 2 4-4" />
                </svg>
              </span>
              <span>Premium Products</span>
            </div>

            <div className="trust-rail-divider" aria-hidden="true" />

            <div className="trust-rail-item">
              <span className="trust-rail-icon" aria-hidden="true">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </span>
              <span>Trusted by Thousands</span>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </BookingContext.Provider>
  );
};

export default Booking;
