
import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Menu, X, Calculator, Phone, Mail, ChevronDown,
  TrendingUp, Building2, Home, Wallet
} from 'lucide-react';

const loanLinks = [
  { name: 'Business Loan', href: '/business-loan', icon: TrendingUp, color: 'text-blue-600' },
  { name: 'Mortgage Loan', href: '/mortgage-loan', icon: Building2, color: 'text-green-600' },
  { name: 'Home Loan', href: '/home-loan', icon: Home, color: 'text-purple-600' },
  { name: 'Personal Loan', href: '/personal-loan', icon: Wallet, color: 'text-orange-600' },
];

const navigation = [
  { name: 'EMI Calculator', href: '/emi-calculator' },
  { name: 'Partner Program', href: '/partner-program' },
  { name: 'About Us', href: '/about-us' },
  { name: 'Blog', href: '/blog' },
];
const trackContactClick = (eventName: 'phone_click' | 'email_click') => {
  try {
    const gtag = (window as Window & {
      gtag?: (...args: unknown[]) => void;
    }).gtag;

    if (typeof gtag === 'function') {
      gtag('event', eventName, {
        event_category: 'engagement',
        event_label: 'Header',
        contact_location: 'header'
      });
    }
  } catch {
    // Analytics failure must not prevent contact.
  }
};
const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoansOpen, setIsLoansOpen] = useState(false);
  const location = useLocation();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const loansButtonRef = useRef<HTMLButtonElement>(null);

  const isLoanPage = loanLinks.some(
    item => location.pathname === item.href
  );

  useEffect(() => {
    setIsMenuOpen(false);
    setIsLoansOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsLoansOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (isLoansOpen) loansButtonRef.current?.focus();
        setIsLoansOpen(false);
        setIsMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isLoansOpen]);

  const navClass = (href: string) =>
    `whitespace-nowrap px-3 py-2 rounded-md text-sm font-medium transition-colors ${
      location.pathname === href
        ? 'bg-blue-600 text-white'
        : 'text-gray-700 hover:bg-blue-50 hover:text-blue-600'
    }`;

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">

      {/* Contact bar */}
      <div className="bg-blue-900 text-white py-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-xs sm:text-sm">
            <a
              href="tel:+919987593277"
              onClick={() => trackContactClick('phone_click')}
              className="flex items-center gap-2 hover:underline"
            >
              <Phone className="h-4 w-4" />
              +91 9987593277
            </a>

            <a
              href="mailto:info@creditmax.in"
              onClick={() => trackContactClick('email_click')}
              className="flex items-center gap-2 hover:underline"
            >
              <Mail className="h-4 w-4" />
              info@creditmax.in
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <nav
        aria-label="Main navigation"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="flex justify-between items-center h-16 gap-4">

          {/* Brand */}
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <div className="bg-blue-600 p-2 rounded-lg">
              <Calculator className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-blue-900">
              CreditMax
            </span>
          </Link>

          {/* Desktop navigation */}
          <div className="hidden lg:flex items-center gap-1">

            <Link to="/" className={navClass('/')}>
              Home
            </Link>

            {/* Loans dropdown */}
            <div ref={dropdownRef} className="relative">
              <button
                ref={loansButtonRef}
                type="button"
                aria-expanded={isLoansOpen}
                aria-controls="desktop-loans"
                onClick={() => setIsLoansOpen(!isLoansOpen)}
                className={`flex items-center gap-1 whitespace-nowrap px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isLoanPage
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-700 hover:bg-blue-50 hover:text-blue-600'
                }`}
              >
                Loans
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    isLoansOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <div
                id="desktop-loans"
                className={`${isLoansOpen ? 'block' : 'hidden'} absolute top-full left-0 pt-2 w-60 z-50`}
              >
                <div className="bg-white rounded-xl shadow-xl border border-gray-100 p-2">
                  {loanLinks.map(item => (
                    <Link
                      key={item.href}
                      to={item.href}
                      onClick={() => setIsLoansOpen(false)}
                      className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-gray-700 hover:bg-blue-50 hover:text-blue-700"
                    >
                      <item.icon className={`h-5 w-5 ${item.color}`} />
                      {item.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {navigation.map(item => (
              <Link
                key={item.href}
                to={item.href}
                className={navClass(item.href)}
              >
                {item.name}
              </Link>
            ))}

            <Link
              to="/contact"
              className="ml-2 whitespace-nowrap bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors"
            >
              Contact Us
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            aria-label={isMenuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 rounded-md text-gray-700 hover:bg-blue-50"
          >
            {isMenuOpen
              ? <X className="h-6 w-6" />
              : <Menu className="h-6 w-6" />
            }
          </button>
        </div>

        {/* Mobile navigation */}
        <div
          id="mobile-navigation"
          className={`${isMenuOpen ? 'block' : 'hidden'} lg:hidden border-t border-gray-100 py-3 max-h-[70vh] overflow-y-auto`}
        >
          <div className="space-y-1">
            <Link
              to="/"
              className={`block ${navClass('/')}`}
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>

            <p className="px-3 pt-3 pb-1 text-xs font-semibold uppercase tracking-wider text-gray-500">
              Loan Products
            </p>

            {loanLinks.map(item => (
              <Link
                key={item.href}
                to={item.href}
                onClick={() => setIsMenuOpen(false)}
                className={`flex items-center gap-3 ${navClass(item.href)}`}
              >
                <item.icon className="h-5 w-5" />
                {item.name}
              </Link>
            ))}

            <div className="border-t border-gray-100 my-2" />

            {navigation.map(item => (
              <Link
                key={item.href}
                to={item.href}
                onClick={() => setIsMenuOpen(false)}
                className={`block ${navClass(item.href)}`}
              >
                {item.name}
              </Link>
            ))}

            <Link
              to="/contact"
              onClick={() => setIsMenuOpen(false)}
              className="block mt-3 text-center bg-blue-600 text-white px-4 py-3 rounded-lg font-semibold hover:bg-blue-700"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
