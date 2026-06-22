import React, { useEffect, useRef } from 'react';
import { siteContent } from '../lib/siteContent';

export const MenuSection: React.FC = () => {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add('animate-fade-up');
          }, index * 80); // 0.08s stagger between cards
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

  const { menu } = siteContent;

  const handleDishClick = (dishName: string) => {
    const message = `Halo Warung Nusantara, saya ingin pesan ${dishName}`;
    const whatsappUrl = `https://wa.me/6281234567890?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="menu" className="py-20 md:py-28 bg-surface">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <p className="text-sm uppercase tracking-wider text-primary font-medium mb-3">
            {menu.eyebrow}
          </p>
          <h2 className="font-heading font-bold text-4xl md:text-5xl text-secondary mb-4">
            {menu.headline}
          </h2>
          <p className="text-lg text-muted leading-relaxed">
            {menu.subtext}
          </p>
        </div>

        {/* Menu Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {menu.dishes.map((dish) => (
            <div
              key={dish.id}
              data-reveal
              onClick={() => handleDishClick(dish.name)}
              className="bg-background rounded-2xl overflow-hidden border border-border shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-primary transition-all duration-300 cursor-pointer opacity-0"
            >
              {/* Image */}
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={dish.image}
                  alt={dish.alt}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-400"
                />
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="font-heading text-2xl font-semibold text-secondary mb-2">
                  {dish.name}
                </h3>
                <p className="text-base text-muted leading-relaxed mb-3">
                  {dish.description}
                </p>
                <div className="flex items-center justify-between">
                  <p className="text-xl font-bold text-primary">
                    {dish.price}
                  </p>
                  <button className="text-sm font-medium text-accent hover:text-primary transition-colors flex items-center gap-1">
                    Pesan Sekarang →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
