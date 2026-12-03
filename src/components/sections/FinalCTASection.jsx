import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MessageSquare, MapPin, Send, CheckCircle2, Loader2, ShieldCheck } from 'lucide-react';
import confetti from 'canvas-confetti';
import { COMPANY_INFO } from '../../data/companyData';
import { trackFormSubmission, trackWhatsAppClick, trackContactClick } from '../../utils/analytics';
import { ScrollReveal } from '../common/ScrollAnimations';
import { GlassPanel, SectionHeading } from '../common/GlassUI';

export const FinalCTASection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'Web Development',
    message: ''
  });
  const [status, setStatus] = useState('idle');

  const serviceOptions = [
    'Web Development',
    'Mobile App Development',
    'AI Solutions & Integration',
    'Data Analytics & BI',
    'UI/UX Design',
    'Backend & SaaS Development',
    'Automation Solutions',
    'Digital Marketing & SEO'
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');
    try {
      const response = await fetch('https://formsubmit.co/ajax/info@xenotrix.in', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          ...formData,
          _subject: `New Project Inquiry from ${formData.name}`,
          _template: 'table',
          _captcha: 'false'
        })
      });
      const resData = await response.json();
      if (response.ok || resData.success === 'true' || resData.success === true) {
        setStatus('success');
        trackFormSubmission(formData.service, 'Home CTA');
        confetti({
          particleCount: 70,
          spread: 60,
          origin: { y: 0.7 },
          colors: ['#00BAFF', '#00D4FF', '#FFFFFF']
        });
      } else {
        throw new Error('Fallback');
      }
    } catch {
      const subject = `Project Inquiry: ${formData.service}`;
      const body = `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nMessage: ${formData.message}`;
      window.location.href = `mailto:info@xenotrix.in?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus('success');
    }
  };

  return (
    <section id="contact" className="py-24 sm:py-28 bg-[#F4F8FC] relative overflow-hidden">
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[420px] rounded-full bg-[#00BAFF]/10 blur-[150px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <GlassPanel className="p-7 sm:p-12 lg:p-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Info Column */}
            <ScrollReveal variant="left" className="lg:col-span-5 space-y-7">
              <SectionHeading
                eyebrow="Start a Project"
                title="Let's engineer what comes next."
                description="Share your product vision, operational bottleneck, or automation goal. Our engineering leads respond within 24 hours."
              />

              <div className="space-y-3">
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  onClick={() => trackContactClick('email')}
                  className="flex items-center gap-3.5 p-4 rounded-xl bg-white/75 border border-[#050C1F]/[0.08] hover:border-[#00BAFF]/45 transition-all group"
                >
                  <div className="p-2.5 rounded-lg bg-[#00BAFF]/15 text-[#0082B8] border border-[#00BAFF]/30">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[11px] text-[#4B5F7D]">Official Email</div>
                    <div className="text-sm font-semibold text-[#050C1F] group-hover:text-[#0082B8] transition-colors">
                      {COMPANY_INFO.email}
                    </div>
                  </div>
                </a>

                <a
                  href="https://wa.me/919995544316"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppClick('Home Contact Section')}
                  className="flex items-center gap-3.5 p-4 rounded-xl bg-white/75 border border-[#050C1F]/[0.08] hover:border-[#00D4FF]/45 transition-all group"
                >
                  <div className="p-2.5 rounded-lg bg-[#00D4FF]/15 text-[#008C85] border border-[#00D4FF]/30">
                    <MessageSquare className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[11px] text-[#4B5F7D]">WhatsApp Direct</div>
                    <div className="text-sm font-semibold text-[#050C1F] group-hover:text-[#008C85] transition-colors">
                      {COMPANY_INFO.phone}
                    </div>
                  </div>
                </a>

                <div className="flex items-center gap-3.5 p-4 rounded-xl bg-white/75 border border-[#050C1F]/[0.08]">
                  <div className="p-2.5 rounded-lg bg-[#050C1F]/[0.07] text-[#050C1F] border border-[#050C1F]/12">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[11px] text-[#4B5F7D]">Headquarters</div>
                    <div className="text-sm font-semibold text-[#050C1F]">
                      Mankara, Palakkad, Kerala (678613)
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs text-[#4B5F7D]">
                <ShieldCheck className="w-4 h-4 text-[#008C85]" />
                <span>Strict NDA confidentiality & transparent project scoping</span>
              </div>
            </ScrollReveal>

            {/* Right Glass Contact Form */}
            <ScrollReveal variant="right" className="lg:col-span-7">
              <div className="p-6 sm:p-8 rounded-2xl bg-white/75 border border-[#050C1F]/10">
                {status === 'success' ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-12 text-center space-y-4"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-[#00D4FF]/20 border border-[#00D4FF]/40 text-[#008C85] flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <h3 className="font-display text-2xl font-medium text-[#050C1F]">Inquiry Received</h3>
                    <p className="text-sm text-[#4B5F7D] max-w-md mx-auto leading-relaxed">
                      Thank you for reaching out! Your project brief has been sent to{' '}
                      <strong className="text-[#050C1F]">{COMPANY_INFO.email}</strong>. Our engineering leads will respond within 24 hours.
                    </p>
                    <button
                      onClick={() => setStatus('idle')}
                      className="px-5 py-2.5 rounded-xl glass-pill text-xs font-semibold text-[#050C1F] hover:border-[#00BAFF]/50 cursor-pointer"
                    >
                      Send Another Inquiry
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-medium text-[#4B5F7D]">Your Name *</label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="Enter your name"
                          className="w-full px-3.5 py-2.5 rounded-xl glass-input text-sm"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-medium text-[#4B5F7D]">Work Email *</label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="you@company.com"
                          className="w-full px-3.5 py-2.5 rounded-xl glass-input text-sm"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-medium text-[#4B5F7D]">Phone / WhatsApp</label>
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="+91 99955 44316"
                          className="w-full px-3.5 py-2.5 rounded-xl glass-input text-sm"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-medium text-[#4B5F7D]">Service Selection</label>
                        <select
                          value={formData.service}
                          onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl glass-input text-sm"
                        >
                          {serviceOptions.map((opt) => (
                            <option key={opt} value={opt} className="bg-[#F4F8FC] text-[#050C1F]">
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-[#4B5F7D]">Project Message *</label>
                      <textarea
                        required
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Tell us what you want to build, modernize, or automate..."
                        className="w-full px-3.5 py-2.5 rounded-xl glass-input text-sm resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#00BAFF] to-[#00D4FF] text-[#050C1F] font-semibold text-sm shadow-[0_8px_28px_rgba(0,186,255,0.28)] hover:shadow-[0_12px_36px_rgba(0,186,255,0.45)] hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                    >
                      {status === 'submitting' ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Sending Inquiry...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Send Project Inquiry</span>
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </ScrollReveal>
          </div>
        </GlassPanel>
      </div>
    </section>
  );
};

export default FinalCTASection;
