import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Eye, Sparkles } from 'lucide-react';
import { ScrollReveal } from '../common/ScrollAnimations';
import { GlassCard, GlassPanel, SectionHeading } from '../common/GlassUI';
import { COMPANY_INFO } from '../../data/companyData';

export const IntroStatement = () => {
  return (
    <section id="about" className="py-24 sm:py-28 bg-[#F4F8FC] relative overflow-hidden">
      {/* Decorative Geometric Elements */}
      <div
        className="hidden lg:block absolute top-16 right-12 w-40 h-40 rounded-full border border-[#00BAFF]/15 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="hidden lg:block absolute bottom-12 left-10 w-24 h-24 rounded-2xl border border-[#050C1F]/10 rotate-12 pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 relative z-10">
        {/* Asymmetric Editorial Top Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <ScrollReveal variant="up" className="lg:col-span-7 space-y-6">
            <SectionHeading
              eyebrow="About Xenotrix"
              title="A modern technology & digital transformation company."
              description={COMPANY_INFO.description}
            />

            <p className="text-sm sm:text-base text-[#4B5F7D] leading-relaxed max-w-2xl">
              Founded in {COMPANY_INFO.founded} in Mankara, Palakkad, Kerala by Sanjay S, Abi C R, and Hari Govind, Xenotrix operates on a dual-engine model: building proprietary commercial software platforms while engineering bespoke, resilient systems for ambitious organizations.
            </p>

            <div className="pt-2">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0082B8] hover:text-[#008C85] transition-colors group"
              >
                <span>Explore Company Philosophy & Leadership</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </ScrollReveal>

          {/* Right Editorial Glass Information Panel */}
          <ScrollReveal variant="right" delay={0.1} className="lg:col-span-5">
            <GlassPanel className="p-7 sm:p-8 space-y-5">
              <div className="flex items-center justify-between border-b border-[#050C1F]/10 pb-4">
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#008C85]">
                  Brand Philosophy
                </span>
                <Sparkles className="w-4 h-4 text-[#0082B8]" />
              </div>

              <h3 className="font-display text-xl sm:text-2xl font-medium text-[#050C1F] leading-snug">
                "Innovative for Future — technology engineered to outlast trends."
              </h3>

              <p className="text-sm text-[#4B5F7D] leading-relaxed">
                We reject disposable templates and brittle prototypes. Every database schema, API gateway, and user interface is architected for maintainability, clarity, and commercial longevity.
              </p>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="p-3.5 rounded-xl bg-white/75 border border-[#050C1F]/[0.08]">
                  <div className="text-xs text-[#4B5F7D]">Founded</div>
                  <div className="text-base font-semibold text-[#050C1F] mt-0.5">{COMPANY_INFO.founded}</div>
                </div>
                <div className="p-3.5 rounded-xl bg-white/75 border border-[#050C1F]/[0.08]">
                  <div className="text-xs text-[#4B5F7D]">Base</div>
                  <div className="text-base font-semibold text-[#050C1F] mt-0.5">Palakkad, Kerala</div>
                </div>
              </div>
            </GlassPanel>
          </ScrollReveal>
        </div>

        {/* Mission & Vision Glass Blocks */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          <ScrollReveal variant="up" delay={0.05}>
            <GlassCard interactive className="p-8 h-full space-y-4">
              <div className="w-11 h-11 rounded-xl bg-[#00BAFF]/15 border border-[#00BAFF]/30 text-[#0082B8] flex items-center justify-center">
                <Compass className="w-5 h-5" />
              </div>
              <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0082B8]">
                Our Mission
              </div>
              <h3 className="font-display text-2xl font-medium text-[#050C1F]">
                Eliminate operational friction with dependable software.
              </h3>
              <p className="text-sm sm:text-base text-[#4B5F7D] leading-relaxed">
                To empower businesses—from growing regional enterprises to modern SaaS teams—with scalable platforms, intelligent automation, and clean digital experiences that create measurable operational clarity.
              </p>
            </GlassCard>
          </ScrollReveal>

          <ScrollReveal variant="up" delay={0.12}>
            <GlassCard interactive className="p-8 h-full space-y-4">
              <div className="w-11 h-11 rounded-xl bg-[#00D4FF]/15 border border-[#00D4FF]/30 text-[#008C85] flex items-center justify-center">
                <Eye className="w-5 h-5" />
              </div>
              <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#008C85]">
                Our Vision
              </div>
              <h3 className="font-display text-2xl font-medium text-[#050C1F]">
                Shape tomorrow's digital infrastructure from Kerala to the world.
              </h3>
              <p className="text-sm sm:text-base text-[#4B5F7D] leading-relaxed">
                To build a globally respected technology house originating in Kerala—known for proprietary software suites like XenoCRM and XenoFin alongside uncompromising custom software engineering.
              </p>
            </GlassCard>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default IntroStatement;
