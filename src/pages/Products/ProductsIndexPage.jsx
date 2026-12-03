import React from 'react';
import { Link } from 'react-router-dom';
import {
  Layers,
  ArrowRight,
  Check,
  BarChart3,
  CreditCard,
  Smartphone,
  GraduationCap,
  Users,
  Music
} from 'lucide-react';
import { SEO } from '../../components/common/SEO';
import { PRODUCTS } from '../../data/companyData';
import { ScrollReveal } from '../../components/common/ScrollAnimations';
import { GlassCard, GlassPanel, GlassButton, GlassBadge, SectionHeading, OverstoryPageHero } from '../../components/common/GlassUI';

export const ProductsIndexPage = () => {
  const productIcons = {
    xenocrm: BarChart3,
    xenofin: CreditCard,
    xenobiz: Smartphone,
    xenoclass: GraduationCap,
    xenohr: Users,
    xenotune: Music
  };

  const handleCardPointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rx = (((y / rect.height) - 0.5) * -14).toFixed(2);
    const ry = (((x / rect.width) - 0.5) * 14).toFixed(2);
    e.currentTarget.style.setProperty('--mx', `${x}px`);
    e.currentTarget.style.setProperty('--my', `${y}px`);
    e.currentTarget.style.setProperty('--rx', `${rx}deg`);
    e.currentTarget.style.setProperty('--ry', `${ry}deg`);
  };

  const handleCardPointerLeave = (e) => {
    e.currentTarget.style.setProperty('--rx', '0deg');
    e.currentTarget.style.setProperty('--ry', '0deg');
  };

  return (
    <>
      <SEO
        title="Proprietary Technology Products — Xenotrix Technologies"
        description="Explore the Xenotrix product ecosystem: XenoCRM, XenoFin, XenoBiz, XenoClass, XenoHR, and Xenotune."
        canonical="https://xenotrix.in/products"
      />
      <OverstoryPageHero
        kicker="Products"
        number="01"
        title="Commercial software suites for"
        serifWord="modern"
        tail="operations."
        description="Proprietary platforms engineered by Xenotrix Technologies to eliminate administrative drag, automate complex workflows, and accelerate commercial growth."
        breadcrumbs={[
          { name: 'Home', item: '/' },
          { name: 'Products', item: '/products' }
        ]}
      />
      <div className="py-16 sm:py-20 bg-[#f4f6f0] text-[#10150d] min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">

          {/* 6 Products Grid */}
          <div className="space-y-8">
            <ScrollReveal variant="up">
              <SectionHeading
                eyebrow="Ecosystem"
                title="Proprietary Software Ecosystem"
                description="Integrated commercial systems available for dedicated enterprise deployment."
              />
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {PRODUCTS.map((product, idx) => {
                const Icon = productIcons[product.id] || Layers;
                return (
                  <ScrollReveal key={product.id} variant="up" delay={(idx % 3) * 0.07}>
                    <div className="h-full group transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5">
                      <GlassCard
                        interactive
                        onMouseMove={handleCardPointerMove}
                        onMouseLeave={handleCardPointerLeave}
                        style={{
                          transform: 'perspective(800px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))',
                          willChange: 'transform'
                        }}
                        className="p-8 h-full flex flex-col justify-between space-y-6 transition-all duration-300 ease-out hover:border-[#00BAFF]/45 hover:shadow-[0_24px_50px_-16px_rgba(0,186,255,0.22)]"
                      >
                        {/* Cursor spotlight */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                          style={{
                            background:
                              'radial-gradient(380px circle at var(--mx, 50%) var(--my, 0%), rgba(0, 186, 255, 0.11), transparent 65%)'
                          }}
                        />

                        <div className="relative z-10 space-y-4">
                          <div className="flex items-center justify-between">
                            <div className="w-12 h-12 rounded-2xl bg-[#00BAFF]/10 border border-[#00BAFF]/25 text-[#00BAFF] flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:-rotate-3 group-hover:bg-[#00BAFF] group-hover:text-white group-hover:border-[#00BAFF] group-hover:shadow-[0_12px_24px_-6px_rgba(0,186,255,0.45)]">
                              <Icon className="w-5 h-5 transition-transform duration-300 group-hover:scale-105" />
                            </div>
                            <GlassBadge variant="turquoise">{product.badge}</GlassBadge>
                          </div>

                          <div>
                            <h3 className="font-display font-semibold text-2xl text-[#10150d] group-hover:text-[#00BAFF] transition-colors duration-300">
                              {product.name}
                            </h3>
                            <p className="text-xs font-medium text-[#00BAFF] mt-1">{product.tagline}</p>
                          </div>

                          <p className="text-sm text-[#4b5546] leading-relaxed">{product.description}</p>

                          <div className="space-y-2 pt-3 border-t border-[#10150d]/10">
                            {product.features.slice(0, 3).map((feat, fIdx) => (
                              <div key={fIdx} className="flex items-start gap-2 text-xs text-[#10150d]/90 font-medium">
                                <Check className="w-4 h-4 text-[#00BAFF] shrink-0 mt-0.5" />
                                <span>{feat}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="relative z-10 pt-4 border-t border-[#10150d]/10 flex items-center justify-between">
                          <span className="text-xs text-[#4b5546]">{product.statusLabel}</span>
                          <Link
                            to={product.ctaLink}
                            className="inline-flex items-center gap-2 text-sm font-semibold text-[#00BAFF] hover:text-[#00BAFF] transition-colors"
                          >
                            <span>Specifications</span>
                            <span className="w-8 h-8 rounded-full bg-[#00BAFF]/10 border border-[#00BAFF]/20 flex items-center justify-center transition-all duration-300 group-hover:bg-[#00BAFF] group-hover:text-white group-hover:border-[#00BAFF] group-hover:translate-x-1">
                              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                            </span>
                          </Link>
                        </div>
                      </GlassCard>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>

          {/* Contact Banner */}
          <ScrollReveal variant="scale">
            <GlassPanel className="p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-2 max-w-xl">
                <h3 className="font-display font-medium text-2xl sm:text-3xl text-[#10150d]">
                  Need a customized platform license?
                </h3>
                <p className="text-sm sm:text-base text-[#4b5546]">
                  We deploy our proprietary platforms as managed dedicated instances with tailored integrations into your existing ERP, payment gateways, and databases.
                </p>
              </div>
              <GlassButton to="/contact" variant="primary" className="shrink-0">
                <span>Schedule Architecture Demo</span>
                <ArrowRight className="w-4 h-4" />
              </GlassButton>
            </GlassPanel>
          </ScrollReveal>
        </div>
      </div>
    </>
  );
};

export default ProductsIndexPage;
