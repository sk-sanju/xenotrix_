import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SEO } from '../../components/common/SEO';
import { COMPANY_INFO, WHY_XENOTRIX } from '../../data/companyData';
import { ScrollReveal } from '../../components/common/ScrollAnimations';
import { GlassCard, GlassPanel, GlassButton, SectionHeading, OverstoryPageHero } from '../../components/common/GlassUI';

export const AboutPage = () => {
  return (
    <>
      <SEO
        title="About Xenotrix Technologies — Company Profile, Leadership & Engineering Culture"
        description="Learn about Xenotrix Technologies, a technology company founded in 2025 by Sanjay S, Abi C R, and Hari Govind in Mankara, Palakkad, Kerala. Building proprietary SaaS products, AI automation, and enterprise software."
        canonical="https://xenotrix.in/about"
        breadcrumbs={[
          { name: 'Home', item: '/' },
          { name: 'About', item: '/about' }
        ]}
      />
      <OverstoryPageHero
        kicker="About Xenotrix"
        number="01"
        title="Technology built for"
        serifWord="business"
        tail="scale."
        description={COMPANY_INFO.description}
        breadcrumbs={[
          { name: 'Home', item: '/' },
          { name: 'About', item: '/about' }
        ]}
      />
      <div className="py-16 sm:py-20 bg-[#f4f6f0] text-[#10150d] min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">

          {/* Verified Facts Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: 'Headquarters', val: 'Palakkad, Kerala', sub: 'Mankara (678613)' },
              { label: 'Operating Model', val: 'Global Remote', sub: 'Distributed Teams' },
              { label: 'Proprietary Software', val: '6 Active Suites', sub: 'Continuous Releases' },
              { label: 'System Reliability', val: '99.98% Monitored', sub: 'Production SLA' }
            ].map((item, idx) => (
              <ScrollReveal key={idx} variant="up" delay={idx * 0.06}>
                <GlassCard interactive className="p-6 h-full space-y-2">
                  <div className="text-xs text-[#4b5546] font-medium">{item.label}</div>
                  <div className="text-lg font-display font-semibold text-[#10150d]">{item.val}</div>
                  <div className="text-xs text-[#00BAFF]">{item.sub}</div>
                </GlassCard>
              </ScrollReveal>
            ))}
          </div>

          {/* Founding Leadership */}
          <div className="space-y-10">
            <ScrollReveal variant="up">
              <SectionHeading
                eyebrow="Leadership"
                title="Founding Leadership"
                description="Led by systems architects and product engineers committed to software rigor, clean architecture, and commercial outcomes."
              />
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {COMPANY_INFO.founders.map((f, idx) => (
                <ScrollReveal key={idx} variant="up" delay={idx * 0.08}>
                  <GlassCard interactive className="p-7 h-full flex flex-col justify-between space-y-6">
                    <div className="space-y-4">
                      <div className="flex items-center gap-3.5">
                        <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#00D4FF]/35 to-[#00BAFF]/20 border border-[#00BAFF]/30 text-[#10150d] flex items-center justify-center font-display font-bold text-sm shrink-0">
                          {f.initials}
                        </div>
                        <div>
                          <h3 className="font-display font-semibold text-lg text-[#10150d]">{f.name}</h3>
                          <div className="text-xs text-[#00BAFF] font-medium">{f.role}</div>
                        </div>
                      </div>
                      <p className="text-sm text-[#4b5546] leading-relaxed">{f.bio}</p>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[#10150d]/10">
                      {f.skills.map((skill, sIdx) => (
                        <span
                          key={sIdx}
                          className="px-2.5 py-1 rounded-lg bg-[#10150d]/[0.04] border border-[#10150d]/10 text-[11px] text-[#4b5546]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </GlassCard>
                </ScrollReveal>
              ))}
            </div>
          </div>

          {/* Engineering Principles */}
          <div className="space-y-8">
            <ScrollReveal variant="up">
              <SectionHeading
                eyebrow="Culture"
                title="Engineering Principles"
                description="Our non-negotiable standards across every system we design and deploy."
              />
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {WHY_XENOTRIX.map((item, idx) => (
                <ScrollReveal key={idx} variant="up" delay={idx * 0.05}>
                  <GlassCard interactive className="p-7 h-full flex flex-col justify-between space-y-4">
                    <div className="space-y-2.5">
                      <div className="text-xs font-semibold text-[#00BAFF]">0{idx + 1}</div>
                      <h3 className="font-display font-semibold text-lg text-[#10150d]">{item.title}</h3>
                      <p className="text-sm text-[#4b5546] leading-relaxed">{item.description}</p>
                    </div>
                    <div className="pt-3 border-t border-[#10150d]/10 text-xs font-semibold text-[#00BAFF]">
                      {item.metric}
                    </div>
                  </GlassCard>
                </ScrollReveal>
              ))}
            </div>
          </div>

          {/* Contact CTA */}
          <ScrollReveal variant="scale">
            <GlassPanel className="p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-2 max-w-xl">
                <h3 className="font-display font-medium text-2xl sm:text-3xl text-[#10150d]">
                  Partner with Xenotrix Technologies.
                </h3>
                <p className="text-sm sm:text-base text-[#4b5546]">
                  Whether deploying our proprietary platforms or commissioning custom software, connect directly with our founding engineering team.
                </p>
              </div>
              <GlassButton to="/contact" variant="primary" className="shrink-0">
                <span>Schedule Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </GlassButton>
            </GlassPanel>
          </ScrollReveal>
        </div>
      </div>
    </>
  );
};

export default AboutPage;
