import React from 'react';
import { DEVELOPMENT_PROCESS } from '../../data/companyData';
import { ScrollReveal } from '../common/ScrollAnimations';
import { GlassCard, SectionHeading } from '../common/GlassUI';

export const ProcessTimeline = () => {
  return (
    <section className="py-24 sm:py-28 bg-[#EAF2FA]/55 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14 relative z-10">
        <ScrollReveal variant="up">
          <SectionHeading
            eyebrow="Execution Methodology"
            title="From idea to production impact."
            description="A disciplined 6-stage engineering workflow engineered for architectural clarity, security, and predictable delivery."
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {DEVELOPMENT_PROCESS.map((item, idx) => (
            <ScrollReveal key={idx} variant="up" delay={idx * 0.06}>
              <GlassCard interactive className="p-7 sm:p-8 h-full flex flex-col justify-between space-y-5">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-widest text-[#0082B8]">
                      Phase {item.step}
                    </span>
                    <span className="text-xs font-medium text-[#008C85] bg-[#00D4FF]/10 border border-[#00D4FF]/25 px-2.5 py-0.5 rounded-full">
                      {item.tag}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-medium text-[#050C1F]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#4B5F7D] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </GlassCard>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessTimeline;
