import React from 'react';
import { Link } from 'react-router-dom';
import {
  ShoppingBag,
  ShoppingCart,
  GraduationCap,
  Building,
  DollarSign,
  Activity,
  Factory,
  Briefcase,
  Rocket,
  Store,
  Layers,
  ArrowRight,
  Check
} from 'lucide-react';
import { SEO } from '../../components/common/SEO';
import { INDUSTRIES } from '../../data/companyData';
import { ScrollReveal } from '../../components/common/ScrollAnimations';
import { GlassCard, GlassPanel, GlassButton, GlassBadge, SectionHeading, OverstoryPageHero } from '../../components/common/GlassUI';

export const IndustriesIndexPage = () => {
  const industryIcons = {
    retail: ShoppingBag,
    ecommerce: ShoppingCart,
    education: GraduationCap,
    'real-estate': Building,
    finance: DollarSign,
    healthcare: Activity,
    manufacturing: Factory,
    'professional-services': Briefcase,
    startups: Rocket,
    smes: Store,
    enterprise: Layers
  };

  return (
    <>
      <SEO
        title="Technology Across Industries — Xenotrix Technologies"
        description="Explore tailored technology solutions across Retail, eCommerce, Education, Real Estate, Finance, Healthcare, Manufacturing, Professional Services, Startups, SMEs, and Enterprise."
        canonical="https://xenotrix.in/industries"
      />
      <OverstoryPageHero
        kicker="Industries"
        number="01"
        title="Technology across diverse"
        serifWord="industry"
        tail="domains."
        description="From early-stage startups and retail stores to multi-entity enterprises, we build custom software, AI automations, and modern platforms engineered for sector-specific realities."
        breadcrumbs={[
          { name: 'Home', item: '/' },
          { name: 'Industries', item: '/industries' }
        ]}
      />
      <div className="py-16 sm:py-20 bg-[#f4f6f0] text-[#10150d] min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">

          <div className="space-y-8">
            <ScrollReveal variant="up">
              <SectionHeading
                eyebrow="Sector Practices"
                title="Sector Domain Practices"
                description="Tailored architectural blueprints addressing the regulatory and commercial demands of each vertical."
              />
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {INDUSTRIES.map((ind, idx) => {
                const Icon = industryIcons[ind.id] || Layers;
                return (
                  <ScrollReveal key={ind.id} variant="up" delay={(idx % 3) * 0.05}>
                    <GlassCard interactive className="p-8 h-full flex flex-col justify-between space-y-6 group">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="w-11 h-11 rounded-xl bg-[#00BAFF]/10 border border-[#00BAFF]/25 text-[#00BAFF] flex items-center justify-center">
                            <Icon className="w-5 h-5" />
                          </div>
                          <GlassBadge variant="turquoise">Sector</GlassBadge>
                        </div>

                        <div>
                          <h3 className="font-display font-semibold text-2xl text-[#10150d]">{ind.name}</h3>
                          <p className="text-xs font-medium text-[#00BAFF] mt-1">{ind.tagline}</p>
                        </div>

                        <div className="space-y-2 pt-3 border-t border-[#10150d]/10">
                          {ind.capabilities.slice(0, 3).map((cap, i) => (
                            <div key={i} className="flex items-start gap-2 text-xs text-[#10150d]/90 font-medium">
                              <Check className="w-4 h-4 text-[#00BAFF] shrink-0 mt-0.5" />
                              <span>{cap}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="pt-4 border-t border-[#10150d]/10 flex items-center justify-between gap-2">
                        <div className="flex flex-wrap gap-1.5">
                          {ind.services.slice(0, 2).map((s, i) => (
                            <span
                              key={i}
                              className="text-[11px] px-2 py-0.5 rounded-md bg-[#10150d]/[0.04] border border-[#10150d]/10 text-[#4b5546]"
                            >
                              {s}
                            </span>
                          ))}
                        </div>

                        <Link
                          to={`/industries/${ind.slug}`}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#00BAFF] hover:text-[#00BAFF] transition-colors shrink-0"
                        >
                          <span>Explore</span>
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </Link>
                      </div>
                    </GlassCard>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>

          <ScrollReveal variant="scale">
            <GlassPanel className="p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-2 max-w-xl">
                <h3 className="font-display font-medium text-2xl sm:text-3xl text-[#10150d]">
                  Don't see your vertical listed?
                </h3>
                <p className="text-sm sm:text-base text-[#4b5546]">
                  Our core software principles, microservices architectures, and AI automation engines adapt quickly to novel domain constraints.
                </p>
              </div>
              <GlassButton to="/contact" variant="primary" className="shrink-0">
                <span>Schedule Sector Scoping</span>
                <ArrowRight className="w-4 h-4" />
              </GlassButton>
            </GlassPanel>
          </ScrollReveal>
        </div>
      </div>
    </>
  );
};

export default IndustriesIndexPage;
