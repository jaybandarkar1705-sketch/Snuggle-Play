import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ShieldCheck, Palette, Users, Sparkles } from 'lucide-react';
import { ABOUT_CONTENT } from '../data/siteContent';
import { MEDIA } from '../data/media';
import { Reveal, StaggerContainer, StaggerItem, SectionEyebrow } from './MotionPrimitives';

const ICON_MAP = {
  ShieldHeart: ShieldCheck,
  Palette,
  Users,
  Sparkles,
};

const COLOR_STYLES = {
  coral: {
    iconBg: 'bg-[#FF795F]/15 text-[#FF795F]',
    borderHover: 'hover:border-[#FF795F]/40',
  },
  sunshine: {
    iconBg: 'bg-[#FFD166]/35 text-[#B57B00]',
    borderHover: 'hover:border-[#FFD166]',
  },
  mint: {
    iconBg: 'bg-[#75CDB8]/25 text-[#227966]',
    borderHover: 'hover:border-[#75CDB8]',
  },
  lavender: {
    iconBg: 'bg-[#A58BEA]/22 text-[#6949C4]',
    borderHover: 'hover:border-[#A58BEA]/60',
  },
};

export default function AboutSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="about" className="relative py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Visual Column */}
          <Reveal className="lg:col-span-5" y={28}>
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div
                className="absolute -bottom-4 -left-4 h-36 w-36 rounded-full bg-[#75CDB8]/35 blur-2xl"
                aria-hidden="true"
              />
              <div
                className="absolute -top-4 -right-4 h-32 w-32 rounded-full bg-[#A58BEA]/28 blur-2xl"
                aria-hidden="true"
              />

              <div className="relative rounded-[2.25rem] rounded-tl-[4rem] bg-white p-3 shadow-soft border border-[#292D32]/6">
                <div className="overflow-hidden rounded-[1.8rem] rounded-tl-[3.4rem] aspect-[4/3] bg-[#FFF2E2]">
                  <img
                    src={MEDIA.about.src}
                    alt={MEDIA.about.alt}
                    className="h-full w-full object-cover"
                    decoding="async"
                  />
                </div>

                <div className="mt-3 flex items-center justify-between gap-3 rounded-2xl bg-[#FFFAF4] px-4 py-3 border border-[#292D32]/6">
                  <div>
                    <p className="text-xs font-extrabold uppercase tracking-wider text-[#A58BEA]">
                      Designed For Ages
                    </p>
                    <p className="font-['Poppins'] text-base sm:text-lg font-bold text-[#292D32]">
                      6 Months – 12 Years
                    </p>
                  </div>
                  <span className="inline-flex items-center rounded-full bg-[#75CDB8]/25 px-3.5 py-1.5 text-xs sm:text-sm font-extrabold text-[#1E6C5B]">
                    One Parent Free
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Narrative + Highlights */}
          <div className="lg:col-span-7">
            <Reveal>
              <SectionEyebrow colorClass="bg-[#A58BEA]/16 text-[#6949C4]">
                {ABOUT_CONTENT.eyebrow}
              </SectionEyebrow>

              <h2 className="mt-4 font-['Poppins'] text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold leading-tight text-[#292D32]">
                {ABOUT_CONTENT.heading}
              </h2>

              <p className="mt-4 text-base sm:text-lg leading-relaxed font-semibold text-[#292D32]/82">
                {ABOUT_CONTENT.lead}
              </p>

              <p className="mt-3 text-base leading-relaxed font-medium text-[#292D32]/72">
                {ABOUT_CONTENT.body}
              </p>
            </Reveal>

            <StaggerContainer className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2" stagger={0.08}>
              {ABOUT_CONTENT.highlights.map((item) => {
                const IconComponent = ICON_MAP[item.icon] || Sparkles;
                const styles = COLOR_STYLES[item.color] || COLOR_STYLES.coral;

                return (
                  <StaggerItem key={item.id}>
                    <motion.div
                      whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                      transition={{ duration: 0.2 }}
                      className={`h-full rounded-[1.75rem] bg-white p-5 shadow-soft border border-[#292D32]/8 transition-colors ${styles.borderHover}`}
                    >
                      <div
                        className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl ${styles.iconBg}`}
                      >
                        <IconComponent className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="mt-3.5 font-['Poppins'] text-lg font-bold text-[#292D32]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed font-medium text-[#292D32]/74">
                        {item.description}
                      </p>
                    </motion.div>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>
          </div>
        </div>
      </div>
    </section>
  );
}
