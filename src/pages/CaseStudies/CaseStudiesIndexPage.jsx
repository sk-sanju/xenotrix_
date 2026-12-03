import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SEO } from '../../components/common/SEO';
import { CASE_STUDIES } from '../../data/companyData';
import { ScrollReveal, LazyImage } from '../../components/common/ScrollAnimations';
import { GlassCard, GlassPanel, GlassButton, GlassBadge, OverstoryPageHero } from '../../components/common/GlassUI';

export const CaseStudiesIndexPage = () => {
  return (
    <>
      <SEO
        title="Selected Work & Engineering Case Studies — Xenotrix Technologies"
        description="Authentic technical case studies covering SaaS architecture, neural audio engines, and business automation platforms."
        canonical="https://xenotrix.in/case-studies"
      />
      <OverstoryPageHero
        kicker="Case Studies"
        number="01"
        title="Selected work and"
        serifWord="architectural"
        tail="proof."
        description="Transparent breakdowns of real technology initiatives: the core operational challenge, architectural strategy, technology stack, and verified production outcomes."
        breadcrumbs={[
          { name: 'Home', item: '/' },
          { name: 'Case Studies', item: '/case-studies' }
        ]}
      />
      <div className="py-16 sm:py-20 bg-[#f4f6f0] text-[#10150d] min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">

          <div className="space-y-10">
            {CASE_STUDIES.map((cs, idx) => (
              <ScrollReveal key={cs.id} variant="up" delay={idx * 0.08}>
                <GlassCard interactive className="p-8 sm:p-10 space-y-7">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-[#10150d]/12 pb-6">
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2.5 text-xs">
                        <GlassBadge variant="cyan">{cs.category}</GlassBadge>
                        <span className="text-[#4b5546]">Industry: {cs.industry}</span>
                      </div>
                      <h2 className="font-display font-semibold text-2xl sm:text-3xl text-[#10150d]">
                        {cs.title}
                      </h2>
                    </div>

                    <GlassButton to={`/case-studies/${cs.slug}`} variant="secondary" className="shrink-0">
                      <span>Read Technical Blueprint</span>
                      <ArrowRight className="w-4 h-4" />
                    </GlassButton>
                  </div>

                  {cs.image && (
                    <LazyImage
                      src={cs.image}
                      alt={`${cs.title} architecture`}
                      zoomOnHover
                      containerClassName="rounded-2xl overflow-hidden h-56 sm:h-72 md:h-80 w-full border border-[#10150d]/12"
                      className="w-full h-full object-cover object-center"
                    />
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="p-5 rounded-xl bg-white/75 border border-[#10150d]/10 space-y-2">
                      <div className="text-xs font-semibold text-[#4b5546]">01 Challenge</div>
                      <p className="text-xs text-[#10150d]/85 leading-relaxed">{cs.challenge}</p>
                    </div>

                    <div className="p-5 rounded-xl bg-white/75 border border-[#10150d]/10 space-y-2">
                      <div className="text-xs font-semibold text-[#00BAFF]">02 Architecture</div>
                      <p className="text-xs text-[#10150d]/85 leading-relaxed">{cs.solution}</p>
                    </div>

                    <div className="p-5 rounded-xl bg-white/75 border border-[#10150d]/10 space-y-2">
                      <div className="text-xs font-semibold text-[#10150d]">03 Technology Stack</div>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {cs.technology.map((t, tIdx) => (
                          <span
                            key={tIdx}
                            className="px-2 py-0.5 rounded-md bg-[#10150d]/[0.04] border border-[#10150d]/12 text-[#10150d]/90 text-[11px] font-medium"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="p-5 rounded-xl bg-white/75 border border-[#10150d]/10 space-y-2">
                      <div className="text-xs font-semibold text-[#00BAFF]">04 Verified Outcome</div>
                      <p className="text-xs text-[#10150d] font-medium leading-relaxed">{cs.result}</p>
                    </div>
                  </div>
                </GlassCard>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal variant="scale">
            <GlassPanel className="p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-2 max-w-xl">
                <h3 className="font-display font-medium text-2xl sm:text-3xl text-[#10150d]">
                  Ready to engineer your system?
                </h3>
                <p className="text-sm sm:text-base text-[#4b5546]">
                  We partner with engineering leads and business executives to deliver custom software, data pipelines, and automation architectures.
                </p>
              </div>
              <GlassButton to="/contact" variant="primary" className="shrink-0">
                <span>Schedule Technical Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </GlassButton>
            </GlassPanel>
          </ScrollReveal>
        </div>
      </div>
    </>
  );
};

export default CaseStudiesIndexPage;
