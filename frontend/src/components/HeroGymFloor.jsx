import { motion } from 'framer-motion';
import { ArrowRight, MapPin, ChevronDown } from 'lucide-react';
import heroImg from '../assets/industrial_gym_floor_crossfit.jpg';

const EASE_OUT = [0.23, 1, 0.32, 1];

function scrollTo(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export default function HeroGymFloor() {
  return (
    <section className="relative w-full bg-[#262622] font-['Pin_Sans']">
      {/* Dateline rule — masthead editorial device */}
      <div className="relative z-10 mx-auto flex max-w-6xl items-center justify-between border-b border-white/20 px-6 py-4">
        <span className="text-xs font-semibold uppercase tracking-[0.08em] text-white/70">
          Est. Beverly Hills, CA
        </span>
        <span className="hidden text-xs font-semibold uppercase tracking-[0.08em] text-white/70 sm:block">
          The Daily Grind Edition
        </span>
        <span className="text-xs font-semibold uppercase tracking-[0.08em] text-white/70">
          24/7 Member Access
        </span>
      </div>

      {/* Centered wordmark lockup */}
      <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center px-6 pt-10 pb-8">
        <svg
          viewBox="0 0 48 48"
          className="h-12 w-12"
          aria-hidden="true"
        >
          <rect x="2" y="2" width="44" height="44" rx="8" fill="#e60023" />
          <path
            d="M30 17a8 8 0 1 0 0 14"
            fill="none"
            stroke="#ffffff"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M14 17v14M14 24h8M22 17v14"
            fill="none"
            stroke="#ffffff"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <p className="mt-4 text-center text-sm font-bold uppercase tracking-[0.3em] text-white">
          CrossFit <span className="font-medium text-white/60">Beverly Hills</span>
        </p>
      </div>

      {/* Wide lead image — full-bleed with dark gradient overlay */}
      <div className="relative h-[52vh] min-h-[380px] w-full overflow-hidden md:h-[62vh]">
        <motion.img
          src={heroImg}
          alt="Athletes training on the industrial gym floor at CrossFit Beverly Hills"
          className="h-full w-full object-cover"
          initial={{ scale: 1.06 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.2, ease: EASE_OUT }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to top, rgba(38,38,34,0.92) 0%, rgba(38,38,34,0.35) 45%, rgba(38,38,34,0.15) 100%)',
          }}
        />
        {/* Pill-on-image badge */}
        <div className="absolute left-6 top-6 flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow-[0_4px_12px_rgba(0,0,0,0.15)]">
          <MapPin className="h-4 w-4 text-[#e60023]" aria-hidden="true" />
          <span className="text-xs font-bold text-black">Beverly Hills</span>
        </div>
      </div>

      {/* Headline set BELOW the image — editorial masthead composition */}
      <div className="relative z-10 mx-auto max-w-6xl px-6 pt-14 pb-16 md:pt-20 md:pb-24">
        <motion.p
          className="mb-5 text-xs font-semibold uppercase tracking-[0.08em] text-[#e60023]"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_OUT, delay: 0.1 }}
        >
          No machines. No mirrors. No excuses.
        </motion.p>

        <motion.h1
          className="max-w-4xl text-balance font-['Pin_Sans'] text-4xl font-extrabold leading-[1.05] tracking-[-0.03em] text-white sm:text-5xl md:text-6xl lg:text-7xl"
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE_OUT, delay: 0.2 }}
        >
          Beverly Hills’ Top-Rated CrossFit Gym —{' '}
          <span className="text-[#e60023]">Start Your Free Week</span>
        </motion.h1>

        <motion.p
          className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-white/70 md:text-lg"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_OUT, delay: 0.32 }}
        >
          Coach-led classes, real programming, and a community that shows up.
          Your first week is on us — seven days of unlimited training, no
          commitment, no fine print.
        </motion.p>

        <motion.div
          className="mt-10 flex flex-wrap items-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_OUT, delay: 0.44 }}
        >
          <motion.button
            type="button"
            onClick={() => scrollTo('free-trial')}
            className="inline-flex h-12 items-center gap-2 rounded-2xl bg-[#e60023] px-8 text-sm font-bold text-white transition-colors duration-150 hover:bg-[#cc001f] active:scale-95"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            style={{ touchAction: 'manipulation' }}
          >
            Claim Your Free Week
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </motion.button>

          <motion.button
            type="button"
            onClick={() => scrollTo('wod')}
            className="inline-flex h-12 items-center gap-2 rounded-2xl border border-white/30 bg-transparent px-8 text-sm font-bold text-white transition-colors duration-150 hover:bg-white/10 active:scale-95"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            style={{ touchAction: 'manipulation' }}
          >
            See Today’s WOD
          </motion.button>
        </motion.div>

        {/* Stat strip — numerals with tabular figures */}
        <motion.dl
          className="mt-14 grid max-w-3xl grid-cols-3 gap-6 border-t border-white/15 pt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, ease: EASE_OUT, delay: 0.56 }}
        >
          {[
            { value: '12+', label: 'Years coaching' },
            { value: '40', label: 'Classes weekly' },
            { value: '24/7', label: 'Member access' },
          ].map((stat) => (
            <div key={stat.label}>
              <dt className="order-2 mt-1 text-xs font-semibold uppercase tracking-[0.08em] text-white/60">
                {stat.label}
              </dt>
              <dd className="order-1 font-['Pin_Sans'] text-3xl font-bold tracking-[-0.03em] text-white tabular-nums md:text-4xl">
                {stat.value}
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>

      {/* Scroll cue */}
      <motion.button
        type="button"
        onClick={() => scrollTo('wod')}
        aria-label="Scroll to today’s workout"
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 text-white/60 transition-colors duration-200 hover:text-white md:block"
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        style={{ touchAction: 'manipulation' }}
      >
        <ChevronDown className="h-6 w-6" aria-hidden="true" />
      </motion.button>
    </section>
  );
}
