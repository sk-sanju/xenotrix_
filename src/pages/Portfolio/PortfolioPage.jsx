import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowRight, 
  Check, 
  Search, 
  X, 
  ChevronRight,
  TrendingUp,
  Clock,
  Cpu,
  Building2,
  Quote,
  ShieldCheck,
  Mail,
  Phone,
  CheckCircle2,
  ExternalLink
} from 'lucide-react';
import { SEO } from '../../components/common/SEO';
import { ScrollReveal, ScrollStagger, ScrollStaggerItem } from '../../components/common/ScrollAnimations';
import { 
  CLIENT_STATS, 
  CLIENT_LOGOS, 
  PORTFOLIO_PROJECTS, 
  CLIENT_TESTIMONIALS, 
  ENGAGEMENT_WORKFLOW 
} from '../../data/portfolioData';
import { COMPANY_INFO } from '../../data/companyData';
import { GlassButton, GlassCard, OverstoryPageHero } from '../../components/common/GlassUI';

export const PortfolioPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeModalProject, setActiveModalProject] = useState(null);

  const categories = useMemo(() => {
    const list = ['All'];
    PORTFOLIO_PROJECTS.forEach((p) => {
      if (p.category && !list.includes(p.category)) {
        list.push(p.category);
      }
    });
    return list;
  }, []);

  // Filter projects based on category and search query
  const filteredProjects = useMemo(() => {
    return PORTFOLIO_PROJECTS.filter((proj) => {
      const matchesCategory = selectedCategory === 'All' || proj.category === selectedCategory;

      const query = searchQuery.toLowerCase().trim();
      if (!query) return matchesCategory;

      const matchesSearch = 
        proj.title?.toLowerCase().includes(query) ||
        proj.client?.toLowerCase().includes(query) ||
        proj.industry?.toLowerCase().includes(query) ||
        proj.tagline?.toLowerCase().includes(query) ||
        proj.techStack?.some(t => t.toLowerCase().includes(query));

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const featuredProjects = useMemo(() => {
    return PORTFOLIO_PROJECTS.filter(p => p.featured);
  }, []);

  const breadcrumbs = [
    { name: 'Home', item: '/' },
    { name: 'Portfolio', item: '/portfolio' }
  ];

  return (
    <>
      <SEO
        title="Client Portfolio & Worked Sectors — Xenotrix Technologies"
        description="Explore Xenotrix Technologies' client portfolio across Fashion & Handlooms, Healthcare & Ayurveda, Food Manufacturing, and Commercial Trading in Kerala and beyond."
        canonical="https://xenotrix.in/portfolio"
        breadcrumbs={breadcrumbs}
      />

      <OverstoryPageHero
        kicker="Client Portfolio"
        number="01"
        title="Client deliverables and"
        serifWord="engineering"
        tail="proof."
        description="Production websites, e-commerce platforms, WhatsApp automation, and digital growth systems built for partners across Fashion & Handlooms, Healthcare, Food Manufacturing, and Commercial Trading."
        breadcrumbs={breadcrumbs}
      >
        <div className="flex flex-wrap items-center gap-4">
          <GlassButton href="#projects-matrix" variant="primary">
            <span>Browse Client Projects</span>
            <ArrowRight className="w-4 h-4" />
          </GlassButton>
          <GlassButton to="/contact" variant="secondary">
            <span>Schedule Architectural Discovery</span>
            <ChevronRight className="w-4 h-4" />
          </GlassButton>
        </div>
      </OverstoryPageHero>

      <div className="py-16 sm:py-20 bg-[#f4f6f0] text-[#10150d] min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">

          {/* 2. Key Metrics Bar */}
          {CLIENT_STATS?.length > 0 && (
            <ScrollStagger className="grid grid-cols-2 lg:grid-cols-4 gap-4" staggerDelay={0.08}>
              {CLIENT_STATS.map((stat, idx) => (
                <ScrollStaggerItem key={idx} variant="up">
                  <GlassCard
                    interactive
                    className="h-full p-6 rounded-[24px] space-y-1"
                  >
                    <div className="text-2xl sm:text-3xl font-semibold text-[#10150d]">
                      {stat.value}
                    </div>
                    <div className="text-sm font-semibold text-[#10150d]">
                      {stat.label}
                    </div>
                    <div className="text-xs text-[#4b5546]">
                      {stat.sub}
                    </div>
                  </GlassCard>
                </ScrollStaggerItem>
              ))}
            </ScrollStagger>
          )}

          {/* 3. Client Brands Showcase */}
          {CLIENT_LOGOS?.length > 0 && (
            <div id="trusted-partners" className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#10150d]/12 pb-4">
                <div className="text-xs font-semibold text-[#00BAFF]">
                  Trusted by Regional & Commercial Partners
                </div>
                <span className="text-xs text-[#4b5546]">
                  Kerala, India & Global Operations
                </span>
              </div>

              <ScrollReveal variant="up">
                <div className="client-marquee-wrap relative overflow-hidden py-3 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
                  <div className="animate-client-marquee gap-4 pr-4">
                    {[...CLIENT_LOGOS, ...CLIENT_LOGOS].map((client, idx) => {
                      const CardTag = client.website ? 'a' : 'div';
                      const linkProps = client.website
                        ? { href: client.website, target: '_blank', rel: 'noopener noreferrer' }
                        : {};
                      return (
                        <CardTag
                          key={`${client.id}-${idx}`}
                          {...linkProps}
                          className={`w-[220px] sm:w-[240px] shrink-0 p-5 rounded-[24px] glass-card flex flex-col items-center justify-center text-center space-y-3.5 transition-all duration-300 group ${
                            client.website
                              ? 'hover:-translate-y-1.5 hover:border-[#00BAFF]/55 hover:shadow-[0_18px_40px_-14px_rgba(0,186,255,0.28)] cursor-pointer'
                              : 'hover:-translate-y-1'
                          }`}
                        >
                          <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center p-2.5 border border-[#10150d]/10 group-hover:border-[#00BAFF]/50 group-hover:scale-105 transition-all duration-300 overflow-hidden shrink-0 shadow-[0_6px_18px_-8px_rgba(16,21,13,0.12)]">
                            {client.logo ? (
                              <img
                                src={client.logo}
                                alt={client.name}
                                className="max-h-full max-w-full object-contain"
                                loading="lazy"
                              />
                            ) : (
                              <div className="w-full h-full rounded-xl bg-[#10150d] text-[#f4f6f0] flex items-center justify-center font-bold text-xs">
                                {client.initials}
                              </div>
                            )}
                          </div>
                          <div className="w-full space-y-0.5">
                            <div className="text-sm font-semibold text-[#10150d] group-hover:text-[#00BAFF] transition-colors truncate flex items-center justify-center gap-1.5">
                              <span className="truncate">{client.name}</span>
                              {client.website && (
                                <ExternalLink className="w-3 h-3 text-[#00BAFF] opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                              )}
                            </div>
                            <div className="text-[11px] text-[#4b5546] truncate">
                              {client.category}
                            </div>
                          </div>
                        </CardTag>
                      );
                    })}
                  </div>
                </div>
              </ScrollReveal>
            </div>
          )}

          {/* 4. Flagship Client Spotlights */}
          {featuredProjects?.length > 0 && (
            <div className="space-y-10">
              <div className="space-y-2">
                <h2 className="font-normal text-3xl sm:text-4xl text-[#10150d] tracking-tight">
                  Featured Client Spotlights
                </h2>
                <p className="text-sm sm:text-base text-[#4b5546] max-w-2xl">
                  Deep architectural breakdowns of milestone platforms built, shipped, and actively scaled by Xenotrix Technologies.
                </p>
              </div>

              <div className="space-y-8">
                {featuredProjects.map((proj) => (
                  <GlassCard
                    interactive
                    key={proj.id}
                    className="p-8 sm:p-10 rounded-xl space-y-8"
                  >
                    {/* Header Row */}
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-[#10150d]/12 pb-6">
                      <div className="space-y-2 max-w-3xl">
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className="font-semibold text-[#00BAFF] bg-white/75 border border-[#10150d]/10 px-3 py-1 rounded">
                            {proj.client}
                          </span>
                          <span className="text-[#4b5546]">
                            {proj.industry} • {proj.location}
                          </span>
                          <span className="text-[#10150d] bg-white/75 border border-[#10150d]/10 px-2.5 py-1 rounded font-medium">
                            {proj.engagementType}
                          </span>
                          {proj.liveUrl && (
                            <a
                              href={proj.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#00BAFF]/10 hover:bg-[#00BAFF]/25 text-[#00BAFF] font-semibold transition-colors"
                              title="Visit live client website"
                            >
                              <span>
                                {proj.liveUrl.includes('google.com') || proj.liveUrl.includes('maps')
                                  ? 'Google Business Profile'
                                  : proj.liveUrl.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}
                              </span>
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          )}
                        </div>

                        <h3 className="font-semibold text-2xl sm:text-3xl text-[#10150d]">
                          {proj.title}
                        </h3>

                        <p className="text-sm sm:text-base text-[#4b5546] leading-relaxed">
                          {proj.tagline}
                        </p>
                      </div>

                      {/* Hero Metric Pill */}
                      <div className="shrink-0 p-5 rounded-lg bg-white/75 border border-[#10150d]/10 space-y-1 text-left lg:text-right">
                        <span className="text-xs font-semibold text-[#00BAFF]">Verified Impact</span>
                        <div className="font-semibold text-xl text-[#10150d]">
                          {proj.heroMetric}
                        </div>
                      </div>
                    </div>

                    {/* 4 Metrics Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                      {proj.metrics.map((m, mIdx) => (
                        <div key={mIdx} className="p-4 rounded-lg bg-white/75 border border-[#10150d]/10 space-y-1">
                          <div className="text-xl font-semibold text-[#10150d]">
                            {m.val}
                          </div>
                          <div className="text-xs text-[#4b5546]">
                            {m.label}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Challenge & Solution Side-by-Side */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="p-6 rounded-lg bg-white/75 border border-[#10150d]/10 space-y-2">
                        <div className="text-xs font-semibold text-[#4b5546]">
                          The Operational Challenge
                        </div>
                        <p className="text-sm text-[#10150d] leading-relaxed">
                          {proj.challenge}
                        </p>
                      </div>

                      <div className="p-6 rounded-lg bg-white/75 border border-[#10150d]/10 space-y-2">
                        <div className="text-xs font-semibold text-[#00BAFF]">
                          The Xenotrix Architecture
                        </div>
                        <p className="text-sm text-[#10150d] leading-relaxed">
                          {proj.solution}
                        </p>
                      </div>
                    </div>

                    {/* Tech Stack & Action Footer */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-[#10150d]/12">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-medium text-[#4b5546] mr-1">Stack:</span>
                        {proj.techStack.map((tech, tIdx) => (
                          <span 
                            key={tIdx}
                            className="px-2.5 py-1 rounded bg-white/75 border border-[#10150d]/10 text-xs font-medium text-[#10150d]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center gap-3 shrink-0 flex-wrap">
                        {proj.liveUrl && (
                          <a
                            href={proj.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-[#00BAFF] hover:bg-[#0b5f69] text-[#10150d] text-xs font-semibold transition-colors shadow-xs"
                          >
                            <span>
                              {proj.liveUrl.includes('instagram.com')
                                ? 'Instagram Store'
                                : proj.liveUrl.includes('google.com') || proj.liveUrl.includes('maps')
                                ? 'Google Business Profile'
                                : 'Live Website'}
                            </span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}

                        <button
                          onClick={() => setActiveModalProject(proj)}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-white/75 border border-[#10150d]/10 hover:bg-[#10150d]/[0.06] text-xs font-semibold text-[#10150d] transition-colors cursor-pointer"
                        >
                          <span>Specifications</span>
                          <ChevronRight className="w-3.5 h-3.5 text-[#00BAFF]" />
                        </button>

                        <Link
                          to="/contact"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-[#10150d] hover:bg-[#00BAFF] text-[#f4f6f0] font-semibold text-xs font-semibold transition-colors"
                        >
                          <span>Build Similar</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </GlassCard>
                ))}
              </div>
            </div>
          )}

          {/* 5. Interactive Filterable Client Projects Matrix */}
          <div id="projects-matrix" className="space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <h2 className="font-normal text-3xl sm:text-4xl text-[#10150d] tracking-tight">
                  All Client Engagements
                </h2>
                <p className="text-sm sm:text-base text-[#4b5546]">
                  Filter by worked sector or search by client name, industry, or stack (e.g., React, E-Commerce, WhatsApp API, Local SEO, Meta Ads).
                </p>
              </div>

              {/* Search Box */}
              <div className="relative w-full md:w-80 shrink-0">
                <Search className="w-4 h-4 text-[#4b5546] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  placeholder="Search clients, tech, domains..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full glass-input rounded-xl pl-10 pr-10 py-2.5 text-sm"
                />
                {searchQuery && (
                  <button 
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#4b5546] hover:text-[#10150d]"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Filter Buttons Tabs */}
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-[#10150d] hover:bg-[#00BAFF] text-[#f4f6f0] font-semibold'
                      : 'glass-card text-[#10150d] hover:bg-[#10150d]/[0.06]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Results Counter */}
            <div className="flex items-center justify-between text-xs text-[#4b5546]">
              <div>
                Showing <span className="text-[#00BAFF] font-semibold">{filteredProjects.length}</span> verified client deliverables
              </div>
              {(selectedCategory !== 'All' || searchQuery) && (
                <button
                  onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }}
                  className="text-[#00BAFF] hover:underline flex items-center gap-1 cursor-pointer font-medium"
                >
                  <span>Reset Filters</span>
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>

            {/* Projects Grid */}
            {filteredProjects.length === 0 ? (
              <div className="p-16 rounded-xl glass-card text-center space-y-4">
                <h3 className="text-xl font-semibold text-[#10150d]">No Client Projects Found</h3>
                <p className="text-sm text-[#4b5546] max-w-md mx-auto">
                  No projects matched your search criteria "{searchQuery}". Try searching for another technology (e.g. "React", "Python", "Flutter") or clear the filters.
                </p>
                <button
                  onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }}
                  className="px-5 py-2.5 rounded bg-[#10150d] hover:bg-[#00BAFF] text-[#f4f6f0] font-semibold text-[#10150d] text-xs font-semibold hover:bg-[#00BAFF] hover:text-[#10150d] transition-colors cursor-pointer"
                >
                  View All Projects
                </button>
              </div>
            ) : (
              <ScrollStagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" staggerDelay={0.06}>
                {filteredProjects.map((project) => (
                  <ScrollStaggerItem key={project.id} variant="up">
                    <GlassCard
                      interactive
                      className="h-full p-8 rounded-xl flex flex-col justify-between space-y-6 group"
                    >
                      <div className="space-y-4">
                        {/* Top Card Bar */}
                        <div className="flex items-start justify-between gap-3">
                          <span className="text-xs font-medium text-[#00BAFF] bg-white/75 border border-[#10150d]/10 px-2.5 py-1 rounded">
                            {project.industry}
                          </span>
                          <span className="text-xs text-[#4b5546]">
                            {project.location.split(',')[0]}
                          </span>
                        </div>

                        {/* Title & Tagline */}
                        <div className="space-y-1.5">
                          <div className="text-xs font-semibold text-[#00BAFF]">
                            {project.client}
                          </div>
                          <h3 className="font-semibold text-xl text-[#10150d] leading-snug">
                            {project.title}
                          </h3>
                          <p className="text-sm text-[#4b5546] line-clamp-3 leading-relaxed">
                            {project.tagline}
                          </p>
                        </div>

                        {/* Hero Impact Badge */}
                        <div className="p-3 rounded-lg bg-white/75 border border-[#10150d]/10 flex items-center gap-2.5 text-xs text-[#10150d] font-medium">
                          <TrendingUp className="w-4 h-4 text-[#00BAFF] shrink-0" />
                          <span className="truncate">{project.heroMetric}</span>
                        </div>

                        {/* Tech Stack Chips */}
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {project.techStack.slice(0, 4).map((tech, idx) => (
                            <span
                              key={idx}
                              className="px-2.5 py-1 rounded-full bg-[#f4f6f0] border border-[#10150d]/10 text-[#10150d] text-xs font-medium"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Bottom Card Actions */}
                      <div className="pt-4 border-t border-[#10150d]/12 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => setActiveModalProject(project)}
                            className="text-xs font-semibold text-[#00BAFF] hover:text-[#10150d] flex items-center gap-1 transition-colors cursor-pointer"
                          >
                            <span>Specifications</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </button>

                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-xs font-semibold text-[#00BAFF] hover:text-[#10150d] flex items-center gap-1 transition-colors"
                            >
                              <span>
                                {project.liveUrl.includes('instagram.com')
                                  ? 'Instagram Store'
                                  : project.liveUrl.includes('google.com') || project.liveUrl.includes('maps')
                                  ? 'Google Maps'
                                  : 'Live Site'}
                              </span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                        </div>

                        <Link
                          to="/contact"
                          className="p-2.5 rounded-full bg-[#f4f6f0] border border-[#10150d]/12 text-[#10150d] hover:bg-[#10150d] hover:text-[#f4f6f0] transition-colors cursor-pointer"
                          title="Inquire about similar solution"
                          aria-label={`Inquire about ${project.title}`}
                        >
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                      </div>
                    </GlassCard>
                  </ScrollStaggerItem>
                ))}
              </ScrollStagger>
            )}
          </div>

          {/* 6. Verified Client Endorsements & Testimonials */}
          {CLIENT_TESTIMONIALS?.length > 0 && (
            <div className="space-y-10">
              <div className="space-y-2">
                <h2 className="font-normal text-3xl sm:text-4xl text-[#10150d] tracking-tight">
                  Client Leadership Endorsements
                </h2>
                <p className="text-sm sm:text-base text-[#4b5546] max-w-xl">
                  Feedback from enterprise founders, directors, and operational heads who build with Xenotrix.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {CLIENT_TESTIMONIALS.map((t, idx) => {
                  const matchedLogo = CLIENT_LOGOS.find(
                    (c) =>
                      c.name.toLowerCase() === t.company.toLowerCase() ||
                      t.company.toLowerCase().includes(c.name.toLowerCase()) ||
                      c.name.toLowerCase().includes(t.company.toLowerCase().replace(' store', ''))
                  );
                  return (
                    <GlassCard
                      interactive
                      key={idx}
                      className="p-8 rounded-[24px] flex flex-col justify-between space-y-6"
                    >
                      <div className="space-y-4">
                        <div className="text-xs font-semibold text-[#00BAFF] bg-white/75 border border-[#10150d]/10 px-3 py-1 rounded-full inline-block">
                          {t.metric}
                        </div>

                        <p className="text-sm text-[#10150d] leading-relaxed italic">
                          "{t.quote}"
                        </p>
                      </div>

                      <div className="pt-4 border-t border-[#10150d]/12 flex items-center gap-3">
                        <div className="w-11 h-11 rounded-xl bg-white border border-[#10150d]/10 p-1.5 flex items-center justify-center overflow-hidden shrink-0">
                          {matchedLogo?.logo ? (
                            <img
                              src={matchedLogo.logo}
                              alt={t.company}
                              className="w-full h-full object-contain"
                              loading="lazy"
                            />
                          ) : (
                            <span className="font-bold text-xs text-[#10150d]">
                              {t.author.split(' ').map(n => n[0]).join('')}
                            </span>
                          )}
                        </div>
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-[#10150d] truncate">
                            {t.author}
                          </div>
                          <div className="text-xs text-[#4b5546] truncate">
                            {t.role}
                          </div>
                          <div className="text-xs text-[#00BAFF] truncate font-medium">
                            {t.company} • {t.location}
                          </div>
                        </div>
                      </div>
                    </GlassCard>
                  );
                })}
              </div>
            </div>
          )}

          {/* 7. Client Engagement Framework */}
          {ENGAGEMENT_WORKFLOW?.length > 0 && (
            <div className="space-y-10">
              <div className="space-y-2">
                <h2 className="font-normal text-3xl sm:text-4xl text-[#10150d] tracking-tight">
                  Engineering Partnership Lifecycle
                </h2>
                <p className="text-sm sm:text-base text-[#4b5546] max-w-xl">
                  A predictable, transparent 4-stage engineering process designed for zero surprises and guaranteed milestone execution.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {ENGAGEMENT_WORKFLOW.map((wf, idx) => (
                  <GlassCard
                    interactive
                    key={idx}
                    className="p-8 rounded-xl space-y-4 flex flex-col justify-between"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-2xl text-[#00BAFF]">
                          {wf.step}
                        </span>
                        <span className="text-xs text-[#4b5546] bg-white/75 border border-[#10150d]/10 px-2 py-0.5 rounded">
                          {wf.timeframe}
                        </span>
                      </div>

                      <h3 className="font-semibold text-lg text-[#10150d]">
                        {wf.phase}
                      </h3>

                      <p className="text-sm text-[#4b5546] leading-relaxed">
                        {wf.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#10150d]/12 space-y-1.5">
                      <div className="text-xs font-semibold text-[#10150d]">Key Deliverables:</div>
                      {wf.deliverables?.map((d, dIdx) => (
                        <div key={dIdx} className="flex items-center gap-1.5 text-xs text-[#4b5546]">
                          <Check className="w-3.5 h-3.5 text-[#00BAFF] shrink-0" />
                          <span className="truncate">{d}</span>
                        </div>
                      ))}
                    </div>
                  </GlassCard>
                ))}
              </div>
            </div>
          )}

          {/* 8. Conversion & Inquiry Callout */}
          <div className="p-8 sm:p-12 rounded-xl glass-card flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <h2 className="font-normal text-2xl sm:text-3xl text-[#10150d]">
                Have a mission-critical system to build?
              </h2>
              <p className="text-sm sm:text-base text-[#4b5546]">
                Schedule an architectural discovery session with our technical leads. We evaluate your scope, analyze edge cases, and present a clear technical blueprint within 48 hours.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded bg-[#10150d] hover:bg-[#00BAFF] text-[#f4f6f0] font-semibold font-medium text-sm transition-colors"
              >
                <span>Talk to Xenotrix Engineering</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

        </div>
      </div>

      {/* 9. Interactive Technical Specs Modal */}
      <AnimatePresence>
        {activeModalProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveModalProject(null)}
              className="fixed inset-0 bg-[#10150d] hover:bg-[#00BAFF] text-[#f4f6f0] font-semibold/50"
            />

            {/* Modal Dialog */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: 10 }}
              transition={{ duration: 0.15 }}
              className="relative w-full max-w-3xl rounded-xl bg-white/75 border border-[#10150d]/10 p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto z-10 text-[#10150d] border border-[#10150d]/12 shadow-2xl"
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveModalProject(null)}
                className="absolute top-5 right-5 p-2 rounded glass-card hover:border-[#00BAFF]/40 text-[#4b5546] hover:text-[#10150d] transition-colors cursor-pointer"
                aria-label="Close dialog"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Modal Header */}
              <div className="space-y-2 pr-8 border-b border-[#10150d]/12 pb-5">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-semibold text-[#00BAFF] glass-card px-2.5 py-1 rounded">
                    {activeModalProject.client}
                  </span>
                  <span className="text-[#4b5546]">
                    {activeModalProject.industry} • {activeModalProject.location}
                  </span>
                  <span className="text-[#4b5546]">
                    Year: {activeModalProject.year}
                  </span>
                </div>
                <h3 className="font-semibold text-2xl sm:text-3xl text-[#10150d]">
                  {activeModalProject.title}
                </h3>
                <p className="text-xs font-semibold text-[#00BAFF]">
                  {activeModalProject.engagementType}
                </p>
              </div>

              {/* Verified Impact Banner */}
              <div className="p-4 rounded-lg glass-card flex items-center justify-between text-xs">
                <span className="text-[#4b5546] font-medium">Primary Milestone:</span>
                <span className="font-semibold text-[#00BAFF] text-sm">{activeModalProject.heroMetric}</span>
              </div>

              {/* Metrics Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {activeModalProject.metrics.map((m, idx) => (
                  <div key={idx} className="p-3 rounded-lg glass-card space-y-0.5">
                    <div className="text-lg font-semibold text-[#10150d]">{m.val}</div>
                    <div className="text-xs text-[#4b5546]">{m.label}</div>
                  </div>
                ))}
              </div>

              {/* Challenge & Solution */}
              <div className="space-y-4 text-sm">
                <div className="p-4 rounded-lg glass-card space-y-1">
                  <span className="text-xs font-semibold text-[#4b5546]">Business Challenge:</span>
                  <p className="text-[#10150d] leading-relaxed">{activeModalProject.challenge}</p>
                </div>

                <div className="p-4 rounded-lg glass-card space-y-1">
                  <span className="text-xs font-semibold text-[#00BAFF]">Architectural Strategy:</span>
                  <p className="text-[#10150d] leading-relaxed">{activeModalProject.architecture}</p>
                </div>
              </div>

              {/* Key Deliverables */}
              <div className="space-y-2.5">
                <h4 className="text-xs font-semibold text-[#10150d]">Key Production Deliverables:</h4>
                <ul className="space-y-2">
                  {activeModalProject.deliverables.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-[#4b5546]">
                      <Check className="w-4 h-4 text-[#00BAFF] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technology Stack Badges */}
              <div className="space-y-2 pt-2">
                <h4 className="text-xs font-semibold text-[#10150d]">Technology Stack:</h4>
                <div className="flex flex-wrap gap-2">
                  {activeModalProject.techStack.map((tech, idx) => (
                    <span 
                      key={idx}
                      className="px-3 py-1 rounded glass-card text-xs text-[#10150d] font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-[#10150d]/12 flex flex-col sm:flex-row items-center justify-end gap-3">
                {activeModalProject.liveUrl && (
                  <a
                    href={activeModalProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded bg-[#00BAFF] hover:bg-[#0b5f69] text-[#10150d] text-xs font-semibold transition-colors"
                  >
                    <span>
                      {activeModalProject.liveUrl.includes('instagram.com')
                        ? 'View Instagram Store'
                        : activeModalProject.liveUrl.includes('google.com') || activeModalProject.liveUrl.includes('maps')
                        ? 'View on Google Maps'
                        : 'Visit Live Website'}
                    </span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}

                <button
                  onClick={() => setActiveModalProject(null)}
                  className="w-full sm:w-auto px-5 py-2.5 rounded glass-card hover:border-[#00BAFF]/40 text-[#10150d] text-xs font-medium cursor-pointer"
                >
                  Close
                </button>

                <Link
                  to="/contact"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded bg-[#10150d] hover:bg-[#00BAFF] text-[#f4f6f0] font-semibold text-xs font-medium transition-colors cursor-pointer"
                >
                  <span>Inquire About Similar Architecture</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

export default PortfolioPage;
