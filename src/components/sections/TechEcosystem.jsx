import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code2, Server, Smartphone, Cpu, Database, Cloud } from 'lucide-react';
import { TECH_ECOSYSTEM } from '../../data/companyData';
import { ScrollReveal } from '../common/ScrollAnimations';
import { GlassPanel, SectionHeading } from '../common/GlassUI';

export const TechEcosystem = () => {
  const [activeTab, setActiveTab] = useState(0);

  const categoryIcons = {
    Frontend: Code2,
    Backend: Server,
    Mobile: Smartphone,
    'AI & Intelligence': Cpu,
    'Databases & Storage': Database,
    'Cloud & Infrastructure': Cloud
  };

  const displayLabels = {
    'AI & Intelligence': 'AI & Machine Learning',
    'Databases & Storage': 'Databases',
    'Cloud & Infrastructure': 'Cloud & DevOps'
  };

  return (
    <section id="technology" className="py-24 sm:py-28 bg-[#EAF2FA]/55 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
        <ScrollReveal variant="up">
          <SectionHeading
            eyebrow="Technology Ecosystem"
            title="Modern stack engineered for reliability."
            description="Battle-tested frameworks, distributed microservice patterns, and AI toolchains built for speed and clarity."
          />
        </ScrollReveal>

        {/* Interactive Category Tabs */}
        <ScrollReveal variant="up" delay={0.08}>
          <div className="flex flex-wrap gap-2.5" role="tablist">
            {TECH_ECOSYSTEM.map((cat, idx) => {
              const isSelected = activeTab === idx;
              const Icon = categoryIcons[cat.category] || Code2;
              const label = displayLabels[cat.category] || cat.category;
              return (
                <button
                  key={idx}
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(idx)}
                  className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer flex items-center gap-2 ${
                    isSelected
                      ? 'bg-gradient-to-r from-[#00BAFF] to-[#00D4FF] text-[#050C1F] font-semibold shadow-[0_6px_22px_rgba(0,186,255,0.28)]'
                      : 'glass-pill text-[#4B5F7D] hover:text-[#050C1F] hover:border-[#00BAFF]/40'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Floating Technology Panel */}
        <ScrollReveal variant="up" delay={0.14}>
          <GlassPanel className="p-7 sm:p-10 space-y-6">
            <div className="flex items-center justify-between border-b border-[#050C1F]/10 pb-4">
              <h3 className="font-display text-xl sm:text-2xl font-medium text-[#050C1F]">
                {displayLabels[TECH_ECOSYSTEM[activeTab]?.category] || TECH_ECOSYSTEM[activeTab]?.category} Stack
              </h3>
              <span className="text-xs font-medium text-[#008C85]">
                {(TECH_ECOSYSTEM[activeTab]?.items || []).length} Core Technologies
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5"
              >
                {(TECH_ECOSYSTEM[activeTab]?.items || []).map((tech, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-white/75 border border-[#050C1F]/[0.08] hover:border-[#00BAFF]/45 hover:bg-white/85 transition-all duration-200 hover:-translate-y-0.5 flex items-center gap-3 group"
                  >
                    <span className="w-2 h-2 rounded-full bg-gradient-to-r from-[#0082B8] to-[#00A89E] shrink-0 group-hover:shadow-[0_0_8px_#00BAFF]" />
                    <span className="text-sm font-medium text-[#050C1F]">{tech}</span>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </GlassPanel>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default TechEcosystem;
