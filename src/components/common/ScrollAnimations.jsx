import React, { useState, useEffect, useRef } from 'react';
import { ArrowUp } from 'lucide-react';

/**
 * Top reading scroll progress bar
 * Smoothly tracks user scroll position across any page via native requestAnimationFrame
 */
export const ScrollProgressBar = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let ticking = false;

    const updateScroll = () => {
      const scrollTotal = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollTotal > 0) {
        setProgress(Math.min(100, Math.max(0, (window.scrollY / scrollTotal) * 100)));
      }
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScroll);
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    updateScroll();

    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#0d7480] via-[#0284c7] to-[#38bdf8] origin-left z-50 pointer-events-none transition-transform duration-75 ease-out"
      style={{ transform: `scaleX(${progress / 100})`, transformOrigin: '0% 50%' }}
    />
  );
};

/**
 * Floating Scroll-to-Top Button
 * Appears smoothly when scrolled past 280px with 1-click jump back to top
 */
export const ScrollToTopButton = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 280);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      onClick={scrollToTop}
      aria-label="Scroll to top of page"
      className={`fixed bottom-6 right-6 z-40 p-3 rounded-full bg-[#1f3038] hover:bg-[#0d7480] text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 focus:outline-none cursor-pointer flex items-center justify-center group ${
        visible ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
    >
      <ArrowUp className="w-4 h-4 transition-transform group-hover:-translate-y-0.5" />
    </button>
  );
};

/**
 * Non-blocking, fail-safe scroll-triggered reveal animation component
 * Content is ALWAYS readable and visible (never 0% opacity trap),
 * gently elevating into view as the user scrolls.
 */
export const ScrollReveal = ({
  children,
  variant = 'up', // 'up' | 'down' | 'left' | 'right' | 'fade' | 'scale'
  delay = 0,
  duration = 0.5,
  className = '',
  style = {}
}) => {
  const ref = useRef(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    if (!('IntersectionObserver' in window)) {
      setIsInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: '60px 0px 0px 0px', threshold: 0.05 }
    );

    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const getInitialTransform = () => {
    switch (variant) {
      case 'left':
        return 'translateX(-16px)';
      case 'right':
        return 'translateX(16px)';
      case 'down':
        return 'translateY(-14px)';
      case 'scale':
        return 'scale(0.98)';
      case 'fade':
        return 'none';
      case 'up':
      default:
        return 'translateY(14px)';
    }
  };

  return (
    <div
      ref={ref}
      className={className}
      style={{
        ...style,
        opacity: isInView ? 1 : 0.88,
        transform: isInView ? 'none' : getInitialTransform(),
        transitionProperty: 'opacity, transform',
        transitionDuration: `${duration}s`,
        transitionTimingFunction: 'cubic-bezier(0.21, 0.47, 0.32, 0.98)',
        transitionDelay: `${delay}s`
      }}
    >
      {children}
    </div>
  );
};

/**
 * Stagger container wrapper
 */
export const ScrollStagger = ({
  children,
  staggerDelay = 0.08,
  threshold = 0.05,
  once = true,
  className = ''
}) => {
  return <div className={className}>{children}</div>;
};

/**
 * Stagger child item wrapper
 */
export const ScrollStaggerItem = ({
  children,
  variant = 'up',
  duration = 0.5,
  className = ''
}) => {
  return <div className={className}>{children}</div>;
};

/**
 * High-performance Lazy Image with native lazy loading and smooth hover zoom
 * Eliminates missing image bugs, hydration mismatches, and stuck skeleton states
 */
export const LazyImage = ({
  src,
  alt,
  className = '',
  containerClassName = '',
  zoomOnHover = false,
  width,
  height,
  ...props
}) => {
  return (
    <div
      className={`relative overflow-hidden bg-[#e2e8eb] ${containerClassName}`}
      style={{ width: width || 'auto', height: height || 'auto' }}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        className={`w-full h-full object-cover transition-transform duration-500 ease-out ${
          zoomOnHover ? 'hover:scale-105' : ''
        } ${className}`}
        {...props}
      />
    </div>
  );
};

export default {
  ScrollProgressBar,
  ScrollToTopButton,
  ScrollReveal,
  ScrollStagger,
  ScrollStaggerItem,
  LazyImage
};
