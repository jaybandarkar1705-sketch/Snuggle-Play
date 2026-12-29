import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent, useReducedMotion } from 'framer-motion';
import { Menu, X, Phone, MessageCircle, CalendarHeart } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { NAV_LINKS, SITE_INFO } from '../data/siteContent';
import { EASE_PLAYFUL } from './MotionPrimitives';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollY } = useScroll();
  const prefersReducedMotion = useReducedMotion();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setIsScrolled(latest > 24);
  });

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      setTimeout(() => {
        target.scrollIntoView({
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
          block: 'start',
        });
      }, 60);
    }
  };

  return (
    <motion.header
      initial={prefersReducedMotion ? false : { y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: EASE_PLAYFUL }}
      className="sticky top-0 z-50 w-full px-3 sm:px-6 pt-3 pb-2 transition-all duration-300"
    >
      <div
        className={`mx-auto max-w-7xl rounded-[1.5rem] sm:rounded-full px-4 sm:px-6 py-2.5 sm:py-3 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#FFFAF4]/92 backdrop-blur-md shadow-soft border border-[#292D32]/8'
            : 'bg-[#FFFAF4]/75 backdrop-blur-sm border border-transparent'
        }`}
      >
        <div className="flex items-center justify-between gap-3">
          <BrandLogo />

          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1 xl:gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="rounded-full px-3.5 py-2 text-[15px] font-bold text-[#292D32]/85 transition-colors duration-200 hover:bg-[#FF795F]/12 hover:text-[#FF795F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF795F]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <motion.a
              href="#visit"
              onClick={(e) => handleLinkClick(e, '#visit')}
              whileHover={prefersReducedMotion ? undefined : { scale: 1.03, y: -1 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#FF795F] px-5 py-2.5 text-sm font-extrabold text-white shadow-sm transition-colors hover:bg-[#f0674c] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF795F] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFAF4]"
            >
              <CalendarHeart className="h-4 w-4" aria-hidden="true" />
              <span>Plan Your Visit</span>
            </motion.a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white border border-[#292D32]/10 text-[#292D32] shadow-sm transition-colors hover:bg-[#FFD166]/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF795F] lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 top-[76px] z-40 bg-[#292D32]/30 backdrop-blur-xs lg:hidden"
          >
            <motion.nav
              id="mobile-navigation-drawer"
              aria-label="Mobile Navigation"
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.25, ease: EASE_PLAYFUL }}
              onClick={(e) => e.stopPropagation()}
              className="mx-3 sm:mx-6 mt-2 rounded-[2rem] bg-[#FFFAF4] p-5 shadow-playful border border-[#292D32]/10 max-h-[calc(100vh-96px)] overflow-y-auto"
            >
              <div className="flex flex-col gap-1.5">
                {NAV_LINKS.map((link, idx) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    initial={prefersReducedMotion ? false : { opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04, duration: 0.25 }}
                    className="flex items-center justify-between rounded-2xl px-4 py-3 text-base font-bold text-[#292D32] transition-colors hover:bg-[#FFD166]/25 hover:text-[#292D32]"
                  >
                    <span>{link.label}</span>
                    <span className="h-2 w-2 rounded-full bg-[#FF795F]/60" aria-hidden="true" />
                  </motion.a>
                ))}
              </div>

              <div className="mt-4 pt-4 border-t border-[#292D32]/10 flex flex-col gap-3">
                <a
                  href="#visit"
                  onClick={(e) => handleLinkClick(e, '#visit')}
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#FF795F] px-5 py-3.5 text-base font-extrabold text-white shadow-sm transition-colors hover:bg-[#f0674c]"
                >
                  <CalendarHeart className="h-5 w-5" aria-hidden="true" />
                  <span>Plan Your Visit</span>
                </a>

                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={SITE_INFO.phoneHref}
                    className="flex items-center justify-center gap-2 rounded-2xl bg-white border border-[#292D32]/12 px-3 py-3 text-sm font-bold text-[#292D32] hover:bg-[#75CDB8]/15"
                  >
                    <Phone className="h-4 w-4 text-[#FF795F]" aria-hidden="true" />
                    <span>Call Us</span>
                  </a>
                  <a
                    href={SITE_INFO.whatsappVisitUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-2xl bg-[#75CDB8]/22 px-3 py-3 text-sm font-bold text-[#1D5E4F] hover:bg-[#75CDB8]/35"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
