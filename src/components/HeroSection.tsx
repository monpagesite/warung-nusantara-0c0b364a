import React, { useEffect, useRef } from 'react';
import { siteContent } from '../lib/siteContent';

export const HeroSection: React.FC = () => {
  const contentRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fade-up');
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, {
      threshold: 0.1,
    });

    if (contentRef.current) {
      const children = contentRef.current.querySelectorAll('[data-reveal]');
      children.forEach((child) => observer.observe(child));
    }

    if (imageRef.current) {
      observer.observe(imageRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const { hero } = siteContent;

  return (
    <section
      id="beranda"
      className="relative min-h-screen flex items-center bg-background pt-20 md:pt-0"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16 items-center">
          {/* Left Column - Text Content */}
          <div ref={contentRef} className="lg:col-span-2 space-y-8">
            {/* Headline */}
            <h1
              data-reveal
              className="font-heading font-bold text-5xl md:text-7xl leading-tight text-secondary opacity-0"
              style={{ 
                letterSpacing: '-0.02em',
                lineHeight: '1.05',
                transitionDelay: '0s'
              }}
            >
              {hero.headline.line1}
              <br />
              <span className="text-primary">{hero.headline.highlight}</span>
            </h1>

            {/* Subtext */}
            <p
              data-reveal
              className="text-lg md:text-xl text-muted leading-relaxed max-w-[520px] opacity-0"
              style={{ 
                lineHeight: '1.7',
                transitionDelay: '0.1s'
              }}
            >
              {hero.subtext}
            </p>

            {/* CTA Buttons */}
            <div
              data-reveal
              className="flex flex-col sm:flex-row gap-4 opacity-0"
              style={{ transitionDelay: '0.2s' }}
            >
              <a
                href={hero.cta.primary.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center bg-accent text-white px-8 py-4 rounded-full shadow-md hover:shadow-xl hover:scale-105 transition-all duration-300 font-medium text-lg"
              >
                {hero.cta.primary.text}
              </a>
              <a
                href={hero.cta.secondary.url}
                className="inline-flex items-center justify-center border-2 border-primary text-primary px-8 py-4 rounded-full hover:bg-primary hover:text-white transition-all duration-300 font-medium text-lg"
              >
                {hero.cta.secondary.text}
              </a>
            </div>
          </div>

          {/* Right Column - Hero Image */}
          <div
            ref={imageRef}
            data-reveal
            className="lg:col-span-3 relative opacity-0"
            style={{ transitionDelay: '0.3s' }}
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              {/* Badge Overlay */}
              <div className="absolute top-6 right-6 bg-primary text-white px-4 py-2 rounded-full text-sm font-medium shadow-lg z-10">
                {hero.image.badge}
              </div>

              {/* Image */}
              <div className="aspect-[4/3] w-full">
                <img
                  src={hero.image.url}
                  alt={hero.image.alt}
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
