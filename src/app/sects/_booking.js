import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';

import { useRitual } from '../context/RitualContext';
import { STUDIO_SPECIALISTS } from '../data/studioCatalog';
import {
  BASE_SERVICE_RATE,
  BookingContext,
  EXTRA_PRODUCTS,
  PROMO_CODES,
} from './_booking/BookingContext';
import People from './_booking/_people';
import BookingDate from './_booking/_date';
import BookingTime from './_booking/_time';
import Extras from './_booking/_extras';
import Checkout from './_booking/_checkout';

const TOTAL_STEPS = 5;

const Booking = () => {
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
  const [selectedExtras, setSelectedExtras] = useState([]);
  const [appliedPromoCode, setAppliedPromoCode] = useState('');

  const toggleExtra = (extraId) => {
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

  const contextValue = useMemo(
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
      <main id="main-content" className="booking">
        <div className="booking_wrapper">
          <div className="booking_wrapper_container _booking">
            <div className="booking_header">
              <button type="button" className="booking_header_btn" onClick={handleBack}>
                BACK
              </button>
              <button
                type="button"
                className="booking_header_menu_link"
                onClick={() => navigate('/serve')}
              >
                Browse Full Service Menu
              </button>
              <h1 className="visually-hidden">Book Appointment at Mood Studio</h1>
            </div>
            <div className="_booking_tab_container" data-sc-in>
              <Tabs selectedIndex={activeTab} onSelect={(index) => setActiveTab(index)}>
                <TabList>
                  <Tab>People</Tab>
                  <Tab>Date</Tab>
                  <Tab>Time</Tab>
                  <Tab>Extras</Tab>
                  <Tab>Checkout</Tab>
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
          </div>

          <aside
            className="booking_wrapper_container _cart"
            data-sc-spotlight
            aria-label="Booking summary"
          >
            <div className="booking_summary_card sc-nums" data-sc-tilt="4">
              <h2 className="booking_summary_heading">Your Visit</h2>

              <div className="booking_summary_suites">
                <span className="booking_summary_suites_label">Selected Treatments</span>
                {selectedServices.length > 0 ? (
                  <div className="booking_summary_tags">
                    {selectedServices.map((srv) => (
                      <span key={srv.id} className="booking_summary_tag">
                        {srv.name} (KES {srv.price.toLocaleString()})
                      </span>
                    ))}
                  </div>
                ) : (
                  <span className="booking_summary_placeholder">
                    Standard Consultation &amp; Styling Session (KES 3,500)
                  </span>
                )}
              </div>

              <p className="booking_summary_line">
                <span>Specialist</span>
                <strong>{activeSpecialist.name}</strong>
              </p>
              <p className="booking_summary_line">
                <span>Guests</span>
                <strong>
                  {guests} {privateSuite ? '(Private Suite)' : ''}
                </strong>
              </p>
              <p className="booking_summary_line">
                <span>Date</span>
                <strong>{selectedDate || 'Select date'}</strong>
              </p>
              <p className="booking_summary_line">
                <span>Time &amp; Duration</span>
                <strong>
                  {selectedTime} ({totalDurationMins}m)
                </strong>
              </p>
              {discountAmount > 0 && (
                <p className="booking_summary_line booking_summary_discount">
                  <span>Promo ({appliedPromoCode})</span>
                  <strong>-KES {discountAmount.toLocaleString()}</strong>
                </p>
              )}
              <p className="booking_summary_line booking_summary_total">
                <span>Estimated Total</span>
                <strong>KES {totalAmount.toLocaleString()}</strong>
              </p>
            </div>
          </aside>
        </div>
      </main>
    </BookingContext.Provider>
  );
};

export default Booking;
