import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { SOLUTIONS } from '../../data/companyData';
import { ScrollReveal } from '../common/ScrollAnimations';
import { GlassPanel, GlassButton, SectionHeading } from '../common/GlassUI';

export const SolutionsSection = () => {
  const [activeSolution, setActiveSolution] = useState(0);
  const sol = SOLUTIONS[activeSolution];

  return (
    <section id="solutions" className="py-24 sm:py-28 bg-[#F4F8FC] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
        <ScrollReveal variant="up">
          <SectionHeading
            eyebrow="Business Solutions"
            title="Solutions built around operational clarity."
            description="Targeted technological platforms designed to improve operating velocity, reduce manual overhead, and scale revenue."
          />
        </ScrollReveal>

        <ScrollReveal variant="up" delay={0.08}>
          <div className="flex flex-wrap gap-2.5" role="tablist">
            {SOLUTIONS.map((item, idx) => {
              const isSelected = activeSolution === idx;
              return (
                <button
                  key={item.id}
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveSolution(idx)}
                  className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? 'bg-gradient-to-r from-[#00BAFF] to-[#00D4FF] text-[#050C1F] font-semibold shadow-[0_6px_22px_rgba(0,186,255,0.28)]'
                      : 'glass-pill text-[#4B5F7D] hover:text-[#050C1F] hover:border-[#00BAFF]/40'
                  }`}
                >
                  {item.title}
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        <ScrollReveal variant="up" delay={0.14}>
          <GlassPanel className="p-7 sm:p-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSolution}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
                className="space-y-8"
              >
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                  <div className="space-y-3 max-w-2xl">
                    <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#050C1F]">
                      {sol.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#4B5F7D] leading-relaxed">
                      {sol.headline}
                    </p>
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#008C85]">
                      Powered by {sol.relatedProduct}
                    </div>
                  </div>

                  <GlassButton to="/solutions" variant="secondary" className="shrink-0">
                    <span>Explore Solutions</span>
                    <ArrowRight className="w-4 h-4" />
                  </GlassButton>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {sol.capabilities.map((cap, i) => (
                    <div
                      key={i}
                      className="p-4 rounded-xl bg-white/75 border border-[#050C1F]/[0.08] text-sm font-medium text-[#050C1F]/90 flex items-center gap-3"
                    >
                      <span className="w-2 h-2 rounded-full bg-[#00BAFF] shrink-0 shadow-[0_0_8px_#00BAFF]" />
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

export default SolutionsSection;
