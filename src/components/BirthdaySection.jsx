import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Cake,
  Users,
  Sparkles,
  Utensils,
  PartyPopper,
  Clock,
  CheckCircle2,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { BIRTHDAY_CONTENT, SITE_INFO } from '../data/siteContent';
import { MEDIA } from '../data/media';
import { Reveal, StaggerContainer, StaggerItem, SectionEyebrow, FloatingShape, EASE_PLAYFUL } from './MotionPrimitives';

const DETAIL_ICONS = {
  duration: Clock,
  guests: Users,
  decor: PartyPopper,
  cake: Cake,
  food: Utensils,
  advance: CheckCircle2,
};

const ICON_BG = {
  coral: 'bg-[#FF795F]/15 text-[#FF795F]',
  sunshine: 'bg-[#FFD166]/35 text-[#A06B00]',
  lavender: 'bg-[#A58BEA]/22 text-[#6949C4]',
  mint: 'bg-[#75CDB8]/25 text-[#1D6B59]',
};

export default function BirthdaySection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="birthday-parties" className="relative py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2.5rem] sm:rounded-[3.25rem] bg-gradient-to-br from-[#FFF1DF] via-[#FFF6EA] to-[#F4EEFF] p-6 sm:p-10 lg:p-14 shadow-soft border border-[#292D32]/7">
          {/* Decorative soft floating background elements */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            <FloatingShape
              duration={9}
              yOffset={10}
              rotate={8}
              className="absolute -top-10 -right-10 h-56 w-56 rounded-full bg-[#FFD166]/35 blur-2xl"
            />
            <FloatingShape
              duration={11}
              yOffset={12}
              rotate={-6}
              delay={1}
              className="absolute -bottom-12 left-10 h-52 w-52 rounded-full bg-[#FF795F]/18 blur-2xl"
            />
          </div>

          <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Image Column */}
            <Reveal className="lg:col-span-5" y={28}>
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div
                  className="absolute -inset-2 rotate-2 rounded-[2.25rem] bg-[#FFD166]/55"
                  aria-hidden="true"
                />
                <div className="relative overflow-hidden rounded-[2rem] bg-white p-2.5 sm:p-3 shadow-playful">
                  <div className="relative overflow-hidden rounded-[1.5rem] aspect-[4/3] bg-[#FFF2E2]">
                    <img
                      src={MEDIA.birthday.src}
                      alt={MEDIA.birthday.alt}
                      className="h-full w-full object-cover"
                      decoding="async"
                    />
                  </div>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-[#FFFAF4] px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#FF795F]/15 text-[#FF795F]">
                        <PartyPopper className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="text-sm font-extrabold text-[#292D32]">
                        90-Min Party Sessions
                      </span>
                    </div>
                    <span className="rounded-full bg-[#A58BEA]/20 px-3 py-1 text-xs font-extrabold text-[#5D3EB2]">
                      15–35 Kids
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Right Details Column */}
            <div className="lg:col-span-7">
              <Reveal>
                <SectionEyebrow colorClass="bg-[#FF795F]/15 text-[#D9533A]">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  {BIRTHDAY_CONTENT.eyebrow}
                </SectionEyebrow>

                <h2 className="mt-4 font-['Poppins'] text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold leading-tight text-[#292D32]">
                  {BIRTHDAY_CONTENT.heading}
                </h2>

                <p className="mt-3.5 text-base sm:text-lg font-medium leading-relaxed text-[#292D32]/78">
                  {BIRTHDAY_CONTENT.intro}
                </p>
              </Reveal>

              <StaggerContainer
                className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2"
                stagger={0.06}
              >
                {BIRTHDAY_CONTENT.details.map((item) => {
                  const Icon = DETAIL_ICONS[item.id] || Sparkles;
                  const iconStyle = ICON_BG[item.accent] || ICON_BG.coral;

                  return (
                    <StaggerItem key={item.id}>
                      <div className="flex h-full items-start gap-3.5 rounded-2xl bg-white/90 p-4 shadow-xs border border-white transition-transform duration-200 hover:-translate-y-0.5">
                        <span
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${iconStyle}`}
                        >
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div>
                          <h3 className="font-['Poppins'] text-base font-bold text-[#292D32]">
                            {item.title}
                          </h3>
                          <p className="mt-0.5 text-xs sm:text-sm leading-relaxed font-medium text-[#292D32]/72">
                            {item.detail}
                          </p>
                        </div>
                      </div>
                    </StaggerItem>
                  );
                })}
              </StaggerContainer>

              <Reveal delay={0.15} className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <motion.a
                  href={SITE_INFO.whatsappBirthdayUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={prefersReducedMotion ? undefined : { scale: 1.03, y: -2 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                  transition={{ duration: 0.2, ease: EASE_PLAYFUL }}
                  className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#FF795F] px-7 py-4 text-base font-extrabold text-white shadow-playful transition-colors hover:bg-[#f0674c] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF795F] focus-visible:ring-offset-2"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  <span>{BIRTHDAY_CONTENT.ctaLabel}</span>
                </motion.a>

                <a
                  href={SITE_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-4 text-sm sm:text-base font-extrabold text-[#292D32] border border-[#292D32]/12 shadow-xs transition-colors hover:bg-[#FFD166]/30"
                >
                  <Phone className="h-4 w-4 text-[#FF795F]" aria-hidden="true" />
                  <span>Call {SITE_INFO.phoneDisplay}</span>
                </a>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
