import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { CASE_STUDIES } from '../../data/companyData';
import { CLIENT_LOGOS } from '../../data/portfolioData';
import { ScrollReveal, LazyImage } from '../common/ScrollAnimations';
import { GlassCard, GlassBadge, SectionHeading } from '../common/GlassUI';

export const SelectedWorkSection = () => {
  return (
    <section id="work" className="py-24 sm:py-28 bg-[#F4F8FC] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 relative z-10">
        {/* Header */}
        <ScrollReveal variant="up">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Portfolio & Case Studies"
              title="Verified engineering & commercial deployments."
              description="Explore how Xenotrix architects proprietary platforms, neural audio systems, and client digital infrastructure."
            />

            <div className="flex flex-wrap items-center gap-5 shrink-0">
              <Link
                to="/portfolio"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0082B8] hover:text-[#008C85] transition-colors group"
              >
                <span>Client Portfolio</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/case-studies"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4B5F7D] hover:text-[#050C1F] transition-colors"
              >
                <span>All Case Studies</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </ScrollReveal>

        {/* Case Studies Showcase */}
        <div className="space-y-8">
          {CASE_STUDIES.map((study, idx) => {
            const studyImage = study.image || '/assets/CRM.jpg';
            return (
              <ScrollReveal key={study.id} variant="up" delay={idx * 0.08}>
                <GlassCard interactive className="p-6 sm:p-10">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                    {/* Visual Preview */}
                    <div className="lg:col-span-5">
                      <LazyImage
                        src={studyImage}
                        alt={`${study.title} showcase`}
                        zoomOnHover
                        containerClassName="rounded-2xl overflow-hidden h-56 sm:h-72 w-full border border-[#050C1F]/10"
                        className="w-full h-full object-cover object-center"
                      />
                    </div>

                    {/* Details */}
                    <div className="lg:col-span-7 space-y-5">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <GlassBadge variant="cyan">{study.category}</GlassBadge>
                        <span className="text-xs text-[#4B5F7D]">
                          {study.industry} • {study.client}
                        </span>
                      </div>

                      <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#050C1F] tracking-tight">
                        {study.title}
                      </h3>

                      <p className="text-sm sm:text-base text-[#4B5F7D] leading-relaxed">
                        {study.summary}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                        <div className="p-4 rounded-xl bg-white/75 border border-[#050C1F]/[0.08] space-y-1">
                          <div className="text-[11px] font-semibold uppercase tracking-wider text-[#008C85]">
                            Architecture
                          </div>
                          <p className="text-xs text-[#050C1F]/85 leading-relaxed line-clamp-3">
                            {study.solution}
                          </p>
                        </div>
                        <div className="p-4 rounded-xl bg-white/75 border border-[#050C1F]/[0.08] space-y-1">
                          <div className="text-[11px] font-semibold uppercase tracking-wider text-[#0082B8]">
                            Verified Outcome
                          </div>
                          <p className="text-xs text-[#050C1F]/85 leading-relaxed line-clamp-3">
                            {study.result}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                        <div className="flex flex-wrap gap-1.5">
                          {study.technology.slice(0, 4).map((t, i) => (
                            <span
                              key={i}
                              className="px-2.5 py-1 rounded-lg bg-[#050C1F]/[0.04] border border-[#050C1F]/[0.08] text-xs text-[#4B5F7D]"
                            >
                              {t}
                            </span>
                          ))}
                        </div>

                        <Link
                          to={`/case-studies/${study.slug || study.id}`}
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#00BAFF]/20 to-[#00D4FF]/20 border border-[#00BAFF]/35 hover:border-[#00BAFF] text-[#050C1F] text-xs sm:text-sm font-semibold transition-all"
                        >
                          <span>View Project</span>
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </GlassCard>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Regional & Commercial Client Partners Strip */}
        {CLIENT_LOGOS?.length > 0 && (
          <ScrollReveal variant="up">
            <div className="space-y-6 pt-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#050C1F]/10 pb-4">
                <div className="text-xs font-semibold uppercase tracking-[0.18em] text-[#008C85]">
                  Trusted by Regional & Commercial Partners
                </div>
                <Link
                  to="/portfolio"
                  className="text-xs font-medium text-[#0082B8] hover:text-[#008C85] inline-flex items-center gap-1"
                >
                  <span>Full Client Directory</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
                {CLIENT_LOGOS.map((client) => {
                  const Wrapper = client.website ? 'a' : 'div';
                  const wrapperProps = client.website
                    ? { href: client.website, target: '_blank', rel: 'noopener noreferrer' }
                    : {};
                  return (
                    <Wrapper
                      key={client.id}
                      {...wrapperProps}
                      className={`glass-card rounded-2xl p-4 flex flex-col items-center justify-center text-center space-y-2.5 transition-all duration-200 ${
                        client.website
                          ? 'hover:-translate-y-1 hover:border-[#00BAFF]/45 cursor-pointer group'
                          : ''
                      }`}
                    >
                      <div className="w-12 h-12 rounded-xl bg-white/95 flex items-center justify-center p-1.5 overflow-hidden shrink-0">
                        {client.logo ? (
                          <img
                            src={client.logo}
                            alt={client.name}
                            className="max-h-full max-w-full object-contain"
                            loading="lazy"
                          />
                        ) : (
                          <span className="text-xs font-bold text-[#050C1F]">{client.initials}</span>
                        )}
                      </div>
                      <div className="w-full space-y-0.5">
                        <div className="text-xs font-semibold text-[#050C1F] truncate flex items-center justify-center gap-1">
                          <span className="truncate">{client.name}</span>
                          {client.website && (
                            <ExternalLink className="w-2.5 h-2.5 text-[#0082B8] opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                          )}
                        </div>
                        <div className="text-[10px] text-[#4B5F7D] truncate">{client.category}</div>
                      </div>
                    </Wrapper>
                  );
                })}
              </div>
            </div>
          </ScrollReveal>
        )}
      </div>
    </section>
  );
};

export default SelectedWorkSection;
