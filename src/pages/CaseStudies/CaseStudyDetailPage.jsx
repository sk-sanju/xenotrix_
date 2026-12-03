import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SEO } from '../../components/common/SEO';
import { CASE_STUDIES } from '../../data/companyData';
import { ScrollReveal, LazyImage } from '../../components/common/ScrollAnimations';
import { GlassCard, GlassPanel, GlassButton, GlassBadge } from '../../components/common/GlassUI';

export const CaseStudyDetailPage = () => {
  const { slug } = useParams();
  const caseStudy = CASE_STUDIES.find((cs) => cs.slug === slug || cs.id === slug) || CASE_STUDIES[0];

  const canonicalUrl = `https://xenotrix.in/case-studies/${caseStudy.slug}`;
  const breadcrumbs = [
    { name: 'Home', item: '/' },
    { name: 'Case Studies', item: '/case-studies' },
    { name: caseStudy.title, item: `/case-studies/${caseStudy.slug}` }
  ];

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${canonicalUrl}#article`,
    headline: caseStudy.title,
    description: caseStudy.summary,
    author: { '@type': 'Organization', '@id': 'https://xenotrix.in/#organization', name: 'Xenotrix Technologies' },
    publisher: {
      '@type': 'Organization',
      '@id': 'https://xenotrix.in/#organization',
      name: 'Xenotrix Technologies',
      logo: 'https://xenotrix.in/assets/logo.jpeg'
    },
    mainEntityOfPage: canonicalUrl
  };

  return (
    <>
      <SEO
        title={`Case Study: ${caseStudy.title} — Xenotrix Technologies`}
        description={caseStudy.summary}
        canonical={canonicalUrl}
        ogType="article"
        breadcrumbs={breadcrumbs}
        schema={articleSchema}
      />
      <div className="pt-32 pb-24 bg-[#f4f6f0] text-[#10150d] min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#4b5546]">
            <Link to="/" className="hover:text-[#00BAFF] transition-colors">Home</Link>
            <span>/</span>
            <Link to="/case-studies" className="hover:text-[#00BAFF] transition-colors">Case Studies</Link>
            <span>/</span>
            <span className="text-[#10150d] font-medium">{caseStudy.category}</span>
          </nav>

          <ScrollReveal variant="up">
            <div className="space-y-6 max-w-3xl">
              <GlassBadge variant="cyan">Technical Blueprint • {caseStudy.category}</GlassBadge>
              <h1 className="font-display font-semibold text-4xl sm:text-5xl lg:text-6xl text-[#10150d] tracking-tight leading-[1.06]">
                {caseStudy.title}
              </h1>
              <p className="text-lg sm:text-xl text-[#4b5546] leading-relaxed">{caseStudy.summary}</p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Client Initiative', val: caseStudy.client, accent: 'text-[#10150d]' },
              { label: 'Industry Domain', val: caseStudy.industry, accent: 'text-[#10150d]' },
              { label: 'Engineering Focus', val: caseStudy.category, accent: 'text-[#00BAFF]' },
              { label: 'Core Deliverable', val: 'Production System', accent: 'text-[#00BAFF]' }
            ].map((meta, idx) => (
              <ScrollReveal key={idx} variant="up" delay={idx * 0.05}>
                <GlassCard className="p-6 space-y-1 h-full">
                  <span className="text-xs text-[#4b5546] block">{meta.label}</span>
                  <span className={`text-base font-display font-semibold ${meta.accent}`}>{meta.val}</span>
                </GlassCard>
              </ScrollReveal>
            ))}
          </div>

          {caseStudy.image && (
            <ScrollReveal variant="up">
              <LazyImage
                src={caseStudy.image}
                alt={`${caseStudy.title} system architecture overview`}
                zoomOnHover
                containerClassName="rounded-3xl overflow-hidden h-64 sm:h-80 md:h-[440px] w-full border border-[#10150d]/12"
                className="w-full h-full object-cover object-center"
              />
            </ScrollReveal>
          )}

          <div className="space-y-6">
            <ScrollReveal variant="up">
              <GlassCard className="p-8 sm:p-10 space-y-3">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#4b5546]">
                  01 The Business Challenge
                </div>
                <h2 className="font-display font-semibold text-2xl text-[#10150d]">Operational Bottleneck</h2>
                <p className="text-sm sm:text-base text-[#4b5546] leading-relaxed">{caseStudy.challenge}</p>
              </GlassCard>
            </ScrollReveal>

            <ScrollReveal variant="up">
              <GlassCard className="p-8 sm:p-10 space-y-3">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#00BAFF]">
                  02 Architectural Solution
                </div>
                <h2 className="font-display font-semibold text-2xl text-[#10150d]">System Design & Engineering</h2>
                <p className="text-sm sm:text-base text-[#4b5546] leading-relaxed">{caseStudy.solution}</p>
              </GlassCard>
            </ScrollReveal>

            <ScrollReveal variant="up">
              <GlassCard className="p-8 sm:p-10 space-y-4">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#10150d]">
                  03 Technology Stack
                </div>
                <div className="flex flex-wrap gap-2">
                  {caseStudy.technology.map((t, idx) => (
                    <span key={idx} className="px-4 py-2 rounded-xl glass-pill text-xs font-medium text-[#10150d]">
                      {t}
                    </span>
                  ))}
                </div>
              </GlassCard>
            </ScrollReveal>

            <ScrollReveal variant="up">
              <GlassCard highlight className="p-8 sm:p-10 space-y-3">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#00BAFF]">
                  04 Outcome & Impact
                </div>
                <h2 className="font-display font-semibold text-2xl text-[#10150d]">Verified Result</h2>
                <p className="text-sm sm:text-base text-[#10150d] font-medium leading-relaxed">{caseStudy.result}</p>
              </GlassCard>
            </ScrollReveal>
          </div>

          <ScrollReveal variant="scale">
            <GlassPanel className="p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-2 max-w-xl">
                <h3 className="font-display font-medium text-2xl sm:text-3xl text-[#10150d]">
                  Have a similar engineering challenge?
                </h3>
                <p className="text-sm sm:text-base text-[#4b5546]">
                  Let's evaluate your existing architecture and design a custom software roadmap for your organization.
                </p>
              </div>
              <GlassButton to="/contact" variant="primary" className="shrink-0">
                <span>Schedule Scoping Assessment</span>
                <ArrowRight className="w-4 h-4" />
              </GlassButton>
            </GlassPanel>
          </ScrollReveal>
        </div>
      </div>
    </>
  );
};

export default CaseStudyDetailPage;
