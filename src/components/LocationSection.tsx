import React from 'react';
import { MapPin, Clock, Phone, Mail } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const LocationSection: React.FC = () => {
  const { location } = siteContent;

  return (
    <section id="kontak" className="py-20 md:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <p className="text-sm uppercase tracking-wider text-primary font-medium mb-3">
            {location.eyebrow}
          </p>
          <h2 className="font-heading font-bold text-4xl md:text-5xl text-secondary mb-4">
            {location.headline}
          </h2>
          <p className="text-lg text-muted leading-relaxed">
            {location.subtext}
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            {/* Address */}
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                <MapPin className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-heading text-xl font-semibold text-secondary mb-2">
                  Alamat
                </h3>
                <p className="text-base text-muted leading-relaxed">
                  {location.address.street}<br />
                  {location.address.area}<br />
                  {location.address.city}
                </p>
              </div>
            </div>

            {/* Hours */}
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                <Clock className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-heading text-xl font-semibold text-secondary mb-2">
                  Jam Buka
                </h3>
                <div className="space-y-1">
                  <p className="text-base text-muted">
                    <span className="font-medium text-secondary">{location.hours.weekdays.label}:</span>{' '}
                    {location.hours.weekdays.hours}
                  </p>
                  <p className="text-base text-muted">
                    <span className="font-medium text-secondary">{location.hours.weekend.label}:</span>{' '}
                    {location.hours.weekend.hours}
                  </p>
                </div>
              </div>
            </div>

            {/* Phone */}
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                <Phone className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-heading text-xl font-semibold text-secondary mb-2">
                  Telepon
                </h3>
                <a
                  href={`tel:${location.address.phone}`}
                  className="text-base text-muted hover:text-primary transition-colors"
                >
                  {location.address.phone}
                </a>
              </div>
            </div>

            {/* Email */}
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                <Mail className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-heading text-xl font-semibold text-secondary mb-2">
                  Email
                </h3>
                <a
                  href={`mailto:${location.address.email}`}
                  className="text-base text-muted hover:text-primary transition-colors"
                >
                  {location.address.email}
                </a>
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="rounded-2xl overflow-hidden shadow-xl border border-border">
            <iframe
              src={location.mapEmbed}
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Lokasi Warung Nusantara"
              className="w-full h-full min-h-[450px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
