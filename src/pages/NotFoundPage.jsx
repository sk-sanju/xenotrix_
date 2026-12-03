import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Home, Layers, Cpu, Compass, Mail, ArrowRight } from 'lucide-react';
import { SEO } from '../components/common/SEO';
import { GlassCard, GlassButton } from '../components/common/GlassUI';

export const NotFoundPage = () => {
  const navigate = useNavigate();

  const quickLinks = [
    { name: 'Products & Platforms', path: '/products', icon: Cpu, desc: 'Proprietary software suites & applications' },
    { name: 'Engineering Services', path: '/services', icon: Layers, desc: 'Custom software & AI automation' },
    { name: 'Industries Served', path: '/industries', icon: Compass, desc: 'Tailored sector-specific architectures' },
    { name: 'Contact Engineering', path: '/contact', icon: Mail, desc: 'Connect directly with our architects' }
  ];

  return (
    <>
      <SEO
        title="404 — Page Not Found | Xenotrix Technologies"
        description="The requested page could not be located in the Xenotrix directory."
        noindex={true}
      />

      <div className="pt-32 pb-24 bg-[#f4f6f0] text-[#10150d] min-h-[85vh] flex flex-col justify-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 text-center">
          <div className="space-y-4 max-w-xl mx-auto">
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-[#00BAFF]">
              Error 404
            </div>
            <h1 className="font-display font-semibold text-5xl sm:text-7xl text-[#10150d] tracking-tight leading-[1.04]">
              Page not found.
            </h1>
            <p className="text-base sm:text-lg text-[#4b5546] leading-relaxed">
              The page or resource you requested does not exist, has been re-indexed, or has moved to a new route.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <GlassButton to="/" variant="primary">
                <Home className="w-4 h-4" />
                <span>Return to Home</span>
              </GlassButton>

              <GlassButton onClick={() => navigate(-1)} variant="secondary">
                <ArrowLeft className="w-4 h-4" />
                <span>Go Back</span>
              </GlassButton>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
            {quickLinks.map((item) => {
              const Icon = item.icon;
              return (
                <Link key={item.path} to={item.path} className="block group">
                  <GlassCard interactive className="p-6 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-[#00BAFF]/10 border border-[#00BAFF]/25 text-[#00BAFF] flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="font-display font-semibold text-[#10150d] group-hover:text-[#00BAFF] transition-colors">
                          {item.name}
                        </div>
                        <div className="text-xs text-[#4b5546]">{item.desc}</div>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#4b5546] group-hover:text-[#00BAFF] group-hover:translate-x-1 transition-all shrink-0" />
                  </GlassCard>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
};

export default NotFoundPage;
