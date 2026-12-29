import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Sparkles, Clock, Users, MapPin, CalendarHeart } from 'lucide-react';
import { HERO_CONTENT, SITE_INFO } from '../data/siteContent';
import { MEDIA } from '../data/media';
import { EASE_PLAYFUL, FloatingShape } from './MotionPrimitives';

export default function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: EASE_PLAYFUL },
    },
  };

  const scrollToSection = (e, href) => {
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
    <section
      id="home"
      className="relative overflow-hidden pt-4 pb-16 sm:pt-8 sm:pb-20 lg:pt-10 lg:pb-24"
    >
      {/* Decorative organic background shapes */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <FloatingShape
          duration={11}
          yOffset={14}
          rotate={6}
          className="absolute -top-16 -left-16 h-64 w-64 sm:h-80 sm:w-80 rounded-full bg-[#FFD166]/25 blur-3xl"
        />
        <FloatingShape
          duration={13}
          yOffset={18}
          rotate={-5}
          delay={1}
          className="absolute top-12 -right-20 h-72 w-72 sm:h-96 sm:w-96 rounded-full bg-[#75CDB8]/22 blur-3xl"
        />
        <FloatingShape
          duration={9}
          yOffset={12}
          rotate={4}
          delay={2}
          className="absolute bottom-0 left-1/3 h-60 w-60 rounded-full bg-[#A58BEA]/16 blur-3xl"
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <motion.div
            variants={prefersReducedMotion ? undefined : containerVariants}
            initial={prefersReducedMotion ? false : 'hidden'}
            animate="visible"
            className="lg:col-span-6 text-left"
          >
            <motion.div variants={prefersReducedMotion ? undefined : itemVariants}>
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs sm:text-sm font-extrabold tracking-wide text-[#292D32] shadow-sm border border-[#FFD166]/60">
                <span className="flex h-2.5 w-2.5 rounded-full bg-[#FF795F]" aria-hidden="true" />
                <span>{HERO_CONTENT.badge}</span>
                <Sparkles className="h-3.5 w-3.5 text-[#A58BEA]" aria-hidden="true" />
              </span>
            </motion.div>

            <motion.h1
              variants={prefersReducedMotion ? undefined : itemVariants}
              className="mt-5 font-['Poppins'] text-[2.35rem] leading-[1.08] font-extrabold tracking-tight text-[#292D32] sm:text-5xl lg:text-[3.5rem] xl:text-[4rem]"
            >
              Little Adventures.{' '}
              <span className="relative inline-block text-[#FF795F]">
                Big Smiles.
                <svg
                  viewBox="0 0 260 18"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="absolute -bottom-1.5 left-0 w-full h-3 sm:h-4 text-[#FFD166]"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M4 12C52 4 115 2 256 10"
                    stroke="currentColor"
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </motion.h1>

            <motion.p
              variants={prefersReducedMotion ? undefined : itemVariants}
              className="mt-5 max-w-xl text-base sm:text-lg lg:text-[1.15rem] leading-relaxed font-semibold text-[#292D32]/78"
            >
              {HERO_CONTENT.supporting}
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              variants={prefersReducedMotion ? undefined : itemVariants}
              className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5"
            >
              <motion.a
                href={HERO_CONTENT.primaryCta.href}
                onClick={(e) => scrollToSection(e, HERO_CONTENT.primaryCta.href)}
                whileHover={prefersReducedMotion ? undefined : { scale: 1.03, y: -2 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#FF795F] px-7 py-4 text-base font-extrabold text-white shadow-playful transition-colors hover:bg-[#f0674c] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF795F] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFAF4]"
              >
                <span>{HERO_CONTENT.primaryCta.label}</span>
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </motion.a>

              <motion.a
                href={HERO_CONTENT.secondaryCta.href}
                onClick={(e) => scrollToSection(e, HERO_CONTENT.secondaryCta.href)}
                whileHover={prefersReducedMotion ? undefined : { scale: 1.03, y: -2 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-white px-7 py-4 text-base font-extrabold text-[#292D32] border-2 border-[#292D32]/10 shadow-soft transition-colors hover:border-[#75CDB8] hover:bg-[#75CDB8]/12 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#75CDB8]"
              >
                <CalendarHeart className="h-5 w-5 text-[#FF795F]" aria-hidden="true" />
                <span>{HERO_CONTENT.secondaryCta.label}</span>
              </motion.a>
            </motion.div>

            {/* Factual Quick Facts Strip */}
            <motion.div
              variants={prefersReducedMotion ? undefined : itemVariants}
              className="mt-8 flex flex-wrap items-center gap-2.5 sm:gap-3"
            >
              <span className="inline-flex items-center gap-2 rounded-2xl bg-[#FFD166]/28 px-3.5 py-2 text-xs sm:text-sm font-bold text-[#292D32]">
                <Users className="h-4 w-4 text-[#C27800]" aria-hidden="true" />
                Ages {SITE_INFO.ageGroup}
              </span>
              <span className="inline-flex items-center gap-2 rounded-2xl bg-[#75CDB8]/25 px-3.5 py-2 text-xs sm:text-sm font-bold text-[#292D32]">
                <Sparkles className="h-4 w-4 text-[#1E7565]" aria-hidden="true" />
                {SITE_INFO.parentPolicy}
              </span>
              <span className="inline-flex items-center gap-2 rounded-2xl bg-[#A58BEA]/20 px-3.5 py-2 text-xs sm:text-sm font-bold text-[#292D32]">
                <Clock className="h-4 w-4 text-[#6B4BC4]" aria-hidden="true" />
                11:00 AM – 9:30 PM Daily
              </span>
            </motion.div>
          </motion.div>

          {/* Right Layered Visual Composition */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.15, ease: EASE_PLAYFUL }}
            className="relative lg:col-span-6"
          >
            <div className="relative mx-auto max-w-xl lg:max-w-none">
              {/* Overlapping organic pastel backplates */}
              <div
                className="absolute -inset-2 sm:-inset-3 rotate-2 rounded-[2.4rem] sm:rounded-[3rem] bg-[#FFD166]/45"
                aria-hidden="true"
              />
              <div
                className="absolute -inset-1 sm:-inset-2 -rotate-2 rounded-[2.4rem] sm:rounded-[3rem] bg-[#75CDB8]/35"
                aria-hidden="true"
              />

              {/* Floating decorative accents */}
              <FloatingShape
                duration={6.5}
                yOffset={8}
                rotate={10}
                className="pointer-events-none absolute -top-5 -right-2 sm:-right-5 z-20 hidden sm:flex h-14 w-14 items-center justify-center rounded-2xl bg-[#A58BEA] text-white shadow-soft"
              >
                <Sparkles className="h-7 w-7" aria-hidden="true" />
              </FloatingShape>

              <FloatingShape
                duration={7.5}
                yOffset={10}
                rotate={-8}
                delay={0.8}
                className="pointer-events-none absolute -bottom-4 -left-3 sm:-left-6 z-20 hidden sm:flex h-12 w-12 items-center justify-center rounded-full bg-[#FF795F] shadow-soft"
              >
                <span className="h-4 w-4 rounded-full bg-[#FFD166]" />
              </FloatingShape>

              {/* Main Hero Image Card */}
              <div className="relative z-10 overflow-hidden rounded-[2rem] sm:rounded-[2.75rem] bg-white p-2.5 sm:p-3.5 shadow-playful">
                <div className="relative overflow-hidden rounded-[1.5rem] sm:rounded-[2.2rem] aspect-[4/3] bg-[#FFF2E2]">
                  <img
                    src={MEDIA.hero.src}
                    alt={MEDIA.hero.alt}
                    className="h-full w-full object-cover"
                    loading="eager"
                    decoding="async"
                  />

                  {/* Subtle top-left playful chip inside image */}
                  <FloatingShape
                    duration={6}
                    yOffset={5}
                    rotate={-1}
                    className="absolute top-3 left-3 sm:top-4 sm:left-4 z-10"
                  >
                    <div className="inline-flex items-center gap-2 rounded-full bg-[#FFFAF4]/95 backdrop-blur-sm px-3.5 py-1.5 text-xs sm:text-sm font-extrabold text-[#292D32] shadow-sm">
                      <MapPin className="h-3.5 w-3.5 text-[#FF795F] shrink-0" aria-hidden="true" />
                      <span>Gota, Ahmedabad</span>
                    </div>
                  </FloatingShape>

                  {/* Bottom floating info chip neatly contained within frame */}
                  <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-auto z-10">
                    <div className="inline-flex items-center gap-3 rounded-2xl bg-[#FFFAF4]/95 backdrop-blur-sm px-4 py-2.5 shadow-soft border border-white/80">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FFD166] text-[#292D32]">
                        <Sparkles className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div className="text-left leading-tight">
                        <p className="text-xs font-extrabold uppercase tracking-wider text-[#FF795F]">
                          Indoor Play Zone
                        </p>
                        <p className="text-xs sm:text-sm font-bold text-[#292D32]">
                          6 Play Zones • Walk-in &amp; Birthdays
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
