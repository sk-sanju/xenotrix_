import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SEO } from '../../components/common/SEO';
import { INDUSTRIES } from '../../data/companyData';
import { NotFoundPage } from '../NotFoundPage';
import { ScrollReveal } from '../../components/common/ScrollAnimations';
import { GlassCard, GlassPanel, GlassButton, GlassBadge, SectionHeading } from '../../components/common/GlassUI';

export const IndustryPageTemplate = () => {
  const { slug } = useParams();
  const industry = INDUSTRIES.find((i) => i.slug === slug || i.id === slug);

  if (!industry) {
    return <NotFoundPage />;
  }

  return (
    <>
      <SEO
        title={`${industry.name} Technology Solutions — Xenotrix Technologies`}
        description={`Custom software, AI automation, and cloud platforms for the ${industry.name} sector.`}
        canonical={`https://xenotrix.in/industries/${industry.slug}`}
      />
      <div className="pt-32 pb-24 bg-[#f4f6f0] text-[#10150d] min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#4b5546]">
            <Link to="/" className="hover:text-[#00BAFF] transition-colors">Home</Link>
            <span>/</span>
            <Link to="/industries" className="hover:text-[#00BAFF] transition-colors">Industries</Link>
            <span>/</span>
            <span className="text-[#10150d] font-medium">{industry.name}</span>
          </nav>

          <ScrollReveal variant="up">
            <div className="space-y-6 max-w-3xl">
              <GlassBadge variant="cyan">Sector Practice</GlassBadge>

              <h1 className="font-display font-semibold text-4xl sm:text-5xl lg:text-6xl text-[#10150d] tracking-tight leading-[1.06]">
                Technology solutions for <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00BAFF] to-[#00D4FF]">{industry.name}.</span>
              </h1>

              <p className="text-lg sm:text-xl text-[#00BAFF] font-medium leading-relaxed">
                {industry.tagline}
              </p>

              <p className="text-base sm:text-lg text-[#4b5546] leading-relaxed">
                We engineer specialized software architectures, high-performance data pipelines, and automated multi-channel communication engines tailored specifically for {industry.name} organizations.
              </p>

              <div className="pt-2">
                <GlassButton to="/contact" variant="primary">
                  <span>Book Technical Assessment</span>
                  <ArrowRight className="w-4 h-4" />
                </GlassButton>
              </div>
            </div>
          </ScrollReveal>

          <div className="space-y-8">
            <ScrollReveal variant="up">
              <SectionHeading
                eyebrow="Capabilities"
                title={`Engineered Capabilities for ${industry.name}`}
                description="Domain-specific software modules and technical workflows designed for this vertical."
              />
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {industry.capabilities.map((cap, idx) => (
                <ScrollReveal key={idx} variant="up" delay={idx * 0.06}>
                  <GlassCard interactive className="p-8 space-y-3 h-full">
                    <div className="flex items-center gap-2.5">
                      <span className="w-7 h-7 rounded-lg bg-[#00BAFF]/10 border border-[#00BAFF]/25 text-[#00BAFF] flex items-center justify-center font-bold text-xs">
                        {idx + 1}
                      </span>
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#00BAFF]">
                        Core Capability
                      </span>
                    </div>
                    <p className="text-base sm:text-lg text-[#10150d] font-medium leading-relaxed">{cap}</p>
                  </GlassCard>
                </ScrollReveal>
              ))}
            </div>
          </div>

          <ScrollReveal variant="up">
            <div className="space-y-5">
              <h3 className="font-display font-medium text-2xl sm:text-3xl text-[#10150d]">
                Applicable Engineering Services
              </h3>
              <div className="flex flex-wrap gap-2">
                {industry.services.map((s, idx) => (
                  <span key={idx} className="px-4 py-2 rounded-xl glass-pill text-sm font-medium text-[#10150d]/90">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal variant="scale">
            <GlassPanel className="p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-2 max-w-xl">
                <h3 className="font-display font-medium text-2xl sm:text-3xl text-[#10150d]">
                  Modernize your {industry.name} operations.
                </h3>
                <p className="text-sm sm:text-base text-[#4b5546]">
                  Schedule an architectural consultation with our industry solution leads to map requirements and evaluate timelines.
                </p>
              </div>
              <GlassButton to="/contact" variant="primary" className="shrink-0">
                <span>Book Technical Assessment</span>
                <ArrowRight className="w-4 h-4" />
              </GlassButton>
            </GlassPanel>
          </ScrollReveal>
        </div>
      </div>
    </>
  );
};

export default IndustryPageTemplate;
