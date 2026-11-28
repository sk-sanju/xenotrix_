import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { COMPANY_INFO } from '../../data/companyData';
import { ScrollReveal, ScrollStagger, ScrollStaggerItem } from '../common/ScrollAnimations';

export const CorporateAboutSection = () => {
  return (
    <section className="py-24 bg-[#f7f9fa] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Corporate Narrative with Scroll Reveal */}
          <ScrollReveal variant="left" className="lg:col-span-7 space-y-6">
            <h2 className="font-normal text-3xl sm:text-5xl text-[#1f3038] tracking-tight">
              Engineering for modern enterprises.
            </h2>

            {/* Corporate Narrative */}
            <p className="text-base sm:text-lg text-[#1f3038] leading-relaxed">
              {COMPANY_INFO.description}
            </p>

            <p className="text-base text-[#1f3038] leading-relaxed">
              Founded by engineers and product builders in Mankara, Palakkad, Kerala with distributed global remote operations, our team merges full-stack microservices, autonomous AI models, mobile engineering, and commercial product operations to solve real business bottlenecks at scale.
            </p>

            {/* Verification Items with Stagger */}
            <ScrollStagger className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4" staggerDelay={0.08}>
              <ScrollStaggerItem variant="up">
                <div className="h-full p-4 rounded-lg bg-[#ecf0f2] hover:bg-[#e6ebed] transition-colors space-y-1">
                  <div className="text-xs text-[#5d6b72] font-medium">Headquarters</div>
                  <div className="text-sm font-semibold text-[#1f3038]">Mankara, Palakkad</div>
                  <div className="text-xs text-[#5d6b72]">Kerala, India (678613)</div>
                </div>
              </ScrollStaggerItem>

              <ScrollStaggerItem variant="up">
                <div className="h-full p-4 rounded-lg bg-[#ecf0f2] hover:bg-[#e6ebed] transition-colors space-y-1">
                  <div className="text-xs text-[#5d6b72] font-medium">Operations</div>
                  <div className="text-sm font-semibold text-[#1f3038]">Global Remote</div>
                  <div className="text-xs text-[#5d6b72]">Distributed Team</div>
                </div>
              </ScrollStaggerItem>

              <ScrollStaggerItem variant="up">
                <div className="h-full p-4 rounded-lg bg-[#ecf0f2] hover:bg-[#e6ebed] transition-colors space-y-1">
                  <div className="text-xs text-[#5d6b72] font-medium">Core Focus</div>
                  <div className="text-sm font-semibold text-[#1f3038]">Products & AI</div>
                  <div className="text-xs text-[#5d6b72]">Enterprise Systems</div>
                </div>
              </ScrollStaggerItem>
            </ScrollStagger>

            <div className="pt-2">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded bg-[#1f3038] hover:bg-[#0d7480] text-white text-sm font-medium transition-colors"
              >
                <span>Read Full Company Profile</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </ScrollReveal>

          {/* Right Column: Leadership / Founders with Staggered Scroll */}
          <ScrollReveal variant="right" className="lg:col-span-5 space-y-4">
            <div className="text-sm font-medium text-[#1f3038] mb-3">
              Founding leadership
            </div>

            <ScrollStagger className="space-y-4" staggerDelay={0.1}>
              {COMPANY_INFO.founders.map((founder, idx) => (
                <ScrollStaggerItem key={idx} variant="up">
                  <div
                    className="p-5 rounded-lg bg-[#ecf0f2] hover:bg-[#e6ebed] transition-all duration-200 hover:-translate-y-0.5 space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-base text-[#1f3038]">
                        {founder.name}
                      </span>
                      <span className="text-xs bg-white text-[#0d7480] font-semibold px-2 py-0.5 rounded">
                        Co-Founder
                      </span>
                    </div>
                    <div className="text-xs font-semibold text-[#1f3038]">
                      {founder.role}
                    </div>
                    <p className="text-xs text-[#5d6b72] leading-relaxed">
                      {founder.bio}
                    </p>
                  </div>
                </ScrollStaggerItem>
              ))}
            </ScrollStagger>
          </ScrollReveal>

        </div>

      </div>
    </section>
  );
};

export default CorporateAboutSection;
