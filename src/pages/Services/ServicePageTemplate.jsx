import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowRight, Check, MapPin, MessageSquare } from 'lucide-react';
import { SEO } from '../../components/common/SEO';
import { getServiceBySlug, SERVICE_CATEGORIES, CASE_STUDIES } from '../../data/companyData';
import { NotFoundPage } from '../NotFoundPage';
import { ScrollReveal } from '../../components/common/ScrollAnimations';
import { GlassCard, GlassPanel, GlassButton, GlassBadge, SectionHeading } from '../../components/common/GlassUI';

export const ServicePageTemplate = () => {
  const { slug } = useParams();
  const service = getServiceBySlug(slug) || SERVICE_CATEGORIES.find((c) => c.slug === slug);

  if (!service) {
    return <NotFoundPage />;
  }

  const relatedCaseStudy = CASE_STUDIES[0];
  const canonicalUrl = `https://xenotrix.in/services/${service.slug}`;

  const breadcrumbs = [
    { name: 'Home', item: '/' },
    { name: 'Services', item: '/services' },
    { name: service.title, item: `/services/${service.slug}` }
  ];

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${canonicalUrl}#service`,
    name: service.title,
    description: service.metaDescription || service.description,
    provider: {
      '@type': 'LocalBusiness',
      '@id': 'https://xenotrix.in/#organization',
      name: 'Xenotrix Technologies'
    },
    serviceType: service.category,
    areaServed: (service.targetLocations || ['Kerala', 'Thrissur', 'Kochi', 'Chennai', 'India', 'UAE', 'Global']).map((loc) => ({
      '@type': 'AdministrativeArea',
      name: loc
    })),
    offers: {
      '@type': 'Offer',
      url: canonicalUrl,
      priceCurrency: 'INR',
      availability: 'https://schema.org/InStock'
    }
  };

  const customSchemas = [serviceSchema];
  if (service.faqs && service.faqs.length > 0) {
    customSchemas.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: service.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.q,
        acceptedAnswer: { '@type': 'Answer', text: faq.a }
      }))
    });
  }

  return (
    <>
      <SEO
        title={service.metaTitle || `${service.title} — Xenotrix Technologies`}
        description={service.metaDescription || service.description}
        canonical={canonicalUrl}
        keywords={service.keywords || 'Xenotrix Technologies, Software Development Kerala, AI Solutions'}
        breadcrumbs={breadcrumbs}
        schema={customSchemas}
      />

      <div className="pt-32 pb-24 bg-[#f4f6f0] text-[#10150d] min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#4b5546]">
            <Link to="/" className="hover:text-[#00BAFF] transition-colors">Home</Link>
            <span>/</span>
            <Link to="/services" className="hover:text-[#00BAFF] transition-colors">Services</Link>
            <span>/</span>
            <span className="text-[#10150d] font-medium">{service.title}</span>
          </nav>

          {/* Service Hero */}
          <ScrollReveal variant="up">
            <div className="space-y-6 max-w-3xl">
              <GlassBadge variant="cyan">{service.category || 'Specialized Engineering'}</GlassBadge>

              <h1 className="font-display font-semibold text-4xl sm:text-5xl lg:text-6xl text-[#10150d] tracking-tight leading-[1.06]">
                {service.title}
              </h1>

              <p className="text-lg sm:text-xl text-[#00BAFF] font-medium leading-relaxed">
                {service.tagline}
              </p>

              <p className="text-base sm:text-lg text-[#4b5546] leading-relaxed">
                {service.description}
              </p>

              {service.targetLocations && (
                <div className="flex flex-wrap items-center gap-2 pt-2">
                  <span className="text-xs text-[#4b5546] flex items-center gap-1 mr-1">
                    <MapPin className="w-3.5 h-3.5 text-[#00BAFF]" /> Serving:
                  </span>
                  {service.targetLocations.map((loc, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-lg bg-[#10150d]/[0.04] border border-[#10150d]/10 text-xs font-medium text-[#10150d]/90"
                    >
                      {loc}
                    </span>
                  ))}
                </div>
              )}

              <div className="pt-4 flex flex-wrap items-center gap-4">
                <GlassButton to="/contact" variant="primary">
                  <span>Request Scoping & Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </GlassButton>
                <GlassButton
                  href="https://wa.me/919995544316?text=Hi%20Xenotrix%20Team%2C%20I%20would%20like%20to%20inquire%20about%20your%20services."
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="secondary"
                >
                  <MessageSquare className="w-4 h-4 text-[#00BAFF]" />
                  <span>WhatsApp Directly</span>
                </GlassButton>
              </div>
            </div>
          </ScrollReveal>

          {/* Problem vs Solution */}
          {(service.problemStatement || service.solutionStatement) && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <ScrollReveal variant="left">
                <GlassCard className="p-8 space-y-4 h-full">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#4b5546]">
                    The Operational Challenge
                  </div>
                  <h2 className="font-display font-medium text-xl text-[#10150d]">Why Standard Approaches Fail</h2>
                  <p className="text-sm sm:text-base text-[#4b5546] leading-relaxed">{service.problemStatement}</p>
                </GlassCard>
              </ScrollReveal>

              <ScrollReveal variant="right">
                <GlassCard highlight className="p-8 space-y-4 h-full">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#00BAFF]">
                    The Xenotrix Architecture
                  </div>
                  <h2 className="font-display font-medium text-xl text-[#10150d]">How We Engineer Results</h2>
                  <p className="text-sm sm:text-base text-[#4b5546] leading-relaxed">{service.solutionStatement}</p>
                </GlassCard>
              </ScrollReveal>
            </div>
          )}

          {/* Deliverables */}
          <div className="space-y-8">
            <ScrollReveal variant="up">
              <SectionHeading
                eyebrow="Deliverables"
                title="Engineered Deliverables & Scope"
                description="Specific architectural modules and technical implementations included in this practice."
              />
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {(service.services || []).map((sub, idx) => (
                <ScrollReveal key={idx} variant="up" delay={(idx % 3) * 0.06}>
                  <GlassCard interactive className="p-7 h-full space-y-3">
                    <span className="w-8 h-8 rounded-lg bg-[#00BAFF]/10 border border-[#00BAFF]/25 text-[#00BAFF] flex items-center justify-center font-bold text-xs">
                      {idx + 1}
                    </span>
                    <h3 className="font-display font-semibold text-lg text-[#10150d]">{sub.name}</h3>
                    <p className="text-sm text-[#4b5546] leading-relaxed">{sub.desc}</p>
                  </GlassCard>
                </ScrollReveal>
              ))}
            </div>
          </div>

          {/* Benefits */}
          {service.benefits && service.benefits.length > 0 && (
            <div className="space-y-6">
              <ScrollReveal variant="up">
                <SectionHeading
                  eyebrow="Outcomes"
                  title="Business Value Delivered"
                  description="Measurable commercial and technical improvements realized upon deployment."
                />
              </ScrollReveal>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {service.benefits.map((b, idx) => (
                  <ScrollReveal key={idx} variant="up" delay={idx * 0.05}>
                    <GlassCard className="p-5 flex items-start gap-4 h-full">
                      <div className="w-6 h-6 rounded-lg bg-[#00D4FF]/22 border border-[#00D4FF]/45 text-[#00BAFF] flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      <span className="text-sm sm:text-base text-[#10150d]/90 font-medium leading-relaxed">{b}</span>
                    </GlassCard>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          )}

          {/* Tech Stack */}
          <ScrollReveal variant="up">
            <div className="space-y-5">
              <h3 className="font-display font-medium text-2xl sm:text-3xl text-[#10150d]">
                Architectural Stack & Frameworks
              </h3>
              <div className="flex flex-wrap gap-2">
                {(service.tech || []).map((t, idx) => (
                  <span
                    key={idx}
                    className="px-4 py-2 rounded-xl glass-pill text-sm font-medium text-[#10150d]/90"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* FAQs */}
          {service.faqs && service.faqs.length > 0 && (
            <div className="space-y-8">
              <ScrollReveal variant="up">
                <SectionHeading
                  eyebrow="FAQ"
                  title="Frequently Asked Questions"
                  description={`Answers to common technical, timeline, and scoping questions regarding ${service.title}.`}
                />
              </ScrollReveal>

              <div className="space-y-4 max-w-4xl">
                {service.faqs.map((faq, idx) => (
                  <ScrollReveal key={idx} variant="up" delay={idx * 0.06}>
                    <GlassCard className="p-6 sm:p-8 space-y-2">
                      <h3 className="font-display font-semibold text-base sm:text-lg text-[#10150d]">{faq.q}</h3>
                      <p className="text-sm text-[#4b5546] leading-relaxed">{faq.a}</p>
                    </GlassCard>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          )}

          {/* Related Case Study */}
          <ScrollReveal variant="up">
            <GlassPanel className="p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#00BAFF]">
                  Verified Proof • {relatedCaseStudy.category}
                </span>
                <h3 className="font-display font-semibold text-2xl text-[#10150d]">{relatedCaseStudy.title}</h3>
                <p className="text-sm sm:text-base text-[#4b5546] leading-relaxed">{relatedCaseStudy.summary}</p>
              </div>
              <div className="lg:col-span-4 flex justify-start lg:justify-end">
                <GlassButton to={`/case-studies/${relatedCaseStudy.slug}`} variant="secondary">
                  <span>Read Case Study</span>
                  <ArrowRight className="w-4 h-4" />
                </GlassButton>
              </div>
            </GlassPanel>
          </ScrollReveal>

          {/* Final CTA */}
          <ScrollReveal variant="scale">
            <GlassPanel className="p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-2 max-w-xl">
                <h2 className="font-display font-medium text-2xl sm:text-3xl text-[#10150d]">
                  Ready to engineer your {service.title}?
                </h2>
                <p className="text-sm sm:text-base text-[#4b5546]">
                  Schedule a discovery session with our founding architects to map system architectures and execution timelines.
                </p>
              </div>
              <GlassButton to="/contact" variant="primary" className="shrink-0">
                <span>Start Your Project</span>
                <ArrowRight className="w-4 h-4" />
              </GlassButton>
            </GlassPanel>
          </ScrollReveal>
        </div>
      </div>
    </>
  );
};

export default ServicePageTemplate;
