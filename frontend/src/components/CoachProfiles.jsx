import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Award, ChevronLeft, ChevronRight } from 'lucide-react';
import coachPortrait from '../assets/gym_coach_portrait.jpg';
import trainingAction from '../assets/crossfit_training_action.jpg';
import groupClass from '../assets/group_fitness_class.jpg';
import barbellRack from '../assets/gym_barbell_rack.jpg';

const COACHES = [
  {
    id: '01',
    name: 'Marcus “Tank” Riley',
    role: 'Head Coach & Founder',
    certs: ['CF-L3', 'USAW L2', 'CSCS'],
    years: 14,
    specialty: 'Olympic Lifting',
    bio: 'Former collegiate linebacker turned barbell obsessive. Marcus has coached 40+ athletes to regional qualifiers and still PRs his clean every birthday.',
    image: coachPortrait,
  },
  {
    id: '02',
    name: 'Dana Whitfield',
    role: 'Strength & Conditioning',
    certs: ['CF-L2', 'NASM-PES'],
    years: 9,
    specialty: 'Gymnastics & Skill Work',
    bio: 'Ex-gymnast who can still strict muscle-up on demand. Dana runs the skills clinics and believes every athlete is one drill away from a breakthrough.',
    image: trainingAction,
  },
  {
    id: '03',
    name: 'Eddie Okafor',
    role: 'Endurance & Engine',
    certs: ['CF-L2', 'Pose Running'],
    years: 8,
    specialty: 'Aerobic Capacity',
    bio: 'Ultra-runner and rowing fiend. Eddie programs the long grind, fixes your run form, and will absolutely out-burpee you at 6 a.m.',
    image: groupClass,
  },
  {
    id: '04',
    name: 'Sofia Marchetti',
    role: 'On-Ramp & Nutrition',
    certs: ['CF-L2', 'Precision Nutrition L1'],
    years: 7,
    specialty: 'Foundations & Habits',
    bio: 'Sofia takes brand-new athletes from “I can’t” to their first pull-up. She runs On-Ramp and the nutrition accountability program.',
    image: barbellRack,
  },
];

const EASE_OUT = [0.23, 1, 0.32, 1];

export default function CoachProfiles() {
  const railRef = useRef(null);
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: '-80px' });

  const scrollByCard = (dir) => {
    const rail = railRef.current;
    if (!rail) return;
    const card = rail.querySelector('[data-coach-card]');
    const step = card ? card.getBoundingClientRect().width + 24 : 360;
    rail.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  return (
    <section
      id="coaches"
      ref={sectionRef}
      className="relative w-full bg-[#262622] py-24 text-white"
    >
      <div className="mx-auto max-w-7xl px-6">
        {/* Editorial header row */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.45, ease: EASE_OUT }}
          className="mb-4 flex items-end justify-between gap-6 border-b border-white/15 pb-6"
        >
          <div>
            <p className="mb-3 font-['Pin_Sans'] text-xs font-semibold uppercase tracking-[0.08em] text-[#e60023]">
              The Coaching Staff
            </p>
            <h2 className="text-balance font-['Pin_Sans'] text-4xl font-bold leading-[1.1] tracking-[-0.02em] sm:text-5xl">
              Certified. Battle-Tested.{' '}
              <span className="text-white/60">In Your Corner.</span>
            </h2>
          </div>
          <div className="hidden shrink-0 items-center gap-3 sm:flex">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label="Scroll coaches left"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white transition-colors duration-150 hover:bg-white/10 active:scale-95"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label="Scroll coaches right"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white transition-colors duration-150 hover:bg-white/10 active:scale-95"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </motion.div>

        {/* Stat strip */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.45, ease: EASE_OUT, delay: 0.08 }}
          className="mb-12 grid grid-cols-3 divide-x divide-white/10 border-b border-white/15"
        >
          {[
            { n: '38', label: 'Combined Years Coaching' },
            { n: '11', label: 'Active Certifications' },
            { n: '900+', label: 'Athletes Coached' },
          ].map((s) => (
            <div key={s.label} className="px-4 py-6 first:pl-0">
              <div className="font-['Pin_Sans'] text-4xl font-bold tabular-nums tracking-[-0.03em] text-[#e60023] sm:text-5xl">
                {s.n}
              </div>
              <div className="mt-1 font-['Pin_Sans'] text-xs font-medium uppercase tracking-[0.08em] text-white/60">
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Horizontal scroll-snap rail */}
      <div
        ref={railRef}
        className="flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <div className="shrink-0 basis-[max(0px,calc((100vw-80rem)/2))]" aria-hidden="true" />
        {(COACHES ?? []).map((coach, i) => (
          <motion.article
            key={coach.id}
            data-coach-card
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.45, ease: EASE_OUT, delay: 0.12 + i * 0.06 }}
            className="group w-[320px] shrink-0 snap-start overflow-hidden rounded-2xl bg-[#1c1c19] shadow-[0_8px_24px_rgba(0,0,0,0.2)] transition-transform duration-200 hover:-translate-y-1 sm:w-[360px]"
          >
            <div className="relative h-72 overflow-hidden">
              <img
                src={coach.image}
                alt={`${coach.name}, ${coach.role}`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1c1c19] via-transparent to-transparent" />
              <span className="absolute left-4 top-4 rounded-full bg-[#e60023] px-3 py-1.5 font-['Pin_Sans'] text-xs font-bold uppercase tracking-[0.08em] text-white">
                {coach.specialty}
              </span>
              <span className="absolute bottom-3 right-4 font-['Pin_Sans'] text-5xl font-bold tabular-nums tracking-[-0.03em] text-white/25">
                {coach.id}
              </span>
            </div>

            <div className="p-6">
              <h3 className="font-['Pin_Sans'] text-xl font-bold leading-tight tracking-[-0.01em]">
                {coach.name}
              </h3>
              <p className="mt-1 font-['Pin_Sans'] text-sm font-semibold uppercase tracking-[0.08em] text-[#e60023]">
                {coach.role}
              </p>

              <p className="mt-4 line-clamp-3 font-['Pin_Sans'] text-sm leading-relaxed text-white/70">
                {coach.bio}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-white/10 pt-4">
                {(coach.certs ?? []).map((cert) => (
                  <span
                    key={cert}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-3 py-1 font-['Pin_Sans'] text-xs font-semibold uppercase tracking-[0.08em] text-white/80"
                  >
                    <Award className="h-3 w-3 text-[#e60023]" />
                    {cert}
                  </span>
                ))}
                <span className="ml-auto font-['Pin_Sans'] text-xs font-medium tabular-nums text-white/50">
                  {coach.years}&nbsp;yrs
                </span>
              </div>
            </div>
          </motion.article>
        ))}
        <div className="shrink-0 basis-6" aria-hidden="true" />
      </div>

      {/* Mobile arrows */}
      <div className="mt-6 flex items-center justify-center gap-3 sm:hidden">
        <button
          type="button"
          onClick={() => scrollByCard(-1)}
          aria-label="Scroll coaches left"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white transition-colors duration-150 hover:bg-white/10 active:scale-95"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={() => scrollByCard(1)}
          aria-label="Scroll coaches right"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white transition-colors duration-150 hover:bg-white/10 active:scale-95"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </section>
  );
}
