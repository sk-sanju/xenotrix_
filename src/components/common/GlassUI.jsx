import React from 'react';
import { Link } from 'react-router-dom';

/**
 * Overstory Autumn Editorial UI Primitives for Subpages
 */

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
      {interactive && <div aria-hidden="true" className="glass-card-spotlight" />}
      {children}
    </div>
  );
};

export const GlassPanel = ({ children, className = '', ...props }) => {
  return (
    <div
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
