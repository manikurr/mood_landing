import React, { createContext, useContext } from 'react';
import {
  EXTRA_PRODUCTS,
  PROMO_CODES,
  ServiceMenuItem,
  StudioSpecialist,
} from '../../data/studioCatalog';

export { EXTRA_PRODUCTS, PROMO_CODES };

export const BASE_SERVICE_RATE = 3500;

export interface BookingContextValue {
  activeTab: number;
  setActiveTab: React.Dispatch<React.SetStateAction<number>>;
  nextStep: () => void;
  guests: number;
  setGuests: React.Dispatch<React.SetStateAction<number>>;
  privateSuite: boolean;
  setPrivateSuite: React.Dispatch<React.SetStateAction<boolean>>;
  selectedServiceIds: string[];
  selectedServices: ServiceMenuItem[];
  toggleServiceId: (serviceId: string) => void;
  preferredSpecialistId: string;
  setPreferredSpecialistId: React.Dispatch<React.SetStateAction<string>>;
  activeSpecialist: StudioSpecialist;
  selectedDate: string;
  setSelectedDate: React.Dispatch<React.SetStateAction<string>>;
  selectedTime: string;
  setSelectedTime: React.Dispatch<React.SetStateAction<string>>;
  selectedExtras: string[];
  toggleExtra: (extraId: string) => void;
  totalDurationMins: number;
  subtotalAmount: number;
  discountAmount: number;
  totalAmount: number;
  appliedPromoCode: string;
  setAppliedPromoCode: React.Dispatch<React.SetStateAction<string>>;
}

export const BookingContext = createContext<BookingContextValue | null>(null);

export const useBooking = (): BookingContextValue => {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBooking must be used within a BookingContext.Provider');
  }
  return context;
};
