import { useEffect, useState } from 'react';
import {
  BrowserRouter as Router,
  Navigate,
  NavLink,
  useLocation,
  useRoutes,
} from 'react-router-dom';

import Landing from './app/sects/_landing';
import UrbanLux from './app/sects/_urban_lux';
import Services from './app/sects/_services';
import ServicesDesc from './app/sects/service_desc';
import About from './app/sects/_about_us';
import Booking from './app/sects/_booking';
import Contact from './app/sects/_contact_us';

const ROUTE_TITLES = {
  '/': 'Mood | Luxury Hair, Nails & Beauty Studio',
  '/services': 'Services | Mood Studio',
  '/landing': 'Relax in Luxury | Mood Studio',
  '/urban': 'Urban Luxury | Mood Studio',
  '/about-us': 'About Us | Mood Studio',
  '/serve': 'Service Menu & Pricing | Mood Studio',
  '/serve/': 'Service Menu & Pricing | Mood Studio',
  '/contact-us': 'Contact Us | Mood Studio',
  '/booking': 'Book an Appointment | Mood Studio',
};

const AppRoutes = () => {
  const routes = useRoutes([
    { path: '/', element: <Services /> },
    { path: '/services', element: <Services /> },
    { path: '/landing', element: <Landing /> },
    { path: '/urban', element: <UrbanLux /> },
    { path: '/about-us', element: <About /> },
    { path: '/serve/*', element: <ServicesDesc /> },
    { path: '/contact-us', element: <Contact /> },
    { path: '/booking', element: <Booking /> },
    { path: '*', element: <Navigate to="/" replace /> },
  ]);

  return routes;
};

const AppShell = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const nextScrolled = window.scrollY >= 20;
      setIsScrolled((prev) => (prev === nextScrolled ? prev : nextScrolled));
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    document.title = ROUTE_TITLES[location.pathname] || 'Mood | Luxury Hair & Beauty Studio';
  }, [location.pathname]);

  const isBookingRoute = location.pathname === '/booking';

  return (
    <div className={isScrolled ? 'mood_landing active' : 'mood_landing'}>
      <a href="#main-content" className="skip_link visually-hidden">
        Skip to main content
      </a>
      <AppRoutes />
      {!isBookingRoute && (
        <NavLink to="/booking" className="book_now" aria-label="Book now">
          <span>BOOK</span>
          <span>NOW</span>
        </NavLink>
      )}
    </div>
  );
};

const AppWrapper = () => (
  <Router>
    <AppShell />
  </Router>
);

export default AppWrapper;
