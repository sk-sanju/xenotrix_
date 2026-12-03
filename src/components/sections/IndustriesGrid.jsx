import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { INDUSTRIES } from '../../data/companyData';
import { ScrollReveal } from '../common/ScrollAnimations';
import { GlassPanel, GlassButton, SectionHeading } from '../common/GlassUI';

export const IndustriesGrid = () => {
  const [selectedIndustry, setSelectedIndustry] = useState(0);
  const current = INDUSTRIES[selectedIndustry];

  return (
    <section id="industries" className="py-24 sm:py-28 bg-[#EAF2FA]/55 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
        <ScrollReveal variant="up">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Industry Domains"
              title="Technology across diverse verticals."
              description="Tailored software, AI automations, and scalable digital platforms engineered for industry-specific realities."
            />

            <Link
              to="/industries"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0082B8] hover:text-[#008C85] transition-colors shrink-0 group"
            >
              <span>All 11 Sector Practices</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </ScrollReveal>

        <ScrollReveal variant="up" delay={0.08}>
          <div className="flex flex-wrap gap-2" role="tablist">
            {INDUSTRIES.map((ind, idx) => {
              const isSelected = selectedIndustry === idx;
              return (
                <button
                  key={ind.id}
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedIndustry(idx)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? 'bg-gradient-to-r from-[#00BAFF] to-[#00D4FF] text-[#050C1F] font-semibold shadow-[0_4px_18px_rgba(0,186,255,0.28)]'
                      : 'glass-pill text-[#4B5F7D] hover:text-[#050C1F] hover:border-[#00BAFF]/40'
                  }`}
                >
                  {ind.name}
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        <ScrollReveal variant="up" delay={0.14}>
          <GlassPanel className="p-7 sm:p-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
              >
                <div className="lg:col-span-6 space-y-5">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#008C85]">
                    Sector Practice
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#050C1F]">
                    {current.name}
                  </h3>
                  <p className="text-sm sm:text-base text-[#4B5F7D] leading-relaxed">
                    {current.tagline}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {current.services.map((s, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 rounded-lg bg-[#050C1F]/[0.04] border border-[#050C1F]/10 text-xs text-[#050C1F]/90"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                  <div className="pt-2">
                    <GlassButton to={`/industries/${current.slug}`} variant="secondary">
                      <span>Explore {current.name} Solutions</span>
                      <ArrowRight className="w-4 h-4" />
                    </GlassButton>
                  </div>
                </div>

                <div className="lg:col-span-6 space-y-3">
                  {current.capabilities.map((cap, i) => (
                    <div
                      key={i}
                      className="p-4 rounded-xl bg-white/75 border border-[#050C1F]/[0.08] flex items-start gap-3 text-sm text-[#050C1F]/90"
                    >
                      <Check className="w-4 h-4 text-[#0082B8] shrink-0 mt-0.5" />
                      <span>{cap}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </GlassPanel>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default IndustriesGrid;
