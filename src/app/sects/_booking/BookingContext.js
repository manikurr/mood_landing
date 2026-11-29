import { createContext, useContext } from 'react';
import { EXTRA_PRODUCTS, PROMO_CODES } from '../../data/studioCatalog';

export { EXTRA_PRODUCTS, PROMO_CODES };

export const BASE_SERVICE_RATE = 3500;

export const BookingContext = createContext(null);

export const useBooking = () => {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBooking must be used within a BookingContext.Provider');
  }
  return context;
};
