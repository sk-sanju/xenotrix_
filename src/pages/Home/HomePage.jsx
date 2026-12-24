import React from 'react';
import { useNavigate } from 'react-router-dom';
import { SEO } from '../../components/common/SEO';
import OverstoryStudioLanding from '../../components/overstory/OverstoryStudioLanding';
import { PRODUCTS, FAQS, COMPANY_INFO } from '../../data/companyData';
import { CLIENT_TESTIMONIALS, CLIENT_LOGOS } from '../../data/portfolioData';

export const HomePage = () => {
  const navigate = useNavigate();

  const xenotrixLogos = [
    { name: 'Nivin Garments', mark: 'watch', type: 'heavy' },
    { name: 'Streevastoo', mark: 'scribe', type: 'serif' },
    { name: 'Tasto Cravix', mark: 'leaf', type: 'serif' },
    { name: 'ZEBA', mark: 'venn', type: 'heavy' },
    { name: 'The VINES', mark: 'scribe', type: 'serif' }
  ];

  const xenotrixStats = [
    { value: 10, suffix: '+', label: 'client systems delivered' },
    { value: 6, label: 'proprietary software suites' },
    { value: 99.98, decimals: 2, suffix: '%', label: 'monitored production SLA' },
    { value: 2025, noComma: true, label: 'founded in Palakkad, Kerala' }
  ];

  const xenotrixServices = {
    kicker: 'What we build',
    title: 'Design, software, and AI under one roof.',
    text: 'Ten specialized engineering practices—from full-stack web & mobile apps to autonomous business workflows.',
    items: [
      {
        title: 'Web & SaaS Engineering',
        art: 'site',
        time: '2 to 6 weeks',
        text: 'High-speed marketing sites, multi-tenant SaaS platforms, and custom web applications built with React, Next.js, and TypeScript.',
        tags: ['React & Next.js', 'SaaS Platforms', 'Technical SEO', 'UI/UX Design']
      },
      {
        title: 'Mobile App Development',
        art: 'product',
        time: '4 to 8 weeks',
        text: 'Cross-platform Flutter and React Native apps for iOS & Android with offline-first sync and smooth native performance.',
        tags: ['Flutter & Dart', 'iOS & Android', 'Offline Sync', 'App Store Launch']
      },
      {
        title: 'AI & Workflow Automation',
        art: 'code',
        time: '2 to 5 weeks',
        text: 'Custom LLM agents, RAG knowledge systems, and WhatsApp Business API automation that eliminate manual operational bottlenecks.',
        tags: ['AI Agents', 'WhatsApp API', 'LangChain', 'Process Automation']
      },
      {
        title: 'Backend, Data & Cloud',
        art: 'system',
        time: 'Ongoing',
        text: 'Scalable FastAPI, Django, and Node.js microservices backed by PostgreSQL, ClickHouse analytics, and Docker cloud infrastructure.',
        tags: ['FastAPI & Python', 'PostgreSQL', 'Data Analytics & BI', 'Cloud & DevOps']
      },
      {
        title: 'Digital Growth & Brand',
        art: 'brand',
        time: '2 to 4 weeks',
        text: 'Visual identity systems, Meta Ads orchestration, and search architecture designed to turn traffic into measurable inquiries.',
        tags: ['Brand Identity', 'Meta Ads', 'Schema.org SEO', 'Conversion Systems']
      }
    ]
  };

  const xenotrixCases = {
    kicker: 'Products & Selected Work',
    title: 'Proprietary platforms built to scale.',
    next: 'Explore all 6 products & client work',
    items: [
      {
        client: PRODUCTS[0].name,
        mark: 'knot',
        kind: PRODUCTS[0].category,
        title: PRODUCTS[0].tagline,
        metric: PRODUCTS[0].metrics[0]?.value || '99.98%',
        metricLabel: PRODUCTS[0].metrics[0]?.label || 'Uptime SLA',
        year: '2025',
        mock: 'dashboard',
        tint: ['#dff6ff', '#00BAFF'],
        href: PRODUCTS[0].ctaLink
      },
      {
        client: PRODUCTS[1].name,
        mark: 'slash',
        kind: PRODUCTS[1].category,
        title: PRODUCTS[1].tagline,
        metric: PRODUCTS[1].metrics[0]?.value || '100%',
        metricLabel: PRODUCTS[1].metrics[0]?.label || 'Audit Accuracy',
        year: '2025',
        mock: 'doc',
        tint: ['#dcf6ff', '#00D4FF'],
        href: PRODUCTS[1].ctaLink
      },
      {
        client: PRODUCTS[2].name,
        mark: 'venn',
        kind: PRODUCTS[2].category,
        title: PRODUCTS[2].tagline,
        metric: PRODUCTS[2].metrics[0]?.value || 'Offline',
        metricLabel: PRODUCTS[2].metrics[0]?.label || 'First Sync',
        year: '2025',
        mock: 'mobile',
        tint: ['#e0f5ff', '#00BAFF'],
        href: PRODUCTS[2].ctaLink
      },
      {
        client: PRODUCTS[5].name,
        mark: 'scribe',
        kind: PRODUCTS[5].category,
        title: PRODUCTS[5].tagline,
        metric: PRODUCTS[5].metrics[0]?.value || 'Neural',
        metricLabel: PRODUCTS[5].metrics[0]?.label || 'Audio Engine',
        year: '2025',
        mock: 'chat',
        tint: ['#d9f4ff', '#00D4FF'],
        href: PRODUCTS[5].ctaLink
      }
    ]
  };

  const xenotrixProcess = {
    kicker: 'How we work',
    title: 'From discovery to production canopy.',
    steps: [
      {
        name: 'Seed',
        when: 'Week 0 to 1',
        title: 'Discovery & Scoping',
        text: 'We audit your workflows, operational bottlenecks, and technical constraints—delivering a clear architecture blueprint and milestone plan.'
      },
      {
        name: 'Sapling',
        when: 'Weeks 1 to 3',
        title: 'UI/UX & Architecture',
        text: 'Design systems, database schemas, and interactive prototypes reviewed weekly with your team before heavy engineering.'
      },
      {
        name: 'Branch',
        when: 'Weeks 3 to 7',
        title: 'Full-Stack Build',
        text: 'Clean frontend, backend APIs, AI integrations, and automated testing shipped continuously on live staging previews.'
      },
      {
        name: 'Canopy',
        when: 'Week 8 onward',
        title: 'Launch & Long-Term Support',
        text: 'Production deployment, security hardening, monitoring, and dedicated engineering support as your business scales.'
      }
    ]
  };

  const xenotrixQuotes = CLIENT_TESTIMONIALS.slice(0, 3).map((t, idx) => {
    const matchedLogo = CLIENT_LOGOS.find(
      (c) =>
        c.name.toLowerCase() === t.company.toLowerCase() ||
        t.company.toLowerCase().includes(c.name.toLowerCase()) ||
        c.name.toLowerCase().includes(t.company.toLowerCase().replace(' store', ''))
    );
    return {
      quote: t.quote,
      name: t.author,
      role: `${t.role}, ${t.company}`,
      logo: matchedLogo?.logo,
      mark: idx === 0 ? 'watch' : idx === 1 ? 'leaf' : 'knot'
    };
  });

  const xenotrixFaq = {
    kicker: 'Questions',
    title: 'Answers before we start.',
    text: 'Clear details on how Xenotrix scopes, builds, and supports software.',
    items: FAQS.map((f) => ({ q: f.q, a: f.a }))
  };

  const handleSubscribe = async (subscriberEmail) => {
    try {
      const res = await fetch('https://formsubmit.co/ajax/info@xenotrix.in', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          email: subscriberEmail,
          _subject: `Newsletter / Updates Subscription: ${subscriberEmail}`,
          _captcha: 'false'
        })
      });
      return res.ok;
    } catch {
      return false;
    }
  };

  const homeFaqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a
      }
    }))
  };

  return (
    <>
      <SEO
        title="Xenotrix Technologies — Innovative for Future | Software, AI & Digital Solutions"
        description="Xenotrix Technologies builds proprietary software products (XenoCRM, XenoFin, XenoBiz, XenoClass, XenoHR, Xenotune) and custom AI, web, mobile, and automation solutions in Mankara, Palakkad, Kerala."
        canonical="https://xenotrix.in/"
        schema={homeFaqSchema}
      />
      <OverstoryStudioLanding
        brand="Xenotrix"
        season="autumn"
        photo="/assets/hero-software.webp"
        theme="light"
        themeToggle={false}
        seed={23}
        status="Innovative for Future • Mankara, Kerala"
        links={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: 'Products', href: '/products' },
          { label: 'Portfolio', href: '/portfolio' },
          { label: 'About', href: '/about' },
        ]}
        hero={{
          lead: 'Software and AI For',
          words: ['SaaS', 'Modern', 'Cloud', 'Growth'],
          tail: 'Businesses.',
          trusted: 'Trusted by regional & commercial partners',
          cue: 'Scroll to rise above'
        }}
        logos={xenotrixLogos}
        clientLogos={CLIENT_LOGOS}
        manifesto={{
          kicker: 'Above the canopy',
          text: 'We are a software and AI engineering team in Kerala. [team] We build proprietary products like XenoCRM & XenoFin and custom platforms [chart] that help modern businesses scale.'
        }}
        stats={xenotrixStats}
        services={xenotrixServices}
        work={xenotrixCases}
        process={xenotrixProcess}
        quotes={xenotrixQuotes}
        pricing={null}
        faq={xenotrixFaq}
        cta={{
          title: "Let's build something worth looking up at.",
          text: 'Tell us what you are building, modernizing, or automating. Our engineering leads respond within 24 hours.',
          button: 'Start a project'
        }}
        footer={{
          columns: [
            {
              title: 'Company',
              links: [
                { label: 'About Xenotrix', href: '/about' },
                { label: 'Client Portfolio', href: '/portfolio' },
                { label: 'Case Studies', href: '/case-studies' },
                { label: 'Contact', href: '/contact' }
              ]
            },
            {
              title: 'Services',
              links: [
                { label: 'Web Development', href: '/services/website-development' },
                { label: 'Mobile Apps', href: '/services/mobile-app-development' },
                { label: 'AI & Automation', href: '/services/ai-automation' },
                { label: 'All Services', href: '/services' }
              ]
            },
            {
              title: 'Products',
              links: [
                { label: 'XenoCRM', href: '/products/xenocrm' },
                { label: 'XenoFin', href: '/products/xenofin' },
                { label: 'XenoBiz', href: '/products/xenobiz' },
                { label: 'All Products', href: '/products' }
              ]
            }
          ],
          city: 'Mankara, Palakkad',
          timeZone: 'Asia/Kolkata',
          note: 'Innovative for Future • Kerala, India'
        }}
        email={COMPANY_INFO.email}
        onBook={() => navigate('/contact')}
        onSubscribe={handleSubscribe}
      />
    </>
  );
};

export default HomePage;
