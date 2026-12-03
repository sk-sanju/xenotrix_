import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowRight, Check, Lock, Zap, Globe2, MessageSquare } from 'lucide-react';
import { SEO } from '../../components/common/SEO';
import { PRODUCTS } from '../../data/companyData';
import { NotFoundPage } from '../NotFoundPage';
import { ScrollReveal } from '../../components/common/ScrollAnimations';
import { GlassCard, GlassPanel, GlassButton, GlassBadge, SectionHeading } from '../../components/common/GlassUI';

export const ProductDetailPage = () => {
  const { id } = useParams();
  const product = PRODUCTS.find((p) => p.id === id);

  if (!product) {
    return <NotFoundPage />;
  }

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: product.name,
    applicationCategory: product.category,
    operatingSystem: 'Web, Cloud, Cross-Platform',
    description: product.description,
    publisher: { '@type': 'Organization', name: 'Xenotrix Technologies' }
  };

  const canonicalUrl = `https://xenotrix.in/products/${product.id}`;
  const breadcrumbs = [
    { name: 'Home', item: '/' },
    { name: 'Products', item: '/products' },
    { name: product.name, item: `/products/${product.id}` }
  ];

  return (
    <>
      <SEO
        title={`${product.name} — ${product.tagline} | Xenotrix Technologies`}
        description={product.description}
        canonical={canonicalUrl}
        breadcrumbs={breadcrumbs}
        schema={schema}
      />
      <div className="pt-32 pb-24 bg-[#f4f6f0] text-[#10150d] min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#4b5546]">
            <Link to="/" className="hover:text-[#00BAFF] transition-colors">Home</Link>
            <span>/</span>
            <Link to="/products" className="hover:text-[#00BAFF] transition-colors">Products</Link>
            <span>/</span>
            <span className="text-[#10150d] font-medium">{product.name}</span>
          </nav>

          {/* Header */}
          <ScrollReveal variant="up">
            <div className="space-y-6 max-w-3xl">
              <div className="flex flex-wrap items-center gap-3">
                <GlassBadge variant="cyan">{product.category}</GlassBadge>
                <GlassBadge variant="turquoise">{product.statusLabel}</GlassBadge>
              </div>

              <h1 className="font-display font-semibold text-4xl sm:text-5xl lg:text-6xl text-[#10150d] tracking-tight leading-[1.06]">
                {product.name}
              </h1>

              <p className="text-lg sm:text-xl text-[#00BAFF] font-medium leading-relaxed">
                {product.tagline}
              </p>

              <p className="text-base sm:text-lg text-[#4b5546] leading-relaxed">
                {product.description}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <GlassButton to="/contact" variant="primary">
                  <span>Request Enterprise Demo</span>
                  <ArrowRight className="w-4 h-4" />
                </GlassButton>

                <GlassButton
                  href={`https://wa.me/+919995544316?text=${encodeURIComponent(`Hello Xenotrix team, I'd like more information about ${product.name}.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="secondary"
                >
                  <MessageSquare className="w-4 h-4 text-[#00BAFF]" />
                  <span>Inquire on WhatsApp</span>
                </GlassButton>
              </div>
            </div>
          </ScrollReveal>

          {/* Key Metrics Strip */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {product.metrics.map((m, idx) => (
              <ScrollReveal key={idx} variant="up" delay={idx * 0.06}>
                <GlassCard interactive className="p-6 sm:p-8 space-y-2 h-full">
                  <div className="text-xs text-[#4b5546] font-medium">{m.label}</div>
                  <div className="text-2xl sm:text-3xl font-display font-semibold text-[#10150d]">{m.value}</div>
                </GlassCard>
              </ScrollReveal>
            ))}
          </div>

          {/* System Console */}
          <ScrollReveal variant="up">
            <GlassPanel className="p-6 sm:p-10 space-y-6">
              <div className="flex items-center justify-between border-b border-[#10150d]/12 pb-4">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#10150d]/15" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#10150d]/15" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#00BAFF]/75" />
                  <span className="text-xs text-[#4b5546] font-medium ml-2">
                    app.xenotrix.in/{product.id}/console
                  </span>
                </div>
                <div className="text-xs font-semibold text-[#00BAFF]">Active Production Runtime</div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center py-2">
                <div className="lg:col-span-7 space-y-4">
                  <h3 className="font-display text-2xl font-semibold text-[#10150d]">
                    Enterprise System Architecture
                  </h3>
                  <p className="text-sm sm:text-base text-[#4b5546] leading-relaxed">{product.overview}</p>
                  <div className="space-y-2.5 pt-2 text-sm text-[#10150d]/90">
                    <div className="flex items-center gap-2.5">
                      <Lock className="w-4 h-4 text-[#00BAFF]" />
                      <span>Role-Based Access Control (RBAC) & AES-256 Encryption</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Zap className="w-4 h-4 text-[#00BAFF]" />
                      <span>Sub-Second Realtime Synchronization over WebSockets</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Globe2 className="w-4 h-4 text-[#00BAFF]" />
                      <span>Multi-Region Cloud Hosting with 99.98% High Availability</span>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 p-6 rounded-2xl bg-white/75 border border-[#10150d]/12 space-y-3 text-xs">
                  <div className="text-[#4b5546] border-b border-[#10150d]/12 pb-2 flex justify-between font-medium">
                    <span>Runtime Telemetry</span>
                    <span className="text-[#00BAFF]">Live Node</span>
                  </div>
                  <div className="space-y-2 text-[#10150d]/90">
                    <div className="flex justify-between p-2.5 rounded-xl bg-white/75">
                      <span className="font-medium">Database Cluster:</span>
                      <span className="font-semibold text-[#00BAFF]">Healthy (100%)</span>
                    </div>
                    <div className="flex justify-between p-2.5 rounded-xl bg-white/75">
                      <span className="font-medium">API Gateway Latency:</span>
                      <span className="font-semibold text-[#00BAFF]">&lt; 35ms</span>
                    </div>
                    <div className="flex justify-between p-2.5 rounded-xl bg-white/75">
                      <span className="font-medium">Multi-Tenancy Isolation:</span>
                      <span className="font-semibold text-[#10150d]">Enforced</span>
                    </div>
                  </div>
                </div>
              </div>
            </GlassPanel>
          </ScrollReveal>

          {/* Features Grid */}
          <div className="space-y-8">
            <ScrollReveal variant="up">
              <SectionHeading
                eyebrow="Capabilities"
                title="System Capabilities"
                description={`Core operational features built into ${product.name} to maximize automation and team output.`}
              />
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {product.features.map((feat, idx) => (
                <ScrollReveal key={idx} variant="up" delay={(idx % 3) * 0.05}>
                  <GlassCard interactive className="p-6 space-y-3 h-full">
                    <div className="w-8 h-8 rounded-lg bg-[#00BAFF]/10 border border-[#00BAFF]/25 text-[#00BAFF] flex items-center justify-center">
                      <Check className="w-4 h-4" />
                    </div>
                    <h4 className="font-display font-semibold text-base text-[#10150d]">{feat}</h4>
                    <p className="text-sm text-[#4b5546] leading-relaxed">
                      Built for enterprise workflows with automated edge case handling and data validation.
                    </p>
                  </GlassCard>
                </ScrollReveal>
              ))}
            </div>
          </div>

          {/* Tech Stack */}
          <ScrollReveal variant="up">
            <div className="space-y-5">
              <h3 className="font-display font-medium text-2xl sm:text-3xl text-[#10150d]">
                Underlying Technology Architecture
              </h3>
              <div className="flex flex-wrap gap-2">
                {product.techStack.map((tech, idx) => (
                  <span key={idx} className="px-4 py-2 rounded-xl glass-pill text-sm font-medium text-[#10150d]/90">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* CTA */}
          <ScrollReveal variant="scale">
            <GlassPanel className="p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-2 max-w-xl">
                <h3 className="font-display font-medium text-2xl sm:text-3xl text-[#10150d]">
                  Ready to deploy {product.name}?
                </h3>
                <p className="text-sm sm:text-base text-[#4b5546]">
                  Schedule a consultation with our engineering team to assess integration blueprints and deployment timelines.
                </p>
              </div>
              <GlassButton to="/contact" variant="primary" className="shrink-0">
                <span>Start Deployment Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </GlassButton>
            </GlassPanel>
          </ScrollReveal>
        </div>
      </div>
    </>
  );
};

export default ProductDetailPage;
