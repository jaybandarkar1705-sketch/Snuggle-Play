import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { MapPin, Clock, Users, Phone, MessageCircle, ExternalLink, Sparkles } from 'lucide-react';
import { SITE_INFO } from '../data/siteContent';
import { Reveal, StaggerContainer, StaggerItem, SectionEyebrow, EASE_PLAYFUL } from './MotionPrimitives';

export default function VisitSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="visit" className="relative py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <SectionEyebrow colorClass="bg-[#FF795F]/15 text-[#D9533A]">
            Visit Snuggle &amp; Play
          </SectionEyebrow>
          <h2 className="mt-4 font-['Poppins'] text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#292D32]">
            Come Play With Us!
          </h2>
          <p className="mt-3.5 text-base sm:text-lg font-medium text-[#292D32]/76">
            Drop in any day of the week in Gota, Ahmedabad—bring the kids, let them explore, and
            remember <span className="font-extrabold text-[#FF795F]">one parent enters free</span>.
          </p>
        </Reveal>

        {/* Three Business Info Cards */}
        <StaggerContainer
          className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6"
          stagger={0.09}
        >
          {/* Address Card */}
          <StaggerItem>
            <motion.div
              whileHover={prefersReducedMotion ? undefined : { y: -5 }}
              transition={{ duration: 0.25, ease: EASE_PLAYFUL }}
              className="flex h-full flex-col justify-between rounded-[2rem] bg-white p-6 sm:p-7 shadow-soft border border-[#292D32]/8"
            >
              <div>
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FF795F]/15 text-[#FF795F]">
                  <MapPin className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-['Poppins'] text-xl font-bold text-[#292D32]">
                  Address
                </h3>
                <p className="mt-2.5 text-base leading-relaxed font-semibold text-[#292D32]/80">
                  {SITE_INFO.address}.
                </p>
              </div>
              <a
                href={SITE_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-extrabold text-[#FF795F] hover:underline"
              >
                <span>View on Google Maps</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </motion.div>
          </StaggerItem>

          {/* Opening Hours Card */}
          <StaggerItem>
            <motion.div
              whileHover={prefersReducedMotion ? undefined : { y: -5 }}
              transition={{ duration: 0.25, ease: EASE_PLAYFUL }}
              className="flex h-full flex-col justify-between rounded-[2rem] bg-white p-6 sm:p-7 shadow-soft border border-[#292D32]/8"
            >
              <div>
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFD166]/35 text-[#9A6800]">
                  <Clock className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-['Poppins'] text-xl font-bold text-[#292D32]">
                  Opening Hours
                </h3>
                <p className="mt-2.5 text-base leading-relaxed font-semibold text-[#292D32]/80">
                  {SITE_INFO.hours}.
                </p>
              </div>
              <span className="mt-5 inline-flex w-fit items-center gap-1.5 rounded-full bg-[#FFD166]/30 px-3.5 py-1.5 text-xs font-extrabold text-[#7D5300]">
                Open All 7 Days
              </span>
            </motion.div>
          </StaggerItem>

          {/* Age Group & Entry Card */}
          <StaggerItem>
            <motion.div
              whileHover={prefersReducedMotion ? undefined : { y: -5 }}
              transition={{ duration: 0.25, ease: EASE_PLAYFUL }}
              className="flex h-full flex-col justify-between rounded-[2rem] bg-white p-6 sm:p-7 shadow-soft border border-[#292D32]/8"
            >
              <div>
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#75CDB8]/25 text-[#1D6B59]">
                  <Users className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-['Poppins'] text-xl font-bold text-[#292D32]">
                  Age Group
                </h3>
                <p className="mt-2.5 text-base leading-relaxed font-semibold text-[#292D32]/80">
                  {SITE_INFO.ageGroup}.
                </p>
              </div>
              <span className="mt-5 inline-flex w-fit items-center gap-1.5 rounded-full bg-[#75CDB8]/25 px-3.5 py-1.5 text-xs font-extrabold text-[#165D4E]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                {SITE_INFO.parentPolicy}
              </span>
            </motion.div>
          </StaggerItem>
        </StaggerContainer>

        {/* Direct Contact & Directions Bar */}
        <Reveal delay={0.1} className="mt-8">
          <div
            id="contact"
            className="relative overflow-hidden rounded-[2.25rem] bg-[#292D32] px-6 py-8 sm:px-10 sm:py-10 text-[#FFFAF4] shadow-playful"
          >
            <div
              className="pointer-events-none absolute -top-12 -right-12 h-44 w-44 rounded-full bg-[#A58BEA]/22 blur-2xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-12 left-10 h-40 w-40 rounded-full bg-[#FF795F]/20 blur-2xl"
              aria-hidden="true"
            />

            <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-lg">
                <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#FFD166]">
                  Contact &amp; Directions
                </p>
                <h3 className="mt-2 font-['Poppins'] text-2xl sm:text-3xl font-extrabold text-white">
                  Questions or Birthday Enquiries? Reach Us Directly!
                </h3>
                <p className="mt-2 text-sm sm:text-base font-medium text-[#FFFAF4]/78">
                  Call us on{' '}
                  <a
                    href={SITE_INFO.phoneHref}
                    className="font-extrabold text-[#FFD166] underline-offset-4 hover:underline"
                  >
                    {SITE_INFO.phoneDisplay}
                  </a>
                  , message us on WhatsApp, or open Google Maps for quick directions to The Link in
                  Gota.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row flex-wrap xl:flex-nowrap items-stretch sm:items-center gap-3 shrink-0">
                <motion.a
                  href={SITE_INFO.phoneHref}
                  whileHover={prefersReducedMotion ? undefined : { scale: 1.03, y: -2 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FF795F] px-5 py-3.5 text-sm sm:text-[15px] font-extrabold text-white whitespace-nowrap shadow-sm transition-colors hover:bg-[#f0674c] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD166]"
                >
                  <Phone className="h-4 w-4 sm:h-5 sm:w-5 shrink-0" aria-hidden="true" />
                  <span>Call {SITE_INFO.phoneDisplay}</span>
                </motion.a>

                <motion.a
                  href={SITE_INFO.whatsappVisitUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={prefersReducedMotion ? undefined : { scale: 1.03, y: -2 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#75CDB8] px-5 py-3.5 text-sm sm:text-[15px] font-extrabold text-[#153D34] whitespace-nowrap shadow-sm transition-colors hover:bg-[#64bfa9] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#75CDB8]"
                >
                  <MessageCircle className="h-4 w-4 sm:h-5 sm:w-5 shrink-0" aria-hidden="true" />
                  <span>WhatsApp Enquiry</span>
                </motion.a>

                <motion.a
                  href={SITE_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={prefersReducedMotion ? undefined : { scale: 1.03, y: -2 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white/12 px-5 py-3.5 text-sm sm:text-[15px] font-extrabold text-white whitespace-nowrap border border-white/20 transition-colors hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <MapPin className="h-4 w-4 sm:h-5 sm:w-5 text-[#FFD166] shrink-0" aria-hidden="true" />
                  <span>Google Maps</span>
                </motion.a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
