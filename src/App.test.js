import { fireEvent, render, screen } from '@testing-library/react';
import AppWrapper from './App';

jest.mock(
  'swiper/react',
  () => ({
    Swiper: ({ children }) => <div data-testid="swiper">{children}</div>,
    SwiperSlide: ({ children }) => <div data-testid="swiper-slide">{children}</div>,
  }),
  { virtual: true }
);

jest.mock(
  'swiper/modules',
  () => ({
    Autoplay: {},
    Pagination: {},
    Navigation: {},
  }),
  { virtual: true }
);

jest.mock('swiper/css', () => ({}), { virtual: true });
jest.mock('swiper/css/pagination', () => ({}), { virtual: true });
jest.mock('swiper/css/navigation', () => ({}), { virtual: true });

describe('Mood Studio frontend application', () => {
  beforeEach(() => {
    window.history.pushState({}, '', '/');
  });

  test('renders home services view with accessible landmarks and consultation form', () => {
    render(<AppWrapper />);

    expect(screen.getByRole('heading', { name: /welcome/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /ready for your/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/full name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email address/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /book now/i })).toBeInTheDocument();
  });

  test('toggles header primary and services navigation menus mutually exclusively', () => {
    render(<AppWrapper />);

    const menuButton = screen.getByRole('button', { name: /open menu/i });
    fireEvent.click(menuButton);
    expect(screen.getByRole('navigation', { name: /primary/i })).toBeInTheDocument();

    const servicesButton = screen.getByRole('button', { name: /services/i });
    fireEvent.click(servicesButton);
    expect(screen.queryByRole('navigation', { name: /primary/i })).not.toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: /services/i })).toBeInTheDocument();
  });

  test('renders /serve directly without crashing when location.state is null and switches categories', () => {
    window.history.pushState({}, '', '/serve');
    render(<AppWrapper />);

    expect(screen.getByRole('heading', { name: /our prices/i })).toBeInTheDocument();
    const nailsTab = screen.getByRole('button', { name: 'Nails' });
    fireEvent.click(nailsTab);
    expect(screen.getByText(/gel builder manicure/i)).toBeInTheDocument();
  });

  test('completes the multi-step booking flow and updates dynamic total', () => {
    window.history.pushState({}, '', '/booking');
    render(<AppWrapper />);

    expect(screen.getByRole('heading', { name: /how many people\?/i })).toBeInTheDocument();

    const incrementBtn = screen.getByRole('button', { name: /increase number of people/i });
    fireEvent.click(incrementBtn);
    expect(screen.getByText('KES 7,000')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /continue/i }));
    expect(screen.getByRole('heading', { name: /when are you coming\?/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /continue/i }));
    expect(screen.getByRole('heading', { name: /select a time slot/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /continue/i }));
    expect(screen.getByRole('heading', { name: /enhance your visit/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /signature creme/i }));
    expect(screen.getByText('KES 8,200')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /continue/i }));
    expect(screen.getByRole('heading', { name: /checkout details/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/first name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/mobile number/i)).toBeInTheDocument();
  });
});
