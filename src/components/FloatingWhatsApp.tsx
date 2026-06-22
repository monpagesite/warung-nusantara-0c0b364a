import React from 'react';
import { MessageCircle } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const FloatingWhatsApp: React.FC = () => {
  const { whatsapp } = siteContent;
  const whatsappUrl = `https://wa.me/${whatsapp.number}?text=${encodeURIComponent(whatsapp.message)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-16 h-16 bg-[#25D366] text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-all duration-300 animate-pulse-slow"
      aria-label={whatsapp.buttonText}
      style={{
        animation: 'pulse-subtle 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }}
    >
      <MessageCircle className="w-8 h-8" strokeWidth={2} />
    </a>
  );
};
