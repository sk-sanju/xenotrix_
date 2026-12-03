import React from 'react';
import { Link } from 'react-router-dom';
import {
  Code2,
  Cpu,
  Sparkles,
  TrendingUp,
  ArrowRight,
  Globe,
  Smartphone,
  ShoppingCart,
  Database,
  Bot,
  Cloud,
  Layers
} from 'lucide-react';
import { SEO } from '../../components/common/SEO';
import { SERVICE_CATEGORIES, DEDICATED_SERVICES } from '../../data/companyData';
import { ScrollReveal } from '../../components/common/ScrollAnimations';
import { GlassCard, GlassPanel, GlassButton, SectionHeading, OverstoryPageHero } from '../../components/common/GlassUI';

export const ServicesIndexPage = () => {
  const categoryIcons = [Code2, Cpu, Sparkles, TrendingUp];

  const dedicatedIcons = {
    'website-development': Globe,
    'web-application-development': Code2,
    'ecommerce-development': ShoppingCart,
    'mobile-app-development': Smartphone,
    'custom-software-development': Database,
    'crm-erp-development': Layers,
    'ai-automation': Bot,
    'digital-marketing-seo': TrendingUp,
    'cloud-deployment': Cloud
  };

  const breadcrumbs = [
    { name: 'Home', item: '/' },
    { name: 'Services', item: '/services' }
  ];

  return (
    <>
      <SEO
        title="Technology Services & Custom Software Engineering | Xenotrix Technologies"
        description="Comprehensive technology services: Custom Software, Web & Mobile App Development (Flutter), E-commerce, AI Solutions & WhatsApp Automation, and Technical SEO in Kerala, India & UAE."
        canonical="https://xenotrix.in/services"
        breadcrumbs={breadcrumbs}
      />
      <OverstoryPageHero
        kicker="Services"
        number="01"
        title="Technology services built for"
        serifWord="business"
        tail="impact."
        description="From full-stack custom software development to domain-specific AI automation and high-converting applications, we architect, engineer, and deploy scalable solutions."
        breadcrumbs={breadcrumbs}
      />
      <div className="py-16 sm:py-20 bg-[#f4f6f0] text-[#10150d] min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">

          {/* Specialized Practices */}
          <div className="space-y-8">
            <ScrollReveal variant="up">
              <SectionHeading
                eyebrow="Engineering Practices"
                title="Specialized Engineering Practices"
                description="Direct commercial services scoped and delivered by senior engineering leads."
              />
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {DEDICATED_SERVICES.map((srv, idx) => {
                const Icon = dedicatedIcons[srv.id] || Code2;
                return (
                  <ScrollReveal key={srv.id} variant="up" delay={(idx % 3) * 0.06}>
                    <Link to={`/services/${srv.slug}`} className="block h-full group">
                      <GlassCard interactive className="p-7 sm:p-8 h-full flex flex-col justify-between space-y-6">
                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <div className="w-11 h-11 rounded-xl bg-[#00BAFF]/10 border border-[#00BAFF]/25 text-[#00BAFF] flex items-center justify-center">
                              <Icon className="w-5 h-5" />
                            </div>
                            <span className="text-xs font-medium text-[#00BAFF] bg-[#00D4FF]/22 border border-[#00D4FF]/40 px-3 py-1 rounded-full">
                              {srv.category}
                            </span>
                          </div>

                          <div>
                            <h3 className="font-display font-semibold text-xl text-[#10150d] group-hover:text-[#00BAFF] transition-colors">
                              {srv.title}
                            </h3>
                            <p className="text-xs font-medium text-[#00BAFF] mt-1">
                              {srv.tagline}
                            </p>
                          </div>

                          <p className="text-sm text-[#4b5546] leading-relaxed line-clamp-3">
                            {srv.description}
                          </p>
                        </div>

                        <div className="pt-4 border-t border-[#10150d]/10 flex items-center justify-between text-sm font-semibold text-[#00BAFF]">
                          <span>View Practice</span>
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </GlassCard>
                    </Link>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>

          {/* Core Macro Pillars */}
          <div className="space-y-8">
            <ScrollReveal variant="up">
              <SectionHeading
                eyebrow="Core Pillars"
                title="Macro Engineering Capabilities"
                description="Four unified disciplines powering our custom delivery."
              />
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {SERVICE_CATEGORIES.map((cat, idx) => {
                const Icon = categoryIcons[idx] || Code2;
                return (
                  <ScrollReveal key={cat.id} variant="up" delay={idx * 0.06}>
                    <Link to={`/services/${cat.slug}`} className="block h-full group">
                      <GlassCard interactive className="p-8 h-full flex flex-col justify-between space-y-6">
                        <div className="space-y-4">
                          <div className="w-11 h-11 rounded-xl bg-[#00D4FF]/22 border border-[#00D4FF]/45 text-[#00BAFF] flex items-center justify-center">
                            <Icon className="w-5 h-5" />
                          </div>
                          <h3 className="font-display text-2xl font-medium text-[#10150d] group-hover:text-[#00BAFF] transition-colors">
                            {cat.title}
                          </h3>
                          <p className="text-sm text-[#4b5546] leading-relaxed">
                            {cat.description}
                          </p>
                        </div>

                        <div className="flex flex-wrap gap-2 pt-3 border-t border-[#10150d]/10">
                          {(cat.tech || []).slice(0, 5).map((t, i) => (
                            <span
                              key={i}
                              className="px-2.5 py-1 rounded-lg bg-[#10150d]/[0.04] border border-[#10150d]/10 text-xs text-[#4b5546]"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </GlassCard>
                    </Link>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>

          {/* CTA */}
          <ScrollReveal variant="scale">
            <GlassPanel className="p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-2 max-w-xl">
                <h3 className="font-display font-medium text-2xl sm:text-3xl text-[#10150d]">
                  Need a tailored technical roadmap?
                </h3>
                <p className="text-sm sm:text-base text-[#4b5546]">
                  Discuss your product scope, architecture, and timeline directly with our engineering leads.
                </p>
              </div>
              <GlassButton to="/contact" variant="primary" className="shrink-0">
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4" />
              </GlassButton>
            </GlassPanel>
          </ScrollReveal>
        </div>
      </div>
    </>
  );
};

export default ServicesIndexPage;
