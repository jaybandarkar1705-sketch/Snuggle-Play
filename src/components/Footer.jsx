import React from 'react';
import { useReducedMotion } from 'framer-motion';
import { Phone, MapPin, Clock, Instagram, MessageCircle } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { NAV_LINKS, SITE_INFO } from '../data/siteContent';

export default function Footer() {
  const prefersReducedMotion = useReducedMotion();

  const handleNavClick = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <footer className="relative mt-8 rounded-t-[2.5rem] sm:rounded-t-[3.25rem] bg-[#292D32] text-[#FFFAF4]">
      {/* Playful subtle color bar along top curve */}
      <div className="mx-auto flex max-w-xs justify-center gap-2 pt-4" aria-hidden="true">
        <span className="h-1.5 w-10 rounded-full bg-[#FF795F]" />
        <span className="h-1.5 w-10 rounded-full bg-[#FFD166]" />
        <span className="h-1.5 w-10 rounded-full bg-[#75CDB8]" />
        <span className="h-1.5 w-10 rounded-full bg-[#A58BEA]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12 pb-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <BrandLogo darkText={false} />
            <p className="mt-4 font-['Poppins'] text-lg font-bold text-[#FFD166]">
              {SITE_INFO.tagline}
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#FFFAF4]/75">
              An indoor kids&apos; play zone in Gota, Ahmedabad built for joyful movement,
              creativity, and birthday celebrations for ages {SITE_INFO.ageGroup}.{' '}
              {SITE_INFO.parentPolicy}.
            </p>

            <div className="mt-5 flex items-center gap-3">
              <a
                href={SITE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram link placeholder for Snuggle & Play"
                className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-bold text-[#FFFAF4] transition-colors hover:bg-[#A58BEA] hover:text-white"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
                <span>Instagram</span>
              </a>
              <a
                href={SITE_INFO.whatsappVisitUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-bold text-[#FFFAF4] transition-colors hover:bg-[#75CDB8] hover:text-[#153D34]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3">
            <h3 className="font-['Poppins'] text-sm font-extrabold uppercase tracking-[0.14em] text-[#75CDB8]">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="text-sm font-semibold text-[#FFFAF4]/80 transition-colors hover:text-[#FFD166]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Location Column */}
          <div className="lg:col-span-5">
            <h3 className="font-['Poppins'] text-sm font-extrabold uppercase tracking-[0.14em] text-[#FF795F]">
              Visit &amp; Contact
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm text-[#FFFAF4]/82">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FF795F]" aria-hidden="true" />
                <a
                  href={SITE_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="leading-relaxed font-medium hover:text-[#FFD166] transition-colors"
                >
                  {SITE_INFO.address}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#FFD166]" aria-hidden="true" />
                <span className="font-medium">{SITE_INFO.hours}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[#75CDB8]" aria-hidden="true" />
                <a
                  href={SITE_INFO.phoneHref}
                  className="font-extrabold text-white hover:text-[#FFD166] transition-colors"
                >
                  {SITE_INFO.phoneDisplay}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#FFFAF4]/60 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Snuggle &amp; Play, Gota, Ahmedabad. All rights reserved.</p>
          <p>Ages {SITE_INFO.ageGroup} &bull; {SITE_INFO.parentPolicy}</p>
        </div>
      </div>
    </footer>
  );
}
