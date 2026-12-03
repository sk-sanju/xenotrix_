import React from 'react';
import { Link } from 'react-router-dom';
import {
  BarChart3,
  CreditCard,
  Users,
  GraduationCap,
  ShoppingBag,
  Workflow,
  ArrowRight,
  Check
} from 'lucide-react';
import { SEO } from '../../components/common/SEO';
import { SOLUTIONS } from '../../data/companyData';
import { ScrollReveal } from '../../components/common/ScrollAnimations';
import { GlassCard, GlassPanel, GlassButton, GlassBadge, SectionHeading, OverstoryPageHero } from '../../components/common/GlassUI';

export const SolutionsPage = () => {
  const solutionIcons = {
    'sales-crm': BarChart3,
    finance: CreditCard,
    'human-resources': Users,
    education: GraduationCap,
    'retail-ecommerce': ShoppingBag,
    'ai-automation': Workflow
  };

  return (
    <>
      <SEO
        title="Business Solutions — Xenotrix Technologies"
        description="Targeted technology and platform solutions for Sales & CRM, Finance, Human Resources, Education, Retail & eCommerce, and AI Automation."
        canonical="https://xenotrix.in/solutions"
      />
      <OverstoryPageHero
        kicker="Solutions"
        number="01"
        title="Commercial solutions built around"
        serifWord="operational"
        tail="friction."
        description="We design modular, high-impact systems that address real operational bottlenecks, eliminate manual overhead, and accelerate commercial growth."
        breadcrumbs={[
          { name: 'Home', item: '/' },
          { name: 'Solutions', item: '/solutions' }
        ]}
      />
      <div className="py-16 sm:py-20 bg-[#f4f6f0] text-[#10150d] min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">

          <div className="space-y-8">
            <ScrollReveal variant="up">
              <SectionHeading
                eyebrow="Department Blueprints"
                title="Targeted Problem Solving"
                description="Functional technology architectures mapped to specific business departments and workflows."
              />
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {SOLUTIONS.map((sol, idx) => {
                const Icon = solutionIcons[sol.id] || Workflow;
                return (
                  <ScrollReveal key={sol.id} variant="up" delay={(idx % 3) * 0.06}>
                    <GlassCard interactive className="p-8 h-full flex flex-col justify-between space-y-6 group">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="w-11 h-11 rounded-xl bg-[#00BAFF]/10 border border-[#00BAFF]/25 text-[#00BAFF] flex items-center justify-center">
                            <Icon className="w-5 h-5" />
                          </div>
                          <GlassBadge variant="turquoise">{sol.category}</GlassBadge>
                        </div>

                        <div>
                          <h3 className="font-display text-2xl font-semibold text-[#10150d]">{sol.title}</h3>
                          <p className="text-xs font-medium text-[#00BAFF] mt-1 mb-2">{sol.headline}</p>
                          <p className="text-sm text-[#4b5546] leading-relaxed">{sol.description}</p>
                        </div>

                        <div className="space-y-2 pt-3 border-t border-[#10150d]/10">
                          {sol.capabilities.map((cap, i) => (
                            <div key={i} className="flex items-start gap-2 text-xs text-[#10150d]/90 font-medium">
                              <Check className="w-4 h-4 text-[#00BAFF] shrink-0 mt-0.5" />
                              <span>{cap}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="pt-4 border-t border-[#10150d]/10 flex items-center justify-between text-xs">
                        <span className="text-[#4b5546]">
                          Suite: <strong className="text-[#10150d] font-semibold">{sol.relatedProduct}</strong>
                        </span>
                        <Link
                          to="/contact"
                          className="inline-flex items-center gap-1.5 font-semibold text-[#00BAFF] hover:text-[#00BAFF] transition-colors text-sm"
                        >
                          <span>Deploy</span>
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
                  Need a multi-department solution?
                </h3>
                <p className="text-sm sm:text-base text-[#4b5546]">
                  We architect unified systems connecting sales, finance, operations, and mobile field teams into one streamlined digital backbone.
                </p>
              </div>
              <GlassButton to="/contact" variant="primary" className="shrink-0">
                <span>Schedule Architecture Scoping</span>
                <ArrowRight className="w-4 h-4" />
              </GlassButton>
            </GlassPanel>
          </ScrollReveal>
        </div>
      </div>
    </>
  );
};

export default SolutionsPage;
