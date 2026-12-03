import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FAQS } from '../../data/companyData';
import { ScrollReveal } from '../common/ScrollAnimations';
import { GlassPanel, SectionHeading } from '../common/GlassUI';

export const FAQAccordion = () => {
  const [selectedIdx, setSelectedIdx] = useState(0);

  return (
    <section className="py-24 sm:py-28 bg-[#EAF2FA]/55 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14 relative z-10">
        <ScrollReveal variant="up">
          <SectionHeading
            eyebrow="FAQ"
            title="Frequently Asked Questions"
            description="Transparent answers about our products, engineering lifecycle, and client engagements."
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Question Index */}
          <ScrollReveal variant="left" className="lg:col-span-5 space-y-2.5">
            {FAQS.map((faq, idx) => {
              const isSelected = selectedIdx === idx;
              return (
                <button
                  key={idx}
                  onClick={() => setSelectedIdx(idx)}
                  className={`w-full text-left py-3.5 px-4 rounded-xl flex items-center gap-3 transition-all cursor-pointer text-sm sm:text-base ${
                    isSelected
                      ? 'glass-card border-[#00BAFF]/45 text-[#050C1F] font-medium shadow-[0_8px_24px_rgba(0,186,255,0.12)]'
                      : 'text-[#4B5F7D] hover:text-[#050C1F] hover:bg-[#050C1F]/[0.04]'
                  }`}
                >
                  <span
                    className={`w-2 h-2 rounded-full shrink-0 transition-colors ${
                      isSelected ? 'bg-[#00BAFF] shadow-[0_0_8px_#00BAFF]' : 'bg-white/20'
                    }`}
                  />
                  <span className="leading-snug">{faq.q}</span>
                </button>
              );
            })}
          </ScrollReveal>

          {/* Sticky Answer Pane */}
          <div className="lg:col-span-7 lg:sticky lg:top-28">
            <GlassPanel className="p-8 sm:p-11 space-y-5">
              <span className="inline-block text-[11px] uppercase tracking-[0.18em] font-semibold text-[#008C85] bg-[#00D4FF]/10 border border-[#00D4FF]/25 px-3 py-1 rounded-full">
                Answer
              </span>

              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedIdx}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4"
                >
                  <h3 className="font-display text-xl sm:text-2xl font-medium text-[#050C1F] leading-snug">
                    {FAQS[selectedIdx].q}
                  </h3>
                  <p className="text-sm sm:text-base text-[#4B5F7D] leading-relaxed">
                    {FAQS[selectedIdx].a}
                  </p>
                </motion.div>
              </AnimatePresence>
            </GlassPanel>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQAccordion;
