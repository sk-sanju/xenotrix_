import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { COMPANY_INFO, PRODUCTS } from '../../data/companyData';

const PalakkadClock = () => {
  const [time, setTime] = useState('');
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 30000);
    return () => window.clearInterval(id);
  }, []);
  return <span>{time || 'IST'}</span>;
};

export const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [mail, setMail] = useState('');
  const [mailState, setMailState] = useState('idle');
  const [wordmarkVisible, setWordmarkVisible] = useState(false);
  const wordmarkRef = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => {
    setWordmarkVisible(false);
    const el = wordmarkRef.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) {
      setWordmarkVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setWordmarkVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [pathname]);

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const subscribe = async (e) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail.trim())) {
      setMailState('invalid');
      return;
    }
    setMailState('sending');
    try {
      const res = await fetch('https://formsubmit.co/ajax/info@xenotrix.in', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          email: mail.trim(),
          _subject: `Newsletter / Updates Subscription: ${mail.trim()}`,
          _captcha: 'false'
        })
      });
      if (res.ok) {
        setMailState('done');
        setMail('');
      } else {
        setMailState('error');
      }
    } catch {
      setMailState('error');
    }
  };

  return (
    <footer className="relative bg-[#0e1a10] text-[#edf1e6] pt-20 pb-8 font-sans overflow-hidden">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-10 space-y-12 relative z-10">
        {/* Top Row: Newsletter + 4 Columns (matching Overstory .ovs-foot-top) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10">
          {/* Newsletter */}
          <div className="lg:col-span-5 space-y-6">
            <form onSubmit={subscribe} noValidate>
              <label
                htmlFor="footer-mail"
                className="block text-2xl sm:text-[28px] tracking-[-0.035em] leading-[1.15] font-medium max-w-[15em] text-[#edf1e6]"
              >
                Field notes, once a month. What we learn shipping for businesses.
              </label>
              <div className="flex gap-2 mt-6 p-1.5 rounded-full bg-[#edf1e6]/[0.07] border border-[#edf1e6]/15 max-w-[440px] focus-within:border-[#00D4FF] transition-colors">
                <input
                  id="footer-mail"
                  type="email"
                  autoComplete="email"
                  placeholder="you@company.com"
                  value={mail}
                  onChange={(e) => {
                    setMail(e.target.value);
                    if (mailState !== 'sending') setMailState('idle');
                  }}
                  className="flex-1 min-w-0 bg-transparent border-0 text-[#edf1e6] placeholder-[#edf1e6]/45 text-[15px] px-4 outline-none"
                />
                <button
                  type="submit"
                  disabled={mailState === 'sending'}
                  className="h-[44px] px-5 rounded-full bg-[#00D4FF] text-[#10150d] font-semibold text-sm hover:shadow-[0_10px_28px_-8px_#00D4FF] transition-shadow cursor-pointer disabled:opacity-60"
                >
                  {mailState === 'sending' ? 'Sending' : 'Subscribe'}
                </button>
              </div>
              <p className="min-h-[24px] mt-2.5 text-sm text-[#edf1e6]/70" aria-live="polite">
                {mailState === 'invalid'
                  ? 'That email does not look right.'
                  : mailState === 'error'
                  ? 'Something went wrong. Try again?'
                  : mailState === 'done'
                  ? 'You are in. Thank you for subscribing.'
                  : ''}
              </p>
            </form>
          </div>

          {/* Link Columns */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-8">
            <div>
              <p className="text-[13px] text-[#edf1e6]/50 mb-4">Company</p>
              <ul className="space-y-2.5 text-[15px]">
                <li>
                  <Link to="/about" onClick={handleScrollTop} className="hover:text-[#00D4FF] transition-colors">
                    About Xenotrix
                  </Link>
                </li>
                <li>
                  <Link to="/portfolio" onClick={handleScrollTop} className="hover:text-[#00D4FF] transition-colors">
                    Client Portfolio
                  </Link>
                </li>
                <li>
                  <Link to="/case-studies" onClick={handleScrollTop} className="hover:text-[#00D4FF] transition-colors">
                    Case Studies
                  </Link>
                </li>
                <li>
                  <Link to="/contact" onClick={handleScrollTop} className="hover:text-[#00D4FF] transition-colors">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-[13px] text-[#edf1e6]/50 mb-4">Services</p>
              <ul className="space-y-2.5 text-[15px]">
                <li>
                  <Link to="/services/website-development" onClick={handleScrollTop} className="hover:text-[#00D4FF] transition-colors">
                    Web Development
                  </Link>
                </li>
                <li>
                  <Link to="/services/mobile-app-development" onClick={handleScrollTop} className="hover:text-[#00D4FF] transition-colors">
                    Mobile Apps
                  </Link>
                </li>
                <li>
                  <Link to="/services/ai-automation" onClick={handleScrollTop} className="hover:text-[#00D4FF] transition-colors">
                    AI & Automation
                  </Link>
                </li>
                <li>
                  <Link to="/services" onClick={handleScrollTop} className="hover:text-[#00D4FF] transition-colors">
                    All Services
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-[13px] text-[#edf1e6]/50 mb-4">Products</p>
              <ul className="space-y-2.5 text-[15px]">
                {PRODUCTS.slice(0, 3).map((prod) => (
                  <li key={prod.id}>
                    <Link to={prod.ctaLink} onClick={handleScrollTop} className="hover:text-[#00D4FF] transition-colors">
                      {prod.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link to="/products" onClick={handleScrollTop} className="hover:text-[#00D4FF] transition-colors">
                    All Products
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-[13px] text-[#edf1e6]/50 mb-4">Palakkad, Kerala, India</p>
              <ul className="space-y-2.5 text-[15px]">
                <li className="flex items-center gap-2 tabular-nums">
                  <span className="w-[7px] h-[7px] rounded-full bg-[#4cbb3f]" />
                  <PalakkadClock />
                </li>
                <li>
                  <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-[#00D4FF] transition-colors break-all">
                    {COMPANY_INFO.email}
                  </a>
                </li>
                <li>
                  <a href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`} className="hover:text-[#00D4FF] transition-colors">
                    {COMPANY_INFO.phone}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Full-Width Wordmark (letter-by-letter rise animation matching Home) */}
        <div
          ref={wordmarkRef}
          className="flex justify-center font-semibold tracking-[-0.07em] leading-[0.8] select-none pt-8 px-3 pb-[0.06em] overflow-hidden"
          style={{ fontSize: 'clamp(72px, 20vw, 290px)' }}
          aria-hidden="true"
        >
          {Array.from('Xenotrix').map((ch, i) => (
            <span
              key={i}
              className="inline-block transition-transform duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] hover:-translate-y-[6%]"
            >
              <motion.span
                initial={{ y: '105%' }}
                animate={wordmarkVisible ? { y: '0%' } : { y: '105%' }}
                transition={{
                  duration: 1.25,
                  delay: i * 0.05,
                  ease: [0.16, 1, 0.3, 1]
                }}
                className="inline-block text-transparent bg-clip-text bg-gradient-to-b from-[#00D4FF] to-[#00D4FF]/35"
              >
                {ch}
              </motion.span>
            </span>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-[#edf1e6]/12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[13.5px] text-[#edf1e6]/65">
          <div>© {currentYear} Xenotrix Technologies</div>
          <div>Innovative for Future • Kerala, India</div>
          <div className="flex items-center gap-5">
            <Link to="/privacy" onClick={handleScrollTop} className="hover:text-[#00D4FF] transition-colors">
              Privacy
            </Link>
            <Link to="/terms" onClick={handleScrollTop} className="hover:text-[#00D4FF] transition-colors">
              Terms
            </Link>
            <button
              type="button"
              onClick={handleScrollTop}
              className="inline-flex items-center gap-1.5 text-[#edf1e6] hover:text-[#00D4FF] transition-colors cursor-pointer"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
