import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Sparkles, Layers, Cpu, ShieldCheck, Terminal, Activity } from 'lucide-react';
import { PRODUCTS } from '../../data/companyData';
import { GlassButton, GlassBadge } from '../common/GlassUI';

export const Hero = () => {
  const [activeTab, setActiveTab] = useState(0);
  const heroProducts = PRODUCTS.slice(0, 4);
  const activeProduct = heroProducts[activeTab];

  return (
    <section className="relative min-h-[94vh] lg:min-h-screen flex items-center pt-32 pb-20 overflow-hidden bg-[#F4F8FC]">
      {/* Architectural Grid & Ambient Cyan/Turquoise Orbs */}
      <div className="absolute inset-0 bg-glass-grid opacity-60 pointer-events-none" aria-hidden="true" />
      <div
        className="absolute top-16 left-[8%] w-[420px] h-[420px] rounded-full bg-[#00BAFF]/15 blur-[130px] animate-pulse-glow pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-10 right-[6%] w-[460px] h-[460px] rounded-full bg-[#00D4FF]/12 blur-[140px] animate-pulse-glow pointer-events-none"
        aria-hidden="true"
      />

      {/* Abstract Translucent Geometric Glass Shapes */}
      <div
        className="hidden lg:block absolute top-28 right-[42%] w-28 h-28 rounded-3xl border border-[#050C1F]/12 bg-gradient-to-br from-[#00BAFF]/15 to-transparent backdrop-blur-md rotate-12 animate-float-slow pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="hidden lg:block absolute bottom-24 left-[44%] w-20 h-20 rounded-2xl border border-[#00D4FF]/25 bg-gradient-to-tr from-[#00D4FF]/15 to-transparent backdrop-blur-md -rotate-12 animate-float-reverse pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Editorial Typography & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="lg:col-span-6 space-y-7 text-left"
          >
            <GlassBadge variant="turquoise" className="px-3.5 py-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span className="uppercase tracking-[0.18em] text-[11px] font-semibold">
                Innovative for Future
              </span>
            </GlassBadge>

            <h1 className="font-display font-semibold text-[40px] sm:text-[54px] lg:text-[64px] leading-[1.03] tracking-tight text-[#050C1F]">
              Engineering Tomorrow's{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0082B8] via-[#00BAFF] to-[#00A89E]">
                Digital Possibilities.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[#4B5F7D] leading-relaxed max-w-xl">
              We build intelligent digital experiences, scalable software solutions, and technology that helps businesses move forward.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <GlassButton href="#services" variant="primary">
                <span>Explore Our Services</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </GlassButton>

              <GlassButton to="/contact" variant="secondary">
                <span>Start a Project</span>
              </GlassButton>
            </div>

            {/* Verified Architecture Pillars */}
            <div className="grid grid-cols-3 gap-3 pt-4 max-w-lg">
              {[
                { label: 'Proprietary Suites', value: '6 Platforms' },
                { label: 'Architecture', value: 'Cloud & AI' },
                { label: 'Headquarters', value: 'Kerala, IN' }
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl bg-white/70 border border-[#050C1F]/[0.08] backdrop-blur-md"
                >
                  <div className="text-[11px] text-[#4B5F7D]">{item.label}</div>
                  <div className="text-sm font-semibold text-[#050C1F] mt-0.5">{item.value}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Layered Futuristic Glass Composition */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="lg:col-span-6 relative"
          >
            {/* Floating Top-Right Glass Pill */}
            <div className="hidden sm:flex items-center gap-2.5 px-4 py-2.5 rounded-2xl glass-pill absolute -top-5 -right-2 z-20 animate-float-slow shadow-[0_12px_30px_rgba(0,0,0,0.4)]">
              <span className="w-2 h-2 rounded-full bg-[#00D4FF] animate-pulse shadow-[0_0_8px_#00D4FF]" />
              <span className="text-xs font-medium text-[#050C1F]">Xenotrix Core Runtime</span>
            </div>

            {/* Main Frosted Glass Console */}
            <div className="glass-panel rounded-3xl p-5 sm:p-7 space-y-5 relative z-10">
              {/* Inner top reflection */}
              <div
                className="absolute top-0 inset-x-8 h-[1px] bg-gradient-to-r from-transparent via-[#00BAFF]/60 to-transparent"
                aria-hidden="true"
              />

              {/* Window Chrome & Product Tabs */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#050C1F]/10">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#050C1F]/20" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#050C1F]/20" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#00BAFF]/70" />
                  <span className="text-xs text-[#4B5F7D] font-medium ml-2 flex items-center gap-1.5">
                    <Terminal className="w-3.5 h-3.5 text-[#0082B8]" />
                    xenotrix.in/ecosystem
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {heroProducts.map((p, idx) => (
                    <button
                      key={p.id}
                      onClick={() => setActiveTab(idx)}
                      className={`px-3 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                        activeTab === idx
                          ? 'bg-gradient-to-r from-[#00BAFF] to-[#00D4FF] text-[#050C1F] font-semibold shadow-[0_0_16px_rgba(0,186,255,0.35)]'
                          : 'bg-[#050C1F]/[0.04] text-[#4B5F7D] hover:text-[#050C1F] hover:bg-[#050C1F]/[0.06]'
                      }`}
                    >
                      {p.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Active Product Glass Viewport */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProduct.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-5"
                >
                  <div className="p-5 rounded-2xl bg-white/75 border border-[#050C1F]/[0.08] space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#0082B8]">
                        {activeProduct.category}
                      </span>
                      <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-[#00D4FF]/10 text-[#008C85] border border-[#00D4FF]/25">
                        {activeProduct.statusLabel}
                      </span>
                    </div>
                    <h3 className="font-display text-2xl font-semibold text-[#050C1F]">
                      {activeProduct.name}
                    </h3>
                    <p className="text-sm text-[#4B5F7D] leading-relaxed">
                      {activeProduct.tagline}
                    </p>
                  </div>

                  {/* Capabilities Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {activeProduct.features.slice(0, 4).map((feat, i) => (
                      <div
                        key={i}
                        className="p-3 rounded-xl bg-white/60 border border-[#050C1F]/[0.08] text-xs text-[#050C1F]/90 flex items-center gap-2.5"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#00BAFF] shrink-0" />
                        <span className="truncate">{feat}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech Stack & Action */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#050C1F]/10">
                    <div className="flex flex-wrap gap-1.5">
                      {activeProduct.techStack.slice(0, 3).map((t, i) => (
                        <span
                          key={i}
                          className="px-2.5 py-1 rounded-lg bg-white/85 border border-[#050C1F]/10 text-[11px] text-[#4B5F7D]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <Link
                      to={activeProduct.ctaLink}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0082B8] hover:text-[#008C85] transition-colors"
                    >
                      <span>View Architecture</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Floating Bottom-Left Glass Telemetry Badge */}
            <div className="hidden sm:flex items-center gap-3 px-4 py-3 rounded-2xl glass-pill absolute -bottom-5 -left-4 z-20 animate-float-reverse shadow-[0_14px_34px_rgba(0,0,0,0.45)]">
              <div className="p-2 rounded-xl bg-[#00BAFF]/15 text-[#0082B8] border border-[#00BAFF]/30">
                <Cpu className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[11px] text-[#4B5F7D]">Engineering Stack</div>
                <div className="text-xs font-semibold text-[#050C1F]">Full-Stack • AI • Cloud</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
