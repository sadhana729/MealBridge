import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { ToastProvider } from '../components/Toast';
import { ThemeProvider } from '../context/ThemeContext';
import { ThemeSwitcher } from '../components/ThemeSwitcher';

describe('Global Components & Theme Switcher', () => {
  it('renders Navbar with redesigned logo, navigation links, and theme switcher', () => {
    render(
      <BrowserRouter>
        <ThemeProvider>
          <ToastProvider>
            <Navbar />
          </ToastProvider>
        </ThemeProvider>
      </BrowserRouter>
    );

    expect(screen.getAllByText('MealBridge')[0]).toBeInTheDocument();
    expect(screen.getByText('Food Board')).toBeInTheDocument();
    expect(screen.getByText('Partners')).toBeInTheDocument();
    expect(screen.getByText('Bridge Tracker')).toBeInTheDocument();
    expect(screen.getByText('Food Safety')).toBeInTheDocument();
    expect(screen.getByText('Impact')).toBeInTheDocument();
    expect(screen.getByText('Simulator')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /change theme/i })).toBeInTheDocument();
  });

  it('renders Footer with redesigned logo and prototype notice', () => {
    render(
      <BrowserRouter>
        <ThemeProvider>
          <ToastProvider>
            <Footer />
          </ToastProvider>
        </ThemeProvider>
      </BrowserRouter>
    );

    expect(screen.getByText(/PROTOTYPE NOTICE & REALITY BOUNDARY/i)).toBeInTheDocument();
    expect(screen.getByText(/FSSAI Surplus Food Recovery/i)).toBeInTheDocument();
    expect(screen.getByText(/WHO 5 Keys to Safer Food/i)).toBeInTheDocument();
  });

  it('switches between Tomato & Butter and Midnight Plum & Peach seamlessly', () => {
    render(
      <ThemeProvider>
        <ThemeSwitcher />
      </ThemeProvider>
    );

    const trigger = screen.getByRole('button', { name: /change theme/i });
    expect(trigger).toHaveTextContent(/Tomato & Butter/i);

    // Open dropdown
    fireEvent.click(trigger);
    const plumOption = screen.getByRole('option', { name: /Midnight Plum & Peach/i });
    expect(plumOption).toBeInTheDocument();

    // Select Midnight Plum
    fireEvent.click(plumOption);
    expect(document.documentElement.getAttribute('data-theme')).toBe('midnight-plum');
    expect(screen.getByRole('button', { name: /change theme/i })).toHaveTextContent(/Midnight Plum & Peach/i);
  });
});
