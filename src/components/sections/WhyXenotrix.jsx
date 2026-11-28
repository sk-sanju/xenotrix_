import React from 'react';
import { WHY_XENOTRIX } from '../../data/companyData';
import { ScrollReveal, ScrollStagger, ScrollStaggerItem, LazyImage } from '../common/ScrollAnimations';

export const WhyXenotrix = () => {
  return (
    <section className="py-24 bg-[#f7f9fa] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Scroll Reveal */}
        <ScrollReveal variant="up" className="max-w-3xl mb-16 space-y-4">
          <h2 className="font-normal text-3xl sm:text-5xl text-[#1f3038] tracking-tight">
            Why Xenotrix
          </h2>
          <p className="text-base sm:text-lg text-[#5d6b72] leading-relaxed">
            We don't build disposable code. We architect scalable platforms and resilient business technology built for sustained operational impact.
          </p>
        </ScrollReveal>

        {/* Differentiators Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Feature Image with Lazy Loading & Scroll Entrance */}
          <ScrollReveal variant="left" duration={0.6} className="lg:col-span-5 rounded-xl overflow-hidden bg-[#ecf0f2] flex flex-col justify-between">
            <LazyImage
              src="/assets/choose1.jpg"
              alt="Why Choose Xenotrix — Customer satisfaction, engineering quality, operational efficiency, dedicated service, and system reliability"
              zoomOnHover={true}
              containerClassName="w-full h-80 lg:h-full min-h-[320px] rounded-xl"
              className="w-full h-full object-cover object-center"
            />
          </ScrollReveal>

          {/* Differentiators Grid with Staggered Scroll Animation */}
          <ScrollStagger className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6" staggerDelay={0.08}>
            {WHY_XENOTRIX.map((item, idx) => (
              <ScrollStaggerItem key={idx} variant="up">
                <div
                  className="h-full p-8 rounded-xl bg-[#ecf0f2] hover:bg-[#e6ebed] transition-all duration-300 hover:-translate-y-1 hover:shadow-sm flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <h3 className="text-xl font-normal text-[#1f3038] tracking-tight">
                      {item.title}
                    </h3>
                    <p className="text-base text-[#1f3038] leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-2 text-sm font-semibold text-[#0d7480]">
                    {item.highlight}
                  </div>
                </div>
              </ScrollStaggerItem>
            ))}
          </ScrollStagger>

        </div>

      </div>
    </section>
  );
};

export default WhyXenotrix;
