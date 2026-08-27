import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, ArrowLeft, ArrowRight } from 'lucide-react';

import imgAction from '../assets/crossfit_training_action.jpg';
import imgClass from '../assets/group_fitness_class.jpg';
import imgBarbell from '../assets/gym_barbell_rack.jpg';
import imgWeights from '../assets/gym_weights_closeup.jpg';
import imgFloor from '../assets/industrial_gym_floor_crossfit.jpg';
import imgCoach from '../assets/gym_coach_portrait.jpg';
import imgConcrete from '../assets/concrete_wall_texture.jpg';

const PHOTOS = [
  { src: imgAction,  caption: 'Fran, unbroken',            tag: 'WOD',       tall: true  },
  { src: imgClass,   caption: '6AM crew, no excuses',      tag: 'Community', tall: false },
  { src: imgBarbell, caption: 'The rack never lies',       tag: 'Iron',      tall: true  },
  { src: imgWeights, caption: 'Chalk. Steel. Repeat.',     tag: 'Iron',      tall: false },
  { src: imgFloor,   caption: '9000 sq ft of grind',       tag: 'The Box',   tall: true  },
  { src: imgCoach,   caption: 'Coach-led, every rep',      tag: 'Coaches',   tall: false },
  { src: imgConcrete,caption: 'Concrete doesn’t flatter',  tag: 'The Box',   tall: true  },
];

const EASE_OUT = [0.23, 1, 0.32, 1];

export default function PhotoGallery() {
  const [lightbox, setLightbox] = useState(null); // index into PHOTOS or null
  const railRef = useRef(null);

  const close = useCallback(() => setLightbox(null), []);
  const step = useCallback(
    (dir) => setLightbox((i) => (i == null ? null : (i + dir + PHOTOS.length) % PHOTOS.length)),
    []
  );

  useEffect(() => {
    if (lightbox == null) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [lightbox, close, step]);

  const scrollRail = (dir) => {
    const el = railRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.round(el.clientWidth * 0.7), behavior: 'smooth' });
  };

  const current = lightbox != null ? PHOTOS[lightbox] : null;

  return (
    <section id="gallery" className="relative bg-[#262622] text-white">
      {/* Section header — editorial rows over hairlines */}
      <div className="mx-auto max-w-7xl px-6 pt-24 pb-10">
        <div className="border-t border-white/15 pt-6">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="font-['Pin_Sans'] text-xs font-semibold uppercase tracking-[0.08em] text-[#e60023]">
                05 — Community
              </p>
              <h2
                className="mt-3 font-['Pin_Sans'] text-4xl font-bold leading-[1.1] tracking-[-0.02em] text-balance sm:text-5xl"
              >
                Sweat Is the Filter
              </h2>
            </div>
            <p className="max-w-md font-['Pin_Sans'] text-base leading-relaxed text-white/70 text-pretty">
              Real members, real reps, zero posing. Shot on the floor at our Beverly
              Hills box — tap any frame to see it full size.
            </p>
          </div>
        </div>
      </div>

      {/* Horizontal scroll-snap rail */}
      <div className="relative">
        <div
          ref={railRef}
          className="flex snap-x snap-mandatory gap-2 overflow-x-auto px-6 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {(PHOTOS ?? []).map((photo, i) => (
            <motion.button
              key={photo.caption}
              type="button"
              onClick={() => setLightbox(i)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4, ease: EASE_OUT, delay: Math.min(i, 5) * 0.06 }}
              className="group relative w-[70vw] flex-none snap-start overflow-hidden bg-[#1a1a17] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e60023] sm:w-[42vw] lg:w-[30vw]"
              aria-label={`Open photo: ${photo.caption}`}
            >
              <div className={photo.tall ? 'aspect-[3/4]' : 'aspect-[4/3]'}>
                <img
                  src={photo.src}
                  alt={photo.caption}
                  loading="lazy"
                  className="h-full w-full object-cover grayscale-[35%] transition-[transform,filter] duration-300 ease-out group-hover:scale-[1.03] group-hover:grayscale-0"
                />
              </div>
              {/* Caption bar */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-4 pt-10">
                <p className="font-['Pin_Sans'] text-[11px] font-semibold uppercase tracking-[0.08em] text-[#e60023]">
                  {photo.tag}
                </p>
                <p className="mt-1 font-['Pin_Sans'] text-lg font-semibold leading-snug text-white">
                  {photo.caption}
                </p>
              </div>
              {/* Index numeral */}
              <span className="absolute right-3 top-3 font-['Pin_Sans'] text-xs font-semibold tabular-nums text-white/60">
                {String(i + 1).padStart(2, '0')} / {String(PHOTOS.length).padStart(2, '0')}
              </span>
            </motion.button>
          ))}
        </div>

        {/* Rail controls */}
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 pb-20 pt-6">
          <p className="font-['Pin_Sans'] text-xs font-medium uppercase tracking-[0.08em] text-white/50">
            Drag or scroll the rail
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => scrollRail(-1)}
              className="flex h-10 w-10 items-center justify-center border border-white/25 text-white transition-colors duration-150 hover:bg-white/10 active:scale-95"
              aria-label="Scroll gallery left"
            >
              <ArrowLeft size={18} strokeWidth={2} />
            </button>
            <button
              type="button"
              onClick={() => scrollRail(1)}
              className="flex h-10 w-10 items-center justify-center border border-white/25 text-white transition-colors duration-150 hover:bg-white/10 active:scale-95"
              aria-label="Scroll gallery right"
            >
              <ArrowRight size={18} strokeWidth={2} />
            </button>
          </div>
        </div>
      </div>

      {/* Lightbox modal */}
      <AnimatePresence>
        {current && (
          <motion.div
            key="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: EASE_OUT }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 p-4 sm:p-10"
            style={{ overscrollBehavior: 'contain' }}
            onClick={close}
            role="dialog"
            aria-modal="true"
            aria-label={`Photo: ${current.caption}`}
          >
            <button
              type="button"
              onClick={close}
              className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center bg-white text-black transition-colors duration-150 hover:bg-[#e60023] hover:text-white active:scale-95"
              aria-label="Close photo viewer"
            >
              <X size={20} strokeWidth={2.5} />
            </button>

            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); step(-1); }}
              className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-white/30 text-white transition-colors duration-150 hover:bg-white/10 active:scale-95 sm:left-6"
              aria-label="Previous photo"
            >
              <ChevronLeft size={22} strokeWidth={2.5} />
            </button>
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); step(1); }}
              className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-white/30 text-white transition-colors duration-150 hover:bg-white/10 active:scale-95 sm:right-6"
              aria-label="Next photo"
            >
              <ChevronRight size={22} strokeWidth={2.5} />
            </button>

            <motion.figure
              key={lightbox}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25, ease: EASE_OUT }}
              className="max-h-full max-w-4xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={current.src}
                alt={current.caption}
                className="max-h-[78vh] w-full object-contain"
              />
              <figcaption className="mt-4 flex items-baseline justify-between gap-4 border-t border-white/20 pt-3">
                <span className="font-['Pin_Sans'] text-base font-semibold text-white">
                  {current.caption}
                </span>
                <span className="font-['Pin_Sans'] text-xs font-medium uppercase tracking-[0.08em] text-white/50 tabular-nums">
                  {current.tag} — {String(lightbox + 1).padStart(2, '0')} / {String(PHOTOS.length).padStart(2, '0')}
                </span>
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
