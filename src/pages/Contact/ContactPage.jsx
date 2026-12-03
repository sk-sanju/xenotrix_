import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  MessageSquare,
  Send,
  CheckCircle2,
  Loader2,
  MapPin,
  ShieldCheck,
  Clock
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { SEO } from '../../components/common/SEO';
import { COMPANY_INFO } from '../../data/companyData';
import { trackFormSubmission, trackWhatsAppClick, trackContactClick } from '../../utils/analytics';
import { ScrollReveal } from '../../components/common/ScrollAnimations';
import { GlassPanel, OverstoryPageHero } from '../../components/common/GlassUI';

export const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    country: 'India',
    service: 'Web Development',
    budget: '$10K–$25K',
    timeline: '1-2 Months',
    message: ''
  });

  const [status, setStatus] = useState('idle');

  const budgetOptions = ['<$5K', '$5K–$10K', '$10K–$25K', '$25K–$50K', '$50K+'];

  const serviceOptions = [
    'Web Development',
    'Mobile App Development',
    'AI Solutions & Integration',
    'Data Analytics & BI',
    'UI/UX Design',
    'Backend Development',
    'Automation Solutions',
    'SaaS Development',
    'Digital Marketing & SEO'
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');

    try {
      const response = await fetch('https://formsubmit.co/ajax/info@xenotrix.in', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          company: formData.company,
          phone: formData.phone,
          country: formData.country,
          service: formData.service,
          budget: formData.budget,
          timeline: formData.timeline,
          message: formData.message,
          _subject: `New Project Inquiry from ${formData.name} (${formData.company || 'Website Visitor'})`,
          _template: 'table',
          _captcha: 'false'
        })
      });

      const resData = await response.json();

      if (response.ok || resData.success === 'true' || resData.success === true) {
        setStatus('success');
        trackFormSubmission(formData.service, formData.budget);
        confetti({
          particleCount: 80,
          spread: 60,
          origin: { y: 0.6 },
          colors: ['#00BAFF', '#00D4FF', '#10150d']
        });
      } else {
        throw new Error('Fallback');
      }
    } catch {
      const emailSubject = `Project Inquiry: ${formData.service}`;
      const emailBody = `Name: ${formData.name}\nEmail: ${formData.email}\nCompany: ${formData.company}\nPhone: ${formData.phone}\nMessage: ${formData.message}`;
      window.location.href = `mailto:info@xenotrix.in?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
      setStatus('success');
    }
  };

  const canonicalUrl = 'https://xenotrix.in/contact';
  const breadcrumbs = [
    { name: 'Home', item: '/' },
    { name: 'Contact', item: '/contact' }
  ];

  const contactSchema = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    '@id': `${canonicalUrl}#contactpage`,
    name: 'Contact Xenotrix Technologies',
    description: 'Get in touch with Xenotrix Technologies for software development, AI automation, and product inquiries.',
    mainEntity: {
      '@type': 'LocalBusiness',
      '@id': 'https://xenotrix.in/#organization',
      name: 'Xenotrix Technologies',
      telephone: COMPANY_INFO.phone,
      email: COMPANY_INFO.email,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Mankara',
        addressLocality: 'Palakkad',
        addressRegion: 'Kerala',
        postalCode: '678613',
        addressCountry: 'IN'
      }
    }
  };

  return (
    <>
      <SEO
        title="Contact Xenotrix Technologies — Request a Quote & Project Scoping | Kerala & Global"
        description="Contact Xenotrix Technologies in Mankara, Palakkad, Kerala for website development, custom software, Flutter mobile apps, and AI automation. Fast technical response within 24 hours."
        canonical={canonicalUrl}
        breadcrumbs={breadcrumbs}
        schema={contactSchema}
      />
      <OverstoryPageHero
        kicker="Contact"
        number="01"
        title="Let's build something"
        serifWord="worthwhile"
        tail="together."
        description="Tell us what you're trying to build, improve, or automate. Our senior engineering leads typically respond within 24 hours with an initial technical scoping roadmap."
        breadcrumbs={breadcrumbs}
      />
      <div className="py-16 sm:py-20 bg-[#f4f6f0] text-[#10150d] min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Direct Contact Options */}
            <div className="lg:col-span-5">
              <ScrollReveal variant="left">
                <GlassPanel className="p-8 space-y-6">
                  <div>
                    <h3 className="font-display font-semibold text-xl text-[#10150d]">Direct Channels</h3>
                    <p className="text-sm text-[#4b5546] mt-1">Connect directly with our engineering office.</p>
                  </div>

                  <div className="space-y-3">
                    <a
                      href="mailto:info@xenotrix.in"
                      onClick={() => trackContactClick('email')}
                      className="flex items-center gap-4 p-4 rounded-xl bg-white/75 border border-[#10150d]/10 hover:border-[#00BAFF]/40 transition-all group"
                    >
                      <div className="w-10 h-10 rounded-xl bg-[#00BAFF]/10 border border-[#00BAFF]/25 text-[#00BAFF] flex items-center justify-center shrink-0">
                        <Mail className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-xs text-[#4b5546]">Official Email</div>
                        <div className="text-sm font-semibold text-[#10150d] group-hover:text-[#00BAFF] transition-colors">
                          info@xenotrix.in
                        </div>
                      </div>
                    </a>

                    <a
                      href="https://wa.me/919995544316"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackWhatsAppClick('Contact Page')}
                      className="flex items-center gap-4 p-4 rounded-xl bg-white/75 border border-[#10150d]/10 hover:border-[#00BAFF]/40 transition-all group"
                    >
                      <div className="w-10 h-10 rounded-xl bg-[#00D4FF]/22 border border-[#00D4FF]/45 text-[#00BAFF] flex items-center justify-center shrink-0">
                        <MessageSquare className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-xs text-[#4b5546]">WhatsApp Direct</div>
                        <div className="text-sm font-semibold text-[#10150d] group-hover:text-[#00BAFF] transition-colors">
                          +91 9995544316
                        </div>
                      </div>
                    </a>

                    <div className="flex items-center gap-4 p-4 rounded-xl bg-white/75 border border-[#10150d]/10">
                      <div className="w-10 h-10 rounded-xl bg-[#050C1F]/[0.07] border border-[#10150d]/12 text-[#10150d] flex items-center justify-center shrink-0">
                        <MapPin className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-xs text-[#4b5546]">Headquarters</div>
                        <div className="text-sm font-semibold text-[#10150d]">
                          Mankara, Palakkad, Kerala (678613)
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#10150d]/12 space-y-2.5 text-xs text-[#4b5546]">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-[#00BAFF]" />
                      <span>Non-Disclosure Agreement (NDA) on request</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-[#00BAFF]" />
                      <span>Guaranteed response within 24 business hours</span>
                    </div>
                  </div>
                </GlassPanel>
              </ScrollReveal>
            </div>

            {/* Form Right Column */}
            <div className="lg:col-span-7">
              <ScrollReveal variant="right">
                <GlassPanel className="p-8 sm:p-10">
                  {status === 'success' ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="py-12 text-center space-y-4"
                    >
                      <div className="w-12 h-12 rounded-2xl bg-[#00D4FF]/20 border border-[#00D4FF]/40 text-[#00BAFF] flex items-center justify-center mx-auto">
                        <CheckCircle2 className="w-6 h-6" />
                      </div>
                      <h3 className="font-display font-semibold text-2xl text-[#10150d]">Inquiry Received</h3>
                      <p className="text-sm text-[#4b5546] max-w-md mx-auto leading-relaxed">
                        Thank you for reaching out! Your project inquiry has been transmitted to{' '}
                        <strong className="text-[#10150d]">info@xenotrix.in</strong>. Our engineering leads will review your requirements and respond within 24 hours.
                      </p>
                      <div className="pt-2">
                        <button
                          onClick={() => setStatus('idle')}
                          className="px-5 py-2.5 rounded-xl glass-pill text-[#10150d] text-xs font-semibold hover:border-[#00BAFF]/50 transition-colors cursor-pointer"
                        >
                          Submit Another Inquiry
                        </button>
                      </div>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-xs font-semibold text-[#4b5546]">Your Name *</label>
                          <input
                            type="text"
                            required
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            placeholder="Jane Doe"
                            className="w-full px-3.5 py-2.5 rounded-xl glass-input text-sm"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-xs font-semibold text-[#4b5546]">Company / Entity</label>
                          <input
                            type="text"
                            value={formData.company}
                            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                            placeholder="Acme Corp"
                            className="w-full px-3.5 py-2.5 rounded-xl glass-input text-sm"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-xs font-semibold text-[#4b5546]">Work Email *</label>
                          <input
                            type="email"
                            required
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            placeholder="jane@company.com"
                            className="w-full px-3.5 py-2.5 rounded-xl glass-input text-sm"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-xs font-semibold text-[#4b5546]">Phone / WhatsApp</label>
                          <input
                            type="tel"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            placeholder="+91 99955 44316"
                            className="w-full px-3.5 py-2.5 rounded-xl glass-input text-sm"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-xs font-semibold text-[#4b5546]">Primary Engineering Need</label>
                          <select
                            value={formData.service}
                            onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                            className="w-full px-3.5 py-2.5 rounded-xl glass-input text-sm"
                          >
                            {serviceOptions.map((opt) => (
                              <option key={opt} value={opt} className="bg-[#f4f6f0] text-[#10150d]">
                                {opt}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-xs font-semibold text-[#4b5546]">Estimated Investment Range</label>
                          <select
                            value={formData.budget}
                            onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                            className="w-full px-3.5 py-2.5 rounded-xl glass-input text-sm"
                          >
                            {budgetOptions.map((opt) => (
                              <option key={opt} value={opt} className="bg-[#f4f6f0] text-[#10150d]">
                                {opt}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-[#4b5546]">Project Brief / Objectives *</label>
                        <textarea
                          required
                          rows={4}
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          placeholder="Briefly outline what you are building, the existing bottlenecks, or expected timelines..."
                          className="w-full px-3.5 py-2.5 rounded-xl glass-input text-sm resize-none"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={status === 'submitting'}
                        className="w-full py-3.5 rounded-xl bg-[#10150d] hover:bg-[#00BAFF] text-[#f4f6f0] font-semibold text-sm shadow-[0_8px_28px_rgba(0,186,255,0.28)] hover:shadow-[0_12px_36px_rgba(0,186,255,0.45)] hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                      >
                        {status === 'submitting' ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span>Transmitting Inquiry...</span>
                          </>
                        ) : (
                          <>
                            <Send className="w-4 h-4" />
                            <span>Submit Project Scoping Request</span>
                          </>
                        )}
                      </button>
                    </form>
                  )}
                </GlassPanel>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ContactPage;
