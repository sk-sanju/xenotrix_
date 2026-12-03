import React from 'react';
import { WHY_XENOTRIX } from '../../data/companyData';
import { ScrollReveal, LazyImage } from '../common/ScrollAnimations';
import { GlassCard, SectionHeading } from '../common/GlassUI';

export const WhyXenotrix = () => {
  return (
    <section className="py-24 sm:py-28 bg-[#F4F8FC] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14 relative z-10">
        <ScrollReveal variant="up">
          <SectionHeading
            eyebrow="Why Choose Xenotrix"
            title="Business-focused engineering built for the long term."
            description="We combine modern architecture, user-centric craft, and dedicated technical partnership to turn complex workflows into dependable software."
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Feature Visual Card */}
          <ScrollReveal variant="left" className="lg:col-span-5">
            <div className="glass-panel rounded-3xl p-3 h-full flex flex-col justify-between space-y-4">
              <LazyImage
                src="/assets/choose1.jpg"
                alt="Why Choose Xenotrix — Engineering quality and long-term technical support"
                zoomOnHover
                containerClassName="w-full h-72 lg:h-full min-h-[340px] rounded-2xl overflow-hidden"
                className="w-full h-full object-cover object-center"
              />
              <div className="px-3 pb-2 flex items-center justify-between text-xs text-[#4B5F7D]">
                <span className="font-semibold text-[#008C85]">Xenotrix Engineering Standard</span>
                <span>Mankara, Kerala • Global</span>
              </div>
            </div>
          </ScrollReveal>

          {/* Right Differentiators Glass Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {WHY_XENOTRIX.map((item, idx) => (
              <ScrollReveal key={idx} variant="up" delay={idx * 0.05}>
                <GlassCard interactive className="p-7 h-full flex flex-col justify-between space-y-4">
                  <div className="space-y-2.5">
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#0082B8]">
                      0{idx + 1}
                    </div>
                    <h3 className="font-display text-xl font-medium text-[#050C1F]">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#4B5F7D] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-[#050C1F]/[0.08] text-xs font-semibold text-[#008C85]">
                    {item.metric}
                  </div>
                </GlassCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyXenotrix;
