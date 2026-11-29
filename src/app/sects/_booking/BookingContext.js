import { createContext, useContext } from 'react';

export const EXTRA_PRODUCTS = [
  {
    id: 'signature-creme',
    name: 'Signature Creme',
    subtitle: 'Intensive Silk Moisture Mask',
    price: 1200,
  },
  {
    id: 'scalp-elixir',
    name: 'Botanical Scalp Elixir',
    subtitle: 'Cold-Pressed Argan & Rosemary Oil',
    price: 1500,
  },
];

export const BASE_SERVICE_RATE = 3500;

export const BookingContext = createContext(null);

export const useBooking = () => {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBooking must be used within a BookingContext.Provider');
  }
  return context;
};
