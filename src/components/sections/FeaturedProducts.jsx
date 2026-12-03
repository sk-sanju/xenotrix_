import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Check, Layers, Shield, Zap } from 'lucide-react';
import { PRODUCTS } from '../../data/companyData';
import { ScrollReveal } from '../common/ScrollAnimations';
import { GlassPanel, GlassBadge, GlassButton, SectionHeading } from '../common/GlassUI';

export const FeaturedProducts = () => {
  const [selectedProduct, setSelectedProduct] = useState(PRODUCTS[0]);

  return (
    <section id="products" className="py-24 sm:py-28 bg-[#F4F8FC] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
        {/* Header */}
        <ScrollReveal variant="up">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Proprietary Products"
              title="Commercial software suites built to scale."
              description="Our flagship platforms—including XenoCRM, XenoFin, XenoBiz, XenoClass, XenoHR, and Xenotune—engineered for modern operational velocity."
            />

            <Link
              to="/products"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0082B8] hover:text-[#008C85] transition-colors shrink-0 group"
            >
              <span>View All 6 Products</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </ScrollReveal>

        {/* Product Selector Tab Rail */}
        <ScrollReveal variant="up" delay={0.08}>
          <div className="flex flex-wrap gap-2.5" role="tablist">
            {PRODUCTS.map((prod) => {
              const isSelected = selectedProduct.id === prod.id;
              return (
                <button
                  key={prod.id}
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedProduct(prod)}
                  className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer flex items-center gap-2 ${
                    isSelected
                      ? 'bg-gradient-to-r from-[#00BAFF] to-[#00D4FF] text-[#050C1F] font-semibold shadow-[0_6px_24px_rgba(0,186,255,0.3)]'
                      : 'glass-pill text-[#4B5F7D] hover:text-[#050C1F] hover:border-[#00BAFF]/40'
                  }`}
                >
                  <span>{prod.name}</span>
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Glass Product Showcase Panel */}
        <ScrollReveal variant="up" delay={0.14}>
          <GlassPanel className="p-7 sm:p-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedProduct.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22, ease: 'easeOut' }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
              >
                {/* Left Column: Product Details */}
                <div className="lg:col-span-6 space-y-6">
                  <div className="flex flex-wrap items-center gap-3">
                    <GlassBadge variant="cyan">{selectedProduct.category}</GlassBadge>
                    <GlassBadge variant="turquoise">{selectedProduct.statusLabel}</GlassBadge>
                  </div>

                  <div>
                    <h3 className="font-display text-3xl sm:text-4xl font-semibold text-[#050C1F] tracking-tight">
                      {selectedProduct.name}
                    </h3>
                    <p className="text-[#008C85] font-medium text-base mt-2">
                      {selectedProduct.tagline}
                    </p>
                  </div>

                  <p className="text-[#4B5F7D] text-sm sm:text-base leading-relaxed">
                    {selectedProduct.description}
                  </p>

                  {/* Features */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                    {selectedProduct.features.map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-sm text-[#050C1F]/90">
                        <Check className="w-4 h-4 text-[#0082B8] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap items-center gap-4 pt-3">
                    <GlassButton to={selectedProduct.ctaLink} variant="primary">
                      <span>View {selectedProduct.name}</span>
                      <ArrowRight className="w-4 h-4" />
                    </GlassButton>

                    <GlassButton to="/contact" variant="secondary">
                      <span>Request Demo</span>
                    </GlassButton>
                  </div>
                </div>

                {/* Right Column: Glass Architecture & Tech Card */}
                <div className="lg:col-span-6">
                  <div className="rounded-2xl bg-white/75 border border-[#050C1F]/10 p-6 sm:p-8 space-y-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
                    <div className="flex items-center justify-between pb-3 border-b border-[#050C1F]/10 text-xs text-[#4B5F7D]">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-[#00D4FF] shadow-[0_0_8px_#00D4FF]" />
                        <span>app.xenotrix.in/{selectedProduct.id}</span>
                      </div>
                      <span className="text-[#0082B8] font-semibold">Suite Architecture</span>
                    </div>

                    {/* Metrics Strip from verified companyData */}
                    <div className="grid grid-cols-3 gap-3">
                      {selectedProduct.metrics.map((m, idx) => (
                        <div
                          key={idx}
                          className="p-3.5 rounded-xl bg-white/75 border border-[#050C1F]/[0.08] space-y-1"
                        >
                          <div className="text-[11px] text-[#4B5F7D] truncate">{m.label}</div>
                          <div className="text-sm sm:text-base font-semibold text-[#050C1F] truncate">
                            {m.value}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Architecture Highlights */}
                    <div className="space-y-2.5 text-xs sm:text-sm text-[#4B5F7D]">
                      <div className="flex items-center gap-2.5">
                        <Shield className="w-4 h-4 text-[#0082B8] shrink-0" />
                        <span>Role-based access control & encrypted data pipelines</span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <Zap className="w-4 h-4 text-[#008C85] shrink-0" />
                        <span>Real-time synchronization & modular API architecture</span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <Layers className="w-4 h-4 text-[#0082B8] shrink-0" />
                        <span>Customizable deployment for SME & enterprise teams</span>
                      </div>
                    </div>

                    {/* Tech Stack Badges */}
                    <div className="pt-3 border-t border-[#050C1F]/10 space-y-2">
                      <div className="text-xs font-semibold uppercase tracking-wider text-[#4B5F7D]">
                        Technology Stack
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {selectedProduct.techStack.map((tech, i) => (
                          <span
                            key={i}
                            className="px-3 py-1 rounded-lg bg-[#050C1F]/[0.04] border border-[#050C1F]/10 text-xs text-[#050C1F] font-medium"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </GlassPanel>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default FeaturedProducts;
