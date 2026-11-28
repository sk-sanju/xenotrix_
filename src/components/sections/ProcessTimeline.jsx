import React from 'react';
import { Search, Compass, Palette, Code2, Rocket, TrendingUp } from 'lucide-react';
import { DEVELOPMENT_PROCESS } from '../../data/companyData';
import { ScrollReveal, ScrollStagger, ScrollStaggerItem } from '../common/ScrollAnimations';

export const ProcessTimeline = () => {
  const stepIcons = [
    Search,
    Compass,
    Palette,
    Code2,
    Rocket,
    TrendingUp
  ];

  return (
    <section className="py-24 bg-[#f7f9fa] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Scroll Reveal */}
        <ScrollReveal variant="up" className="max-w-3xl mb-16 space-y-4">
          <h2 className="font-normal text-3xl sm:text-5xl text-[#1f3038] tracking-tight">
            From idea to impact.
          </h2>
          <p className="text-base sm:text-lg text-[#5d6b72] leading-relaxed">
            A battle-tested 6-phase engineering lifecycle taking your initiative from initial concept to high-scale production reliability.
          </p>
        </ScrollReveal>

        {/* 6-Step Process Cards with Staggered Scroll Animation */}
        <ScrollStagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8" staggerDelay={0.08}>
          {DEVELOPMENT_PROCESS.map((item, idx) => {
            const Icon = stepIcons[idx] || Search;
            return (
              <ScrollStaggerItem key={idx} variant="up">
                <div
                  className="h-full p-8 rounded-xl bg-[#ecf0f2] hover:bg-[#e6ebed] transition-all duration-300 hover:-translate-y-1 hover:shadow-sm flex flex-col justify-between space-y-6"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#0d7480] bg-white px-2.5 py-1 rounded">
                        PHASE 0{idx + 1}
                      </span>
                      <div className="w-8 h-8 rounded bg-[#1f3038] text-white flex items-center justify-center">
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <div className="text-xs font-semibold text-[#5d6b72]">
                        {item.subtitle}
                      </div>

                      <h3 className="text-xl font-normal text-[#1f3038] tracking-tight">
                        {item.title}
                      </h3>
                    </div>

                    <p className="text-sm text-[#1f3038] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </ScrollStaggerItem>
            );
          })}
        </ScrollStagger>

      </div>
    </section>
  );
};

export default ProcessTimeline;
