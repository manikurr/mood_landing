import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';

import { BASE_SERVICE_RATE, BookingContext, EXTRA_PRODUCTS } from './_booking/BookingContext';
import People from './_booking/_people';
import BookingDate from './_booking/_date';
import BookingTime from './_booking/_time';
import Extras from './_booking/_extras';
import Checkout from './_booking/_checkout';

const TOTAL_STEPS = 5;

const Booking = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState(0);
  const [guests, setGuests] = useState(1);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('10:00');
  const [selectedExtras, setSelectedExtras] = useState([]);

  const toggleExtra = (extraId) => {
    setSelectedExtras((prev) =>
      prev.includes(extraId) ? prev.filter((id) => id !== extraId) : [...prev, extraId]
    );
  };

  const totalAmount = useMemo(() => {
    const extrasSum = EXTRA_PRODUCTS.filter((item) => selectedExtras.includes(item.id)).reduce(
      (sum, item) => sum + item.price,
      0
    );
    return guests * BASE_SERVICE_RATE + extrasSum;
  }, [guests, selectedExtras]);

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
      selectedDate,
      setSelectedDate,
      selectedTime,
      setSelectedTime,
      selectedExtras,
      toggleExtra,
      totalAmount,
    }),
    [activeTab, guests, selectedDate, selectedTime, selectedExtras, totalAmount]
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
              <h1 className="visually-hidden">Book an Appointment at Mood Studio</h1>
            </div>
            <div className="_booking_tab_container">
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
          <aside className="booking_wrapper_container _cart" aria-label="Booking summary">
            <div className="booking_summary_card">
              <h2 className="booking_summary_heading">Your Visit</h2>
              <p className="booking_summary_line">
                <span>Guests</span>
                <strong>{guests}</strong>
              </p>
              <p className="booking_summary_line">
                <span>Date</span>
                <strong>{selectedDate || 'Select date'}</strong>
              </p>
              <p className="booking_summary_line">
                <span>Time</span>
                <strong>{selectedTime}</strong>
              </p>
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
