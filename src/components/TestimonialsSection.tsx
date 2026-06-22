import React, { useEffect, useRef } from 'react';
import { Star } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const TestimonialsSection: React.FC = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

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

    if (scrollContainerRef.current) {
      const cards = scrollContainerRef.current.querySelectorAll('[data-reveal]');
      cards.forEach((card, index) => {
        setTimeout(() => {
          observer.observe(card);
        }, index * 80);
      });
    }

    return () => observer.disconnect();
  }, []);

  const { testimonials } = siteContent;

  return (
    <section id="testimoni" className="py-20 md:py-28 bg-surface">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <p className="text-sm uppercase tracking-wider text-primary font-medium mb-3">
            {testimonials.eyebrow}
          </p>
          <h2 className="font-heading font-bold text-4xl md:text-5xl text-secondary mb-4">
            {testimonials.headline}
          </h2>
        </div>

        {/* Testimonials Scroll Container */}
        <div
          ref={scrollContainerRef}
          className="flex gap-6 overflow-x-auto pb-8 snap-x snap-mandatory scrollbar-hide"
          style={{
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
          }}
        >
          {testimonials.reviews.map((review) => (
            <div
              key={review.id}
              data-reveal
              className="flex-shrink-0 w-[90%] sm:w-[400px] bg-background rounded-2xl p-8 border border-border shadow-sm hover:shadow-xl transition-all duration-300 snap-start opacity-0"
            >
              {/* Rating Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: review.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-accent text-accent"
                  />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-base text-text leading-relaxed mb-6">
                "{review.text}"
              </p>

              {/* Reviewer Info */}
              <div className="flex items-center gap-4">
                <img
                  src={review.avatar}
                  alt={review.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold text-secondary">
                    {review.name}
                  </p>
                  <p className="text-sm text-muted">
                    {review.location}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Scroll Hint */}
        <div className="text-center mt-6">
          <p className="text-sm text-muted">
            ← Geser untuk melihat testimoni lainnya →
          </p>
        </div>
      </div>
    </section>
  );
};
