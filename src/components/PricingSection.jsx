import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Clock, Sparkles, Check, ArrowRight } from 'lucide-react';
import { PRICING_PLANS, SITE_INFO } from '../data/siteContent';
import { Reveal, StaggerContainer, StaggerItem, SectionEyebrow, EASE_PLAYFUL } from './MotionPrimitives';

const ACCENT_PILL = {
  coral: 'bg-[#FF795F]/15 text-[#D9533A]',
  mint: 'bg-[#75CDB8]/22 text-[#1D6B59]',
  sunshine: 'bg-[#FFD166]/35 text-[#8E6200]',
  lavender: 'bg-[#FFD166] text-[#292D32]',
};

export default function PricingSection() {
  const prefersReducedMotion = useReducedMotion();

  const scrollToVisit = (e) => {
    e.preventDefault();
    const el = document.querySelector('#visit');
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <section id="pricing" className="relative py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <SectionEyebrow colorClass="bg-[#FFD166]/35 text-[#8A5E00]">
            Simple Playtime Passes
          </SectionEyebrow>
          <h2 className="mt-4 font-['Poppins'] text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#292D32]">
            Choose Your Playtime
          </h2>
          <p className="mt-3.5 text-base sm:text-lg font-medium text-[#292D32]/76">
            Flexible playtime options for children aged {SITE_INFO.ageGroup}.{' '}
            <span className="font-extrabold text-[#FF795F]">{SITE_INFO.parentPolicy}</span> with
            every child entry.
          </p>
        </Reveal>

        <StaggerContainer
          className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4 items-stretch"
          stagger={0.08}
        >
          {PRICING_PLANS.map((plan) => {
            const isFeatured = plan.featured;

            return (
              <StaggerItem key={plan.id} className="flex">
                <motion.div
                  whileHover={prefersReducedMotion ? undefined : { y: -8, scale: 1.015 }}
                  transition={{ duration: 0.25, ease: EASE_PLAYFUL }}
                  className={`relative flex w-full flex-col justify-between rounded-[2.25rem] p-6 sm:p-7 transition-shadow duration-300 ${
                    isFeatured
                      ? 'bg-[#292D32] text-[#FFFAF4] shadow-featured border-2 border-[#A58BEA]/60'
                      : 'bg-white text-[#292D32] shadow-soft border border-[#292D32]/8 hover:shadow-playful'
                  }`}
                >
                  {isFeatured && (
                    <div className="absolute -top-3.5 right-6">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#FF795F] to-[#A58BEA] px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-white shadow-sm">
                        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                        {plan.badge}
                      </span>
                    </div>
                  )}

                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wide ${
                          ACCENT_PILL[plan.accent]
                        }`}
                      >
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        {plan.subtitle}
                      </span>
                    </div>

                    <h3
                      className={`mt-5 font-['Poppins'] text-2xl font-extrabold ${
                        isFeatured ? 'text-white' : 'text-[#292D32]'
                      }`}
                    >
                      {plan.duration}
                    </h3>

                    <div className="mt-3 flex items-baseline gap-1.5">
                      <span
                        className={`font-['Poppins'] text-4xl sm:text-[2.75rem] font-extrabold tracking-tight ${
                          isFeatured ? 'text-[#FFD166]' : 'text-[#FF795F]'
                        }`}
                      >
                        {plan.price}
                      </span>
                      <span
                        className={`text-sm font-bold ${
                          isFeatured ? 'text-[#FFFAF4]/70' : 'text-[#292D32]/60'
                        }`}
                      >
                        / child
                      </span>
                    </div>

                    <p
                      className={`mt-4 text-sm sm:text-[15px] leading-relaxed font-medium ${
                        isFeatured ? 'text-[#FFFAF4]/82' : 'text-[#292D32]/74'
                      }`}
                    >
                      {plan.description}
                    </p>

                    <ul
                      className={`mt-6 space-y-2.5 border-t pt-5 text-sm font-semibold ${
                        isFeatured
                          ? 'border-white/12 text-[#FFFAF4]/88'
                          : 'border-[#292D32]/8 text-[#292D32]/80'
                      }`}
                    >
                      <li className="flex items-center gap-2.5">
                        <span
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                            isFeatured
                              ? 'bg-[#75CDB8]/25 text-[#75CDB8]'
                              : 'bg-[#75CDB8]/25 text-[#1E6C5B]'
                          }`}
                        >
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        <span>Ages {SITE_INFO.ageGroup}</span>
                      </li>
                      <li className="flex items-center gap-2.5">
                        <span
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                            isFeatured
                              ? 'bg-[#FFD166]/25 text-[#FFD166]'
                              : 'bg-[#FFD166]/35 text-[#8A5E00]'
                          }`}
                        >
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        <span>{SITE_INFO.parentPolicy}</span>
                      </li>
                    </ul>
                  </div>

                  <div className="mt-7">
                    <motion.a
                      href="#visit"
                      onClick={scrollToVisit}
                      whileHover={prefersReducedMotion ? undefined : { scale: 1.02 }}
                      whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                      className={`inline-flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-extrabold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF795F] ${
                        isFeatured
                          ? 'bg-[#FF795F] text-white hover:bg-[#f0674c]'
                          : 'bg-[#FFFAF4] text-[#292D32] border border-[#292D32]/12 hover:bg-[#FFD166]/35 hover:border-[#FFD166]'
                      }`}
                    >
                      <span>Plan Your Visit</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </motion.a>
                  </div>
                </motion.div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
