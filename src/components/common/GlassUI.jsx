import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Check } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * Overstory Autumn Editorial UI Primitives for Subpages
 */

export const GlassSelect = ({
  value,
  onChange,
  options = [],
  placeholder = 'Select an option',
  className = '',
  id
}) => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <div ref={containerRef} className={`relative ${open ? 'z-30' : 'z-10'} ${className}`}>
      <button
        id={id}
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={`w-full px-3.5 py-2.5 rounded-xl glass-input text-sm text-left flex items-center justify-between gap-2 cursor-pointer transition-all duration-200 ${
          open ? 'border-[#00BAFF] ring-2 ring-[#00BAFF]/20 bg-white' : 'hover:border-[#00BAFF]/50'
        }`}
      >
        <span className={`truncate ${value ? 'text-[#10150d]' : 'text-[#4b5546]/70'}`}>
          {value || placeholder}
        </span>
        <ChevronDown
          className={`w-4 h-4 text-[#4b5546] shrink-0 transition-transform duration-200 ${
            open ? 'rotate-180 text-[#00BAFF]' : ''
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-0 right-0 mt-2 max-h-80 overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden rounded-2xl bg-white/95 backdrop-blur-xl border border-[#10150d]/12 shadow-[0_20px_50px_-14px_rgba(16,21,13,0.2)] p-1.5 z-50 space-y-0.5"
          >
            {options.map((opt) => {
              const selected = opt === value;
              return (
                <li key={opt} role="option" aria-selected={selected}>
                  <button
                    type="button"
                    onClick={() => {
                      onChange(opt);
                      setOpen(false);
                    }}
                    className={`w-full px-3 py-2 rounded-xl text-sm text-left flex items-center justify-between gap-2 cursor-pointer transition-colors duration-150 ${
                      selected
                        ? 'bg-[#00BAFF]/12 text-[#00BAFF] font-semibold'
                        : 'text-[#10150d] hover:bg-[#00BAFF]/8 hover:text-[#00BAFF]'
                    }`}
                  >
                    <span className="truncate">{opt}</span>
                    {selected && <Check className="w-4 h-4 text-[#00BAFF] shrink-0" />}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
};

export const GlassCard = ({
  children,
  className = '',
  interactive = false,
  highlight = false,
  onMouseMove,
  onMouseLeave,
  style,
  ...props
}) => {
  const handlePointerMove = (e) => {
    if (interactive) {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rx = (((y / rect.height) - 0.5) * -14).toFixed(2);
      const ry = (((x / rect.width) - 0.5) * 14).toFixed(2);
      e.currentTarget.style.setProperty('--mx', `${x}px`);
      e.currentTarget.style.setProperty('--my', `${y}px`);
      e.currentTarget.style.setProperty('--rx', `${rx}deg`);
      e.currentTarget.style.setProperty('--ry', `${ry}deg`);
      e.currentTarget.style.setProperty('--ty', '-6px');
    }
    onMouseMove?.(e);
  };

  const handlePointerLeave = (e) => {
    if (interactive) {
      e.currentTarget.style.setProperty('--rx', '0deg');
      e.currentTarget.style.setProperty('--ry', '0deg');
      e.currentTarget.style.setProperty('--ty', '0px');
    }
    onMouseLeave?.(e);
  };

  const interactiveStyle = interactive
    ? {
        transform: 'perspective(800px) translateY(var(--ty, 0px)) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))',
        willChange: 'transform',
        ...style
      }
    : style;

  return (
    <div
      onMouseMove={interactive ? handlePointerMove : onMouseMove}
      onMouseLeave={interactive ? handlePointerLeave : onMouseLeave}
      style={interactiveStyle}
      className={`rounded-[28px] relative overflow-hidden ${
        interactive ? 'glass-card-interactive' : 'glass-card'
      } ${highlight ? 'border-[#00BAFF]/40 bg-[#f2fbff]' : ''} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export const GlassPanel = ({ children, className = '', onMouseMove, ...props }) => {
  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
    onMouseMove?.(e);
  };

  return (
    <div
      onMouseMove={handlePointerMove}
      className={`glass-panel rounded-[28px] relative overflow-hidden ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export const GlassBadge = ({ children, variant = 'cyan', className = '' }) => {
  const styles =
    variant === 'turquoise'
      ? 'bg-[#00D4FF]/24 border-[#00D4FF]/50 text-[#05445E]'
      : variant === 'neutral'
      ? 'bg-white border-[#10150d]/12 text-[#4b5546]'
      : 'bg-[#00BAFF]/10 border-[#00BAFF]/25 text-[#00BAFF]';

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-medium tracking-wide border ${styles} ${className}`}
    >
      {children}
    </span>
  );
};

export const GlassButton = ({
  children,
  to,
  href,
  variant = 'primary',
  className = '',
  ...props
}) => {
  const baseStyles =
    'inline-flex items-center justify-center gap-2.5 h-[46px] px-6 rounded-full font-medium text-[14.5px] transition-all duration-300 cursor-pointer relative overflow-hidden group active:scale-[0.98]';

  const variantStyles =
    variant === 'primary'
      ? 'bg-[#10150d] text-[#f4f6f0] hover:bg-[#00BAFF] hover:text-white shadow-[0_12px_30px_-12px_rgba(16,21,13,0.5)] hover:-translate-y-0.5'
      : variant === 'secondary'
      ? 'glass-pill text-[#10150d] hover:border-[#10150d] hover:bg-white hover:-translate-y-0.5'
      : 'text-[#4b5546] hover:text-[#10150d] hover:bg-[#10150d]/5';

  const classes = `${baseStyles} ${variantStyles} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }
  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
};

export const SectionHeading = ({
  eyebrow,
  number = '✦',
  title,
  description,
  align = 'left',
  className = ''
}) => {
  return (
    <div
      className={`space-y-4 ${
        align === 'center' ? 'text-center mx-auto max-w-3xl' : 'max-w-3xl'
      } ${className}`}
    >
      {eyebrow && (
        <div className="inline-flex items-center gap-3 text-[13px] font-medium tracking-[0.02em] text-[#4b5546]">
          <span className="text-[#00BAFF] font-semibold tabular-nums">( {number} )</span>
          <span>{eyebrow}</span>
        </div>
      )}
      <h2 className="font-medium text-3xl sm:text-4xl lg:text-5xl text-[#10150d] tracking-[-0.04em] leading-[1.04]">
        {title}
      </h2>
      {description && (
        <p className="text-base sm:text-lg text-[#4b5546] leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
};

export const AmbientBackdrop = () => null;

export const OverstoryPageHero = ({
  kicker,
  number = '01',
  title,
  serifWord,
  tail,
  description,
  children,
  breadcrumbs
}) => {
  return (
    <section
      className="relative pt-32 pb-16 sm:pt-36 sm:pb-20 overflow-hidden border-b border-[#10150d]/10"
      style={{
        background:
          'radial-gradient(65% 80% at 85% 15%, rgba(0, 212, 255, 0.22), transparent 65%), radial-gradient(50% 60% at 15% 20%, rgba(0, 186, 255, 0.08), transparent 60%), linear-gradient(180deg, #e6eff5 0%, #f4f6f0 100%)'
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 relative z-10">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#4b5546]">
            {breadcrumbs.map((b, idx) => (
              <React.Fragment key={b.item || idx}>
                {idx > 0 && <span>/</span>}
                {idx < breadcrumbs.length - 1 ? (
                  <Link to={b.item} className="hover:text-[#00BAFF] transition-colors">
                    {b.name}
                  </Link>
                ) : (
                  <span className="text-[#10150d] font-medium">{b.name}</span>
                )}
              </React.Fragment>
            ))}
          </nav>
        )}

        {kicker && (
          <div className="inline-flex items-center gap-3 text-[13px] font-medium tracking-[0.02em] text-[#4b5546]">
            <span className="text-[#00BAFF] font-semibold tabular-nums">( {number} )</span>
            <span>{kicker}</span>
          </div>
        )}

        <h1 className="font-medium text-4xl sm:text-5xl lg:text-[64px] text-[#10150d] tracking-[-0.04em] leading-[1.03] max-w-4xl">
          {title}{' '}
          {serifWord && (
            <span className="font-serif italic font-normal text-[#00BAFF]">
              {serifWord}
            </span>
          )}{' '}
          {tail}
        </h1>

        {description && (
          <p className="text-base sm:text-xl text-[#4b5546] leading-relaxed max-w-2xl">
            {description}
          </p>
        )}

        {children && <div className="pt-2">{children}</div>}
      </div>
    </section>
  );
};
