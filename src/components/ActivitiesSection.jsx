import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CircleDot, Waves, Zap, Mountain, Compass, Palette } from 'lucide-react';
import { ACTIVITIES } from '../data/siteContent';
import { MEDIA } from '../data/media';
import { Reveal, StaggerContainer, StaggerItem, SectionEyebrow, EASE_PLAYFUL } from './MotionPrimitives';

const ACTIVITY_ICONS = {
  'ball-pit': CircleDot,
  slides: Waves,
  trampoline: Zap,
  climbing: Mountain,
  'ninja-ropes': Compass,
  'art-craft': Palette,
};

export default function ActivitiesSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="activities" className="relative py-16 sm:py-20 lg:py-24">
      {/* Subtle warm tint container */}
      <div
        className="pointer-events-none absolute inset-x-0 top-10 bottom-10 bg-gradient-to-b from-white/70 via-[#FFF4E8]/65 to-transparent"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <SectionEyebrow colorClass="bg-[#75CDB8]/22 text-[#1D6B59]">
            Play &amp; Discover
          </SectionEyebrow>
          <h2 className="mt-4 font-['Poppins'] text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#292D32]">
            Six Worlds of Indoor Fun
          </h2>
          <p className="mt-3.5 text-base sm:text-lg font-medium text-[#292D32]/75">
            From gentle toddler splashes to energetic jumps and creative tables, every corner
            invites kids to move, imagine, and smile.
          </p>
        </Reveal>

        <StaggerContainer
          className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7"
          stagger={0.09}
        >
          {ACTIVITIES.map((activity) => {
            const Icon = ACTIVITY_ICONS[activity.id] || CircleDot;
            const media = MEDIA[activity.mediaKey];

            return (
              <StaggerItem key={activity.id}>
                <motion.article
                  whileHover={prefersReducedMotion ? undefined : { y: -7 }}
                  transition={{ duration: 0.28, ease: EASE_PLAYFUL }}
                  className="group flex h-full flex-col overflow-hidden rounded-[2rem] bg-white p-3 shadow-soft border border-[#292D32]/7 transition-shadow duration-300 hover:shadow-playful"
                >
                  <div className="relative overflow-hidden rounded-[1.5rem] aspect-[4/3] bg-[#FFF2E2]">
                    <img
                      src={media.src}
                      alt={media.alt}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      decoding="async"
                    />
                    <div className="absolute top-3 left-3">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full bg-[#FFFAF4]/95 backdrop-blur-xs px-3 py-1.5 text-xs font-extrabold text-[#292D32] shadow-sm`}
                      >
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: activity.accent }}
                          aria-hidden="true"
                        />
                        {activity.tag}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col px-3 pt-4 pb-3">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-['Poppins'] text-xl font-bold text-[#292D32]">
                        {activity.name}
                      </h3>
                      <span
                        className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:rotate-6 ${activity.badgeBg}`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                    </div>

                    <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed font-medium text-[#292D32]/75">
                      {activity.description}
                    </p>
                  </div>
                </motion.article>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
