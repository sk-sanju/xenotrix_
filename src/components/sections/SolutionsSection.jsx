import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { SOLUTIONS } from '../../data/companyData';
import { ScrollReveal } from '../common/ScrollAnimations';

export const SolutionsSection = () => {
  const [activeSolution, setActiveSolution] = useState(0);
  const sol = SOLUTIONS[activeSolution];

  return (
    <section id="solutions" className="py-24 bg-[#f7f9fa] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Scroll Reveal */}
        <ScrollReveal variant="up" className="max-w-3xl mb-16 space-y-4">
          <h2 className="font-normal text-3xl sm:text-5xl text-[#1f3038] tracking-tight">
            Solutions built around your business.
          </h2>
          <p className="text-base sm:text-lg text-[#1f3038] leading-relaxed">
            We engineer targeted technological platforms that directly improve operating velocity, reduce overhead, and scale revenue.
          </p>
        </ScrollReveal>

        {/* Solution Selector Tab Rail with Scroll Reveal */}
        <ScrollReveal variant="up" delay={0.1}>
          <div className="flex flex-wrap gap-2.5 mb-10" role="tablist">
            {SOLUTIONS.map((item, idx) => {
              const isSelected = activeSolution === idx;
              return (
                <button
                  key={item.id}
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveSolution(idx)}
                  className={`px-5 py-3 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer flex items-center gap-2 hover:-translate-y-0.5 ${
                    isSelected
                      ? 'bg-[#1f3038] text-white shadow-sm'
                      : 'bg-[#ecf0f2] text-[#1f3038] hover:bg-[#e2e8eb]'
                  }`}
                >
                  <span>{item.title}</span>
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Selected Solution Detail View with Scroll Reveal */}
        <ScrollReveal variant="up" delay={0.16}>
          <div className="p-8 sm:p-12 rounded-xl bg-[#ecf0f2] space-y-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSolution}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                className="space-y-8"
              >
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pb-2">
                  <div className="space-y-3 max-w-2xl">
                    <h3 className="text-2xl sm:text-3xl font-normal text-[#1f3038] tracking-tight">
                      {sol.title}
                    </h3>
                    <p className="text-base text-[#1f3038] leading-relaxed">
                      {sol.headline}
                    </p>
                    <div className="text-sm font-medium text-[#0d7480]">
                      Powered by {sol.relatedProduct}
                    </div>
                  </div>

                  <Link
                    to="/solutions"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded bg-[#1f3038] hover:bg-[#0d7480] text-white text-sm font-medium transition-colors shrink-0"
                  >
                    <span>View Solutions Directory</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
                  {sol.capabilities.map((cap, i) => (
                    <div
                      key={i}
                      className="p-5 rounded-lg bg-white text-sm font-medium text-[#1f3038] flex items-center gap-3 hover:shadow-xs transition-shadow"
                    >
                      <span className="w-2 h-2 rounded-full bg-[#0d7480] shrink-0" />
                      <span>{cap}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
};

export default SolutionsSection;
