import React, { useEffect, useRef } from 'react';
import { ChefHat, Leaf, Heart, Clock, LucideIcon } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap: Record<string, LucideIcon> = {
  ChefHat,
  Leaf,
  Heart,
  Clock,
};

export const WhyUsSection: React.FC = () => {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add('animate-fade-up');
          }, index * 80);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, {
      threshold: 0.1,
    });

    if (gridRef.current) {
      const cards = gridRef.current.querySelectorAll('[data-reveal]');
      cards.forEach((card) => observer.observe(card));
    }

    return () => observer.disconnect();
  }, []);

  const { whyUs } = siteContent;

  return (
    <section id="tentang" className="py-20 md:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <p className="text-sm uppercase tracking-wider text-primary font-medium mb-3">
            {whyUs.eyebrow}
          </p>
          <h2 className="font-heading font-bold text-4xl md:text-5xl text-secondary mb-4">
            {whyUs.headline}
          </h2>
          <p className="text-lg text-muted leading-relaxed">
            {whyUs.subtext}
          </p>
        </div>

        {/* Reasons Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {whyUs.reasons.map((reason) => {
            const IconComponent = iconMap[reason.icon];
            
            return (
              <div
                key={reason.title}
                data-reveal
                className="bg-surface rounded-2xl p-8 border border-border hover:shadow-xl hover:-translate-y-1 transition-all duration-300 opacity-0"
              >
                {/* Icon */}
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                  <IconComponent className="w-7 h-7 text-primary" strokeWidth={2} />
                </div>

                {/* Content */}
                <h3 className="font-heading text-xl font-semibold text-secondary mb-3 leading-snug">
                  {reason.title}
                </h3>
                <p className="text-base text-muted leading-relaxed">
                  {reason.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
