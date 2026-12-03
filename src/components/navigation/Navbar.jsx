import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { COMPANY_INFO } from '../../data/companyData';

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const lastY = useRef(0);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (y <= 60) {
        setHidden(false);
      } else if (y - lastY.current > 6) {
        setHidden(true);
      } else if (lastY.current - y > 6) {
        setHidden(false);
      }
      lastY.current = y;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setHidden(false);
    lastY.current = 0;
  }, [location.pathname]);

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  const navLinks = [
    { label: 'Home', to: '/' },
    { label: 'Services', to: '/services' },
    { label: 'Products', to: '/products' },
    { label: 'Portfolio', to: '/portfolio' },
    { label: 'About', to: '/about' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 h-[84px] flex items-center px-3 sm:px-7 pointer-events-none transition-transform duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] ${
          hidden && !mobileMenuOpen ? '-translate-y-[110%]' : 'translate-y-0'
        }`}
      >
        <div
          className={`w-full max-w-[1240px] mx-auto pointer-events-auto h-[60px] px-[10px] pl-[18px] rounded-full flex items-center justify-between gap-5 transition-all duration-300 ${
            scrolled
              ? 'bg-[#f6f8f0]/75 backdrop-blur-xl backdrop-saturate-150 border border-[#10150d]/12 shadow-[0_10px_40px_-18px_rgba(10,20,8,0.35)]'
              : 'bg-transparent border border-transparent shadow-none'
          }`}
        >
          {/* Brand */}
          <Link
            to="/"
            className="flex items-center shrink-0"
            aria-label="Xenotrix Technologies Home"
          >
            <img
              src="/assets/logo.webp"
              alt="Xenotrix Technologies"
              className="h-7 sm:h-8 w-auto object-contain"
            />
          </Link>

          {/* Center Pill Links */}
          <nav
            className={`hidden lg:flex items-center gap-1 p-1 rounded-full transition-all duration-300 ${
              scrolled
                ? 'bg-transparent shadow-none'
                : 'bg-white/45 backdrop-blur-xl backdrop-saturate-150 border border-white/75 shadow-[0_8px_28px_-10px_rgba(16,21,13,0.12),inset_0_1px_0_rgba(255,255,255,0.7)]'
            }`}
            aria-label="Main"
          >
            {navLinks.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`px-3.5 py-2 rounded-full text-[14.5px] font-medium transition-all duration-200 ${
                  scrolled
                    ? isActive(item.to)
                      ? 'text-[#10150d] bg-[#10150d]/[0.09] opacity-100'
                      : 'text-[#10150d]/78 hover:text-[#10150d] hover:bg-[#10150d]/[0.05]'
                    : isActive(item.to)
                      ? 'text-[#10150d] bg-white/85 shadow-[0_2px_10px_-4px_rgba(16,21,13,0.18)] opacity-100'
                      : 'text-[#10150d]/78 hover:text-[#10150d] hover:bg-white/55'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right CTA & Mobile Burger */}
          <div className="flex items-center gap-2 shrink-0">
            <Link
              to="/contact"
              className={`hidden sm:inline-flex items-center gap-2.5 h-[44px] px-[18px] rounded-full text-[14.5px] font-medium transition-all duration-300 group ${
                scrolled
                  ? 'bg-[#10150d] hover:bg-[#00BAFF] text-[#f6f8f0] shadow-[0_8px_24px_-10px_rgba(16,21,13,0.5)]'
                  : 'bg-white/65 backdrop-blur-xl hover:bg-[#00BAFF] text-[#10150d] hover:text-[#f6f8f0] border border-white/80 hover:border-transparent shadow-[0_8px_24px_-10px_rgba(16,21,13,0.16)]'
              }`}
            >
              <span>Book a call</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden w-[42px] h-[42px] rounded-full flex flex-col justify-center items-center gap-[5px] text-[#10150d] hover:bg-[#10150d]/10 transition-colors cursor-pointer"
            >
              <span
                className={`block w-[18px] h-[1.6px] bg-current rounded transition-transform duration-300 ${
                  mobileMenuOpen ? 'translate-y-[3.3px] rotate-45' : ''
                }`}
              />
              <span
                className={`block w-[18px] h-[1.6px] bg-current rounded transition-transform duration-300 ${
                  mobileMenuOpen ? '-translate-y-[3.3px] -rotate-45' : ''
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Overstory Full-Screen Mobile Sheet */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 lg:hidden bg-[#f4f6f0] pt-28 px-7 pb-10 flex flex-col justify-between overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <div className="flex flex-col gap-1.5">
            {navLinks.map((item, idx) => (
              <Link
                key={item.to}
                to={item.to}
                className={`flex items-baseline gap-4 py-1.5 text-3xl sm:text-4xl font-medium tracking-[-0.04em] transition-colors ${
                  isActive(item.to) ? 'text-[#00BAFF]' : 'text-[#10150d] hover:text-[#00BAFF]'
                }`}
              >
                <span className="text-xs tracking-normal text-[#4b5546] font-normal">
                  0{idx + 1}
                </span>
                <span>{item.label}</span>
              </Link>
            ))}
          </div>

          <div className="pt-8 space-y-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2.5 h-[48px] px-6 rounded-full bg-[#10150d] text-[#f4f6f0] font-medium text-base"
            >
              <span>Book a call</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <div className="text-xs text-[#4b5546]">
              {COMPANY_INFO.email} • {COMPANY_INFO.phone}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
