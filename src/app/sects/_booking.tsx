import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';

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

const TOTAL_STEPS = 5;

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
          <div className="booking-topbar">
            <div>
              <p className="eyebrow" style={{ marginBottom: '0.35rem' }}>
                14th Floor GTC Westlands
              </p>
              <h1 className="section-heading section-heading--light" style={{ margin: 0 }}>
                Reserve a <em>Session</em>
              </h1>
            </div>
            <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}>
              <button type="button" className="btn-outline" onClick={handleBack}>
                Back
              </button>
              <button type="button" className="btn-outline" onClick={() => navigate('/serve')}>
                Browse Full Service Menu
              </button>
            </div>
          </div>

          <div className="booking-grid">
            <div className="booking-workbench">
              <Tabs selectedIndex={activeTab} onSelect={(index) => setActiveTab(index)}>
                <TabList className="booking-tabs-list">
                  <Tab className="booking-tab" selectedClassName="is-selected">
                    People
                  </Tab>
                  <Tab className="booking-tab" selectedClassName="is-selected">
                    Date
                  </Tab>
                  <Tab className="booking-tab" selectedClassName="is-selected">
                    Time
                  </Tab>
                  <Tab className="booking-tab" selectedClassName="is-selected">
                    Extras
                  </Tab>
                  <Tab className="booking-tab" selectedClassName="is-selected">
                    Checkout
                  </Tab>
                </TabList>

                <TabPanel>
                  <People />
                </TabPanel>
                <TabPanel>
                  <BookingDate />
                </TabPanel>
                <TabPanel>
                  <BookingTime />
                </TabPanel>
                <TabPanel>
                  <Extras />
                </TabPanel>
                <TabPanel>
                  <Checkout />
                </TabPanel>
              </Tabs>
            </div>

            <aside className="booking-summary-card tabular" aria-label="Booking summary">
              <p className="eyebrow" style={{ margin: 0 }}>
                Live Session Brief
              </p>
              <h2 className="summary-heading">Your Visit</h2>

              <div>
                <p className="eyebrow" style={{ marginBottom: '0.5rem' }}>
                  Selected Treatments
                </p>
                {selectedServices.length > 0 ? (
                  <div className="summary-tags">
                    {selectedServices.map((srv) => (
                      <span key={srv.id} className="summary-tag">
                        {srv.name} (KES {srv.price.toLocaleString()})
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="body-dark-soft" style={{ fontSize: '0.86rem' }}>
                    Standard Consultation &amp; Styling Session (KES 3,500)
                  </p>
                )}
              </div>

              <p className="summary-line">
                <span>Specialist</span>
                <strong>{activeSpecialist.name}</strong>
              </p>
              <p className="summary-line">
                <span>Guests</span>
                <strong>
                  {guests} {privateSuite ? '(Private Suite)' : ''}
                </strong>
              </p>
              <p className="summary-line">
                <span>Date</span>
                <strong>{selectedDate || 'Select date'}</strong>
              </p>
              <p className="summary-line">
                <span>Time &amp; Duration</span>
                <strong>
                  {selectedTime} ({totalDurationMins}m)
                </strong>
              </p>
              {discountAmount > 0 && (
                <p className="summary-line">
                  <span>Promo ({appliedPromoCode})</span>
                  <strong>-KES {discountAmount.toLocaleString()}</strong>
                </p>
              )}
              <p className="summary-line summary-total">
                <span>Estimated Total</span>
                <strong>KES {totalAmount.toLocaleString()}</strong>
              </p>
            </aside>
          </div>
        </div>
      </main>
      <Footer />
    </BookingContext.Provider>
  );
};

export default Booking;
