import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import { COMPANY_INFO } from '../../data/companyData';
import { ScrollReveal } from '../common/ScrollAnimations';
import { GlassCard, GlassButton, SectionHeading } from '../common/GlassUI';

export const CorporateAboutSection = () => {
  return (
    <section className="py-24 sm:py-28 bg-[#F4F8FC] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <ScrollReveal variant="up">
            <SectionHeading
              eyebrow="Leadership"
              title="Co-founded by systems, AI & product engineers."
              description="Based in Mankara, Palakkad, Kerala with global remote delivery, our leadership stays hands-on across every architecture and product release."
            />
          </ScrollReveal>

          <ScrollReveal variant="fade">
            <GlassButton to="/about" variant="secondary" className="shrink-0">
              <span>About Xenotrix</span>
              <ArrowRight className="w-4 h-4" />
            </GlassButton>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {COMPANY_INFO.founders.map((f, idx) => (
            <ScrollReveal key={idx} variant="up" delay={idx * 0.08}>
              <GlassCard interactive className="p-7 h-full flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-3.5">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#00BAFF]/25 to-[#00D4FF]/20 border border-[#00BAFF]/40 text-[#050C1F] flex items-center justify-center font-display font-bold text-sm shrink-0">
                      {f.initials}
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-medium text-[#050C1F]">{f.name}</h3>
                      <div className="text-xs text-[#008C85] font-medium">{f.role}</div>
                    </div>
                  </div>
                  <p className="text-sm text-[#4B5F7D] leading-relaxed">{f.bio}</p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[#050C1F]/[0.08]">
                  {f.skills.slice(0, 3).map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="px-2.5 py-1 rounded-lg bg-[#050C1F]/[0.04] border border-[#050C1F]/[0.08] text-[11px] text-[#4B5F7D]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </GlassCard>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal variant="fade">
          <div className="flex flex-wrap items-center justify-between gap-4 pt-2 text-xs text-[#4B5F7D]">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#0082B8]" />
              <span>Headquarters: {COMPANY_INFO.address}</span>
            </div>
            <Link to="/contact" className="text-[#0082B8] hover:text-[#008C85] font-medium">
              Connect with our engineering team →
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default CorporateAboutSection;
