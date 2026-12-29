import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Maximize2, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/siteContent';
import { MEDIA } from '../data/media';
import { Reveal, StaggerContainer, StaggerItem, SectionEyebrow, EASE_PLAYFUL } from './MotionPrimitives';

export default function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onKeyDown = (e) => {
      if (selectedIndex === null) return;
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev + 1) % GALLERY_ITEMS.length);
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) => (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex]);

  useEffect(() => {
    if (selectedIndex !== null) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedIndex]);

  const activeItem = selectedIndex !== null ? GALLERY_ITEMS[selectedIndex] : null;
  const activeMedia = activeItem ? MEDIA[activeItem.mediaKey] : null;

  return (
    <section id="gallery" className="relative py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <SectionEyebrow colorClass="bg-[#A58BEA]/16 text-[#6949C4]">
            Photo Gallery
          </SectionEyebrow>
          <h2 className="mt-4 font-['Poppins'] text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#292D32]">
            Peek Inside Our Play World
          </h2>
          <p className="mt-3.5 text-base sm:text-lg font-medium text-[#292D32]/75">
            Bright, joyful spaces thoughtfully built for climbing, sliding, celebrating, and
            creating together.
          </p>
        </Reveal>

        <StaggerContainer
          className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 md:grid-cols-3 md:auto-rows-[210px] lg:auto-rows-[235px]"
          stagger={0.07}
        >
          {GALLERY_ITEMS.map((item, idx) => {
            const media = MEDIA[item.mediaKey];

            return (
              <StaggerItem key={item.id} className={item.spanClass}>
                <button
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  aria-label={`View ${item.title} photo`}
                  className={`group relative block w-full overflow-hidden rounded-[2rem] bg-white p-2 shadow-soft border border-[#292D32]/6 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF795F] ${item.aspectClass}`}
                >
                  <div className="relative h-full w-full overflow-hidden rounded-[1.5rem] bg-[#FFF2E2]">
                    <img
                      src={media.src}
                      alt={media.alt}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-108"
                      decoding="async"
                    />

                    {/* Subtle gradient overlay */}
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#292D32]/70 via-[#292D32]/10 to-transparent opacity-80 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100 transition-opacity duration-300"
                      aria-hidden="true"
                    />

                    <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 sm:translate-y-2 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100 sm:group-focus-visible:translate-y-0 sm:group-focus-visible:opacity-100 transition-all duration-300">
                      <div>
                        <span className="inline-block rounded-full bg-[#FFD166] px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-[#292D32]">
                          {item.category}
                        </span>
                        <p className="mt-1 font-['Poppins'] text-base sm:text-lg font-bold text-white drop-shadow-xs">
                          {item.title}
                        </p>
                      </div>
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/95 text-[#292D32] shadow-sm">
                        <Maximize2 className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </button>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>

      {/* Interactive Lightbox Modal */}
      <AnimatePresence>
        {activeItem && activeMedia && (
          <motion.div
            key="gallery-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#292D32]/82 backdrop-blur-sm p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
          >
            <motion.div
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 8 }}
              transition={{ duration: 0.25, ease: EASE_PLAYFUL }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-[2rem] bg-[#FFFAF4] p-3 sm:p-4 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close photo preview"
                className="absolute top-5 right-5 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[#292D32] shadow-md transition-colors hover:bg-[#FF795F] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF795F]"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative overflow-hidden rounded-[1.5rem] bg-[#292D32]/5 max-h-[72vh]">
                <img
                  src={activeMedia.src}
                  alt={activeMedia.alt}
                  className="max-h-[72vh] w-full object-contain mx-auto"
                />
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-3 px-2 pb-1">
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#FF795F]">
                    {activeItem.category}
                  </span>
                  <h3 className="font-['Poppins'] text-lg sm:text-xl font-bold text-[#292D32]">
                    {activeItem.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex(
                        (selectedIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
                      )
                    }
                    aria-label="Previous photo"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white border border-[#292D32]/12 text-[#292D32] transition-colors hover:bg-[#FFD166]/35"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex((selectedIndex + 1) % GALLERY_ITEMS.length)
                    }
                    aria-label="Next photo"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white border border-[#292D32]/12 text-[#292D32] transition-colors hover:bg-[#FFD166]/35"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
