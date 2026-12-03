import React from 'react';
import { Link } from 'react-router-dom';
import {
  Globe,
  Smartphone,
  Cpu,
  BarChart3,
  Palette,
  Server,
  Workflow,
  LifeBuoy,
  Cloud,
  TrendingUp,
  ArrowRight
} from 'lucide-react';
import { ScrollReveal } from '../common/ScrollAnimations';
import { GlassCard, SectionHeading } from '../common/GlassUI';

export const WhatWeBuild = () => {
  const services = [
    {
      title: 'Web Development',
      desc: 'High-speed, SEO-engineered websites and web platforms built with React, Next.js, and modern frontend architecture.',
      tech: ['React', 'Next.js', 'Tailwind CSS'],
      slug: '/services/website-development',
      icon: Globe,
      featured: true
    },
    {
      title: 'Mobile App Development',
      desc: 'Cross-platform iOS & Android applications with offline-first sync, smooth 60fps UI, and native device integrations.',
      tech: ['Flutter', 'Dart', 'React Native'],
      slug: '/services/mobile-app-development',
      icon: Smartphone,
      featured: true
    },
    {
      title: 'AI Solutions & Integration',
      desc: 'Custom LLM agents, RAG knowledge pipelines, and intelligent decision workflows integrated into your operations.',
      tech: ['OpenAI / Claude', 'LangChain', 'PyTorch'],
      slug: '/services/ai-automation',
      icon: Cpu
    },
    {
      title: 'Data Analytics & Business Intelligence',
      desc: 'Real-time executive dashboards, telemetry warehouses, and automated financial & operational reporting.',
      tech: ['PostgreSQL', 'ClickHouse', 'Python'],
      slug: '/services/ai-intelligence',
      icon: BarChart3
    },
    {
      title: 'UI/UX Design',
      desc: 'Research-driven design systems, interactive prototypes, and high-conversion digital product interfaces.',
      tech: ['Design Systems', 'Figma', 'Prototyping'],
      slug: '/services/digital-experience',
      icon: Palette
    },
    {
      title: 'Backend Development',
      desc: 'Secure, high-throughput REST & GraphQL APIs, distributed microservices, and resilient database engineering.',
      tech: ['FastAPI', 'Node.js', 'Django'],
      slug: '/services/cloud-deployment',
      icon: Server
    },
    {
      title: 'Automation Solutions',
      desc: 'WhatsApp Business API dispatch, CRM lead routing, and multi-channel workflow automation that eliminates manual work.',
      tech: ['Webhooks', 'WhatsApp API', 'Pipelines'],
      slug: '/services/ai-automation',
      icon: Workflow
    },
    {
      title: 'Project Development Support',
      desc: 'Dedicated architectural consulting, legacy system modernization, and long-term engineering maintenance.',
      tech: ['Architecture', 'Code Audits', 'SLA Support'],
      slug: '/services/custom-software-development',
      icon: LifeBuoy
    },
    {
      title: 'SaaS Development',
      desc: 'Multi-tenant cloud software platforms engineered with role-based access, billing, and horizontal scalability.',
      tech: ['Multi-Tenant', 'Docker', 'Cloudflare'],
      slug: '/services/web-application-development',
      icon: Cloud
    },
    {
      title: 'Digital Marketing & SEO',
      desc: 'Technical SEO, structured Schema.org indexing, Meta Ads orchestration, and measurable conversion growth.',
      tech: ['Technical SEO', 'Schema.org', 'Analytics'],
      slug: '/services/digital-marketing-seo',
      icon: TrendingUp
    }
  ];

  return (
    <section id="services" className="py-24 sm:py-28 bg-[#EAF2FA]/55 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14 relative z-10">
        {/* Header */}
        <ScrollReveal variant="up">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Engineering Services"
              title="Full-spectrum technology capabilities."
              description="Ten specialized practices spanning product engineering, AI integration, cloud backends, and measurable digital growth."
            />

            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0082B8] hover:text-[#008C85] transition-colors shrink-0 group"
            >
              <span>Explore All Services</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </ScrollReveal>

        {/* Varied Bento Grid (2 Featured 6-col + 8 Balanced 3-col) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
          {services.map((srv, idx) => {
            const Icon = srv.icon;
            const colSpan = srv.featured ? 'lg:col-span-6' : 'lg:col-span-3';
            return (
              <ScrollReveal
                key={idx}
                variant="up"
                delay={(idx % 4) * 0.05}
                className={colSpan}
              >
                <Link to={srv.slug} className="block h-full group">
                  <GlassCard
                    interactive
                    highlight={srv.featured}
                    className={`p-6 sm:p-7 h-full flex flex-col justify-between space-y-5 ${
                      srv.featured ? 'bg-gradient-to-br from-[#02213E]/65 to-[#050C1F]/80' : ''
                    }`}
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div
                          className={`w-11 h-11 rounded-xl flex items-center justify-center border transition-colors ${
                            srv.featured
                              ? 'bg-gradient-to-br from-[#00BAFF]/25 to-[#00D4FF]/15 border-[#00BAFF]/40 text-[#0082B8]'
                              : 'bg-[#00BAFF]/10 border-[#00BAFF]/25 text-[#0082B8] group-hover:bg-[#00BAFF]/20'
                          }`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#647896] group-hover:text-[#0082B8] group-hover:translate-x-1 transition-all" />
                      </div>

                      <div className="space-y-2">
                        <h3 className="font-display text-xl font-medium text-[#050C1F] group-hover:text-[#0082B8] transition-colors">
                          {srv.title}
                        </h3>
                        <p className="text-sm text-[#4B5F7D] leading-relaxed">
                          {srv.desc}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[#050C1F]/[0.08]">
                      {srv.tech.map((t, i) => (
                        <span
                          key={i}
                          className="px-2.5 py-0.5 rounded-md bg-[#050C1F]/[0.04] border border-[#050C1F]/[0.08] text-[11px] text-[#4B5F7D]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </GlassCard>
                </Link>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhatWeBuild;
