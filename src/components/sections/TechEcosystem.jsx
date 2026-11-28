import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TECH_ECOSYSTEM } from '../../data/companyData';
import { ScrollReveal } from '../common/ScrollAnimations';

export const TechEcosystem = () => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section id="technology" className="py-24 bg-[#f7f9fa] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Scroll Reveal */}
        <ScrollReveal variant="up" className="max-w-3xl mb-16 space-y-4">
          <h2 className="font-normal text-3xl sm:text-5xl text-[#1f3038] tracking-tight">
            Engineering with modern technology.
          </h2>
          <p className="text-base sm:text-lg text-[#5d6b72] leading-relaxed">
            We build with battle-tested frameworks, distributed microservice patterns, and AI toolchains designed for sub-second performance.
          </p>
        </ScrollReveal>

        {/* Category Tab Rail with Scroll Reveal */}
        <ScrollReveal variant="up" delay={0.1}>
          <div className="flex flex-wrap gap-2.5 mb-10" role="tablist">
            {TECH_ECOSYSTEM.map((cat, idx) => {
              const isSelected = activeTab === idx;
              return (
                <button
                  key={idx}
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(idx)}
                  className={`px-5 py-3 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer flex items-center gap-2 hover:-translate-y-0.5 ${
                    isSelected
                      ? 'bg-[#1f3038] text-white shadow-sm'
                      : 'bg-[#ecf0f2] text-[#1f3038] hover:bg-[#e2e8eb]'
                  }`}
                >
                  <span>{cat.category}</span>
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Selected Tech Detail with Scroll Reveal */}
        <ScrollReveal variant="up" delay={0.16}>
          <div className="p-8 sm:p-12 rounded-xl bg-[#ecf0f2] space-y-6">
            <div className="pb-2">
              <h3 className="text-2xl font-normal text-[#1f3038] tracking-tight">
                {TECH_ECOSYSTEM[activeTab].category} Stack
              </h3>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3"
              >
                {(TECH_ECOSYSTEM[activeTab]?.items || []).map((tech, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-lg bg-white text-center font-medium text-sm text-[#1f3038] hover:shadow-xs transition-all duration-200 hover:-translate-y-0.5"
                  >
                    {tech}
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
};

export default TechEcosystem;
