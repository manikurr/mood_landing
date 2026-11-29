import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import AppWrapper from './App';

describe('Mood Studio Nairobi UI & Authentic Content Journeys', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.history.pushState({}, '', '/');
  });

  test('renders real MOOD logo, real shop hero slideshow, four suites, product line, and consultation form', () => {
    render(<AppWrapper />);

    expect(screen.getAllByAltText('MOOD Studio').length).toBeGreaterThanOrEqual(1);
    expect(
      screen.getByRole('heading', { name: /welcome to fourteen floors of calm\./i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /ready for your transformation\?/i })
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /our product line/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/full name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email address/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/consultation focus/i)).toBeInTheDocument();

    // Advance hero slideshow to real shop lounge slide
    fireEvent.click(screen.getByRole('button', { name: /next slide/i }));
    expect(
      screen.getByRole('heading', { name: /leave the street rush at the ground floor\./i })
    ).toBeInTheDocument();
  });

  test('switches suites, weaves selections into Header Ritual badge, and carries itemized rates into /booking', () => {
    render(<AppWrapper />);

    // Add Hair Styling (KES 3,000)
    fireEvent.click(screen.getByRole('button', { name: /\+ add to ritual/i }));

    // Switch to Nails and add (KES 2,500)
    fireEvent.click(screen.getByRole('tab', { name: /nails.*from kes 2,000/i }));
    fireEvent.click(screen.getByRole('button', { name: /\+ add to ritual/i }));

    const ritualHeaderBtn = screen.getByRole('button', {
      name: /book appointment with 2 selected ritual suites/i,
    });
    expect(ritualHeaderBtn).toHaveTextContent(/ritual · 2/i);

    fireEvent.click(ritualHeaderBtn);
    expect(screen.getByRole('heading', { name: /how many people\?/i })).toBeInTheDocument();
    expect(screen.getAllByText(/signature thermal silk press/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/biab structured gel builder manicure/i).length).toBeGreaterThan(0);
    expect(screen.getByText('KES 5,500')).toBeInTheDocument();
  });

  test('selects individual treatments on /serve, filters by search, shows sticky Ritual Tray, and carries into /booking', () => {
    window.history.pushState({}, '', '/serve');
    render(<AppWrapper />);

    expect(screen.getByRole('heading', { name: /our prices/i })).toBeInTheDocument();

    const searchInput = screen.getByLabelText(/search treatments across all categories/i);
    fireEvent.change(searchInput, { target: { value: 'Olaplex' } });
    expect(
      screen.getAllByText(/complete olaplex stand-alone bond ritual/i).length
    ).toBeGreaterThan(0);

    fireEvent.change(searchInput, { target: { value: 'NonExistentServiceXYZ' } });
    expect(screen.getByText(/no treatments found matching/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /reset search/i }));

    fireEvent.click(screen.getByRole('tab', { name: 'Nails' }));
    expect(screen.getAllByText(/biab structured gel builder manicure/i).length).toBeGreaterThan(0);

    const pickButtons = screen.getAllByRole('button', { name: /\+ select treatment/i });
    fireEvent.click(pickButtons[0]);

    expect(screen.getByText(/1 treatment selected/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /continue to booking/i }));

    expect(screen.getByRole('heading', { name: /how many people\?/i })).toBeInTheDocument();
    expect(screen.getAllByText('KES 2,500').length).toBeGreaterThan(0);
  });

  test('shows real shop gallery on /about-us and deep-links specialist selection into /booking', () => {
    window.history.pushState({}, '', '/about-us');
    render(<AppWrapper />);

    expect(screen.getByRole('heading', { name: /step inside our studio\./i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /meet our master specialists/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /frequently asked questions/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /book with zawadi/i }));
    expect(screen.getByRole('heading', { name: /how many people\?/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/preferred senior specialist/i)).toHaveValue('zawadi-kamau');
  });

  test('loads bundled sanctuary packages from /urban and submits inquiries on /contact-us', () => {
    window.history.pushState({}, '', '/urban');
    const { unmount } = render(<AppWrapper />);

    const pkgButtons = screen.getAllByRole('button', { name: /select package & book/i });
    fireEvent.click(pkgButtons[0]);
    expect(screen.getByText('KES 5,500')).toBeInTheDocument();
    unmount();

    window.history.pushState({}, '', '/contact-us');
    render(<AppWrapper />);
    fireEvent.change(screen.getByLabelText(/full name/i), { target: { value: 'Wanjiku Njoroge' } });
    fireEvent.change(screen.getByLabelText(/email address/i), {
      target: { value: 'wanjiku@example.co.ke' },
    });
    fireEvent.change(screen.getByLabelText(/mobile \/ whatsapp number/i), {
      target: { value: '+254712345678' },
    });
    fireEvent.change(screen.getByLabelText(/how can we tailor your visit\?/i), {
      target: { value: 'Bridal party of 5 on Saturday morning.' },
    });
    fireEvent.click(screen.getByRole('button', { name: /send inquiry/i }));
    expect(screen.getByRole('status')).toHaveTextContent(/INQ-\d{4}/);
  });

  test('completes 5-step booking with basalt enhancement, FIRSTMOOD promo discount, and confirmation pass', () => {
    window.history.pushState({}, '', '/booking');
    render(<AppWrapper />);

    fireEvent.click(screen.getByRole('button', { name: /increase number of people/i }));
    expect(screen.getByText('KES 7,000')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /continue/i }));
    fireEvent.click(screen.getByRole('button', { name: /tomorrow/i }));

    fireEvent.click(screen.getByRole('button', { name: /continue/i }));
    fireEvent.click(screen.getByRole('button', { name: '11:30' }));

    fireEvent.click(screen.getByRole('button', { name: /continue/i }));
    fireEvent.click(screen.getByRole('button', { name: /15-minute warm basalt neck/i }));
    expect(screen.getByText('KES 8,200')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /continue/i }));
    fireEvent.change(screen.getByLabelText(/promo code/i), { target: { value: 'firstmood' } });
    fireEvent.click(screen.getByRole('button', { name: 'Apply' }));
    expect(screen.getAllByText('KES 7,380').length).toBeGreaterThan(0);

    fireEvent.change(screen.getByLabelText(/first name/i), { target: { value: 'Amara' } });
    fireEvent.change(screen.getByLabelText(/last name/i), { target: { value: 'Ochieng' } });
    fireEvent.change(screen.getByLabelText(/email address/i), {
      target: { value: 'amara@example.co.ke' },
    });
    fireEvent.change(screen.getByLabelText(/mobile number/i), {
      target: { value: '+254709482100' },
    });
    fireEvent.click(screen.getByLabelText(/i agree to the 24-hour rescheduling/i));

    fireEvent.click(screen.getByRole('button', { name: /confirm booking/i }));
    expect(screen.getByText(/we look forward to hosting you, amara/i)).toBeInTheDocument();
    expect(screen.getAllByText(/MOOD-\d{4}/).length).toBeGreaterThan(0);
    expect(
      screen.getByRole('button', { name: /download calendar invite \(\.ics\)/i })
    ).toBeInTheDocument();
  });
});
