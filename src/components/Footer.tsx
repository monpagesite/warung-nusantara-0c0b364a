import React from 'react';
import { Instagram, Facebook, MessageCircle, LucideIcon } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap: Record<string, LucideIcon> = {
  Instagram,
  Facebook,
  MessageCircle,
};

export const Footer: React.FC = () => {
  const { footer, brand } = siteContent;

  return (
    <footer className="bg-secondary text-white py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* CTA Section */}
        <div className="bg-primary rounded-3xl p-8 md:p-12 text-center mb-16">
          <h3 className="font-heading text-3xl md:text-4xl font-bold mb-4">
            {footer.ctaText}
          </h3>
          <a
            href={footer.ctaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center bg-white text-primary px-8 py-4 rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 font-medium text-lg"
          >
            {footer.ctaButton}
          </a>
        </div>

        {/* Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand Column */}
          <div>
            <h4 className="font-heading text-2xl font-bold mb-3">
              {brand.name}
            </h4>
            <p className="text-white/80 leading-relaxed">
              {footer.tagline}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h5 className="font-heading text-lg font-semibold mb-4">
              Menu Cepat
            </h5>
            <ul className="space-y-2">
              {footer.quickLinks.map((link) => (
                <li key={link.url}>
                  <a
                    href={link.url}
                    className="text-white/80 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h5 className="font-heading text-lg font-semibold mb-4">
              Ikuti Kami
            </h5>
            <div className="flex gap-4">
              {footer.social.map((social) => {
                const IconComponent = iconMap[social.icon];
                return (
                  <a
                    key={social.platform}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors"
                    aria-label={social.platform}
                  >
                    <IconComponent className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/20 pt-8 text-center">
          <p className="text-white/60 text-sm">
            {footer.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
};
