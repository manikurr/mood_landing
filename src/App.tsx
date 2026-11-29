import React, { useEffect } from 'react';
import {
  BrowserRouter as Router,
  Navigate,
  useLocation,
  useRoutes,
} from 'react-router-dom';

import { RitualProvider } from './app/context/RitualContext';
import ErrorBoundary from './app/commons/ErrorBoundary';
import Landing from './app/sects/_landing';
import UrbanLux from './app/sects/_urban_lux';
import Services from './app/sects/_services';
import ServicesDesc from './app/sects/service_desc';
import About from './app/sects/_about_us';
import Booking from './app/sects/_booking';
import Contact from './app/sects/_contact_us';

const ROUTE_TITLES: Record<string, string> = {
  '/': 'MOOD Kenya | 14th Floor Sanctuary & Hair Couture, GTC Westlands',
  '/services': 'MOOD Kenya | Sanctuary',
  '/landing': 'Relax in Luxury | MOOD Studio',
  '/urban': 'Signature Packages | MOOD Studio',
  '/about-us': 'About & Specialists | MOOD Studio',
  '/serve': 'Service & Price Menu | MOOD Studio',
  '/contact-us': 'Visit & Concierge | MOOD Studio',
  '/booking': 'Reserve a Session | MOOD Studio',
};

const AppRoutes: React.FC = () => {
  return useRoutes([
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
};

const AppShell: React.FC = () => {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [location.pathname]);

  useEffect(() => {
    document.title = ROUTE_TITLES[location.pathname] || 'MOOD Studio | 14th Floor GTC Westlands';
  }, [location.pathname]);

  return (
    <div className="mood-app">
      <div className="grain-layer" aria-hidden="true" />
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <AppRoutes />
    </div>
  );
};

const AppWrapper: React.FC = () => (
  <ErrorBoundary>
    <Router>
      <RitualProvider>
        <AppShell />
      </RitualProvider>
    </Router>
  </ErrorBoundary>
);

export default AppWrapper;
