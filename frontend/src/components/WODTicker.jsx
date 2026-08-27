import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Flame, Clock, ChevronRight } from 'lucide-react';
import concreteTexture from '../assets/concrete_wall_texture.jpg';

const WODS = [
  { day: 'MON', date: 'Today', name: 'Fran', type: 'For Time', detail: '21-15-9 Thrusters (95/65) + Pull-ups', time: '6 AM · 12 PM · 6 PM', intensity: 'High' },
  { day: 'TUE', date: 'Tomorrow', name: 'Murph Prep', type: 'Hero WOD', detail: '1 Mile Run, 100 Pull-ups, 200 Push-ups, 300 Squats, 1 Mile Run', time: '6 AM · 12 PM · 6 PM', intensity: 'Extreme' },
  { day: 'WED', date: 'Wed', name: 'DT', type: '5 Rounds', detail: '12 Deadlifts, 9 Hang Power Cleans, 6 Push Jerks (155/105)', time: '6 AM · 12 PM · 6 PM', intensity: 'High' },
  { day: 'THU', date: 'Thu', name: 'Annie', type: 'For Time', detail: '50-40-30-20-10 Double-Unders + Sit-ups', time: '6 AM · 12 PM · 6 PM', intensity: 'Medium' },
  { day: 'FRI', date: 'Fri', name: 'Grace', type: 'For Time', detail: '30 Clean & Jerks (135/95)', time: '6 AM · 12 PM · 6 PM', intensity: 'High' },
  { day: 'SAT', date: 'Sat', name: 'Team WOD', type: 'Partner', detail: 'AMRAP 20: Row, Wall Balls, Box Jumps — alternate with partner', time: '8 AM · 10 AM', intensity: 'Medium' },
  { day: 'SUN', date: 'Sun', name: 'Open Gym', type: 'Recovery', detail: 'Mobility, skill work, make up a missed WOD', time: '9 AM – 12 PM', intensity: 'Low' },
];

const intensityColor = {
  Low: 'bg-[#c7f0da] text-[#103c25]',
  Medium: 'bg-[#e5e5e0] text-[#262622]',
  High: 'bg-[#e60023] text-white',
  Extreme: 'bg-[#262622] text-white',
};

export default function WODTicker() {
  const scrollRef = useRef(null);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });

  const scroll = (dir) => {
    if (!scrollRef.current) return;
    const w = scrollRef.current.clientWidth;
    scrollRef.current.scrollBy({ left: dir * w * 0.6, behavior: 'smooth' });
  };

  return (
    <section id="wod" ref={sectionRef} className="relative bg-[#262622] text-white overflow-hidden">
      {/* Concrete texture backdrop */}
      <div className="absolute inset-0 opacity-[0.07] pointer-events-none">
        <img src={concreteTexture} alt="" className="w-full h-full object-cover" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-20 md:py-28">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
          className="flex items-end justify-between mb-10 md:mb-14"
        >
          <div>
            <p className="text-xs font-semibold tracking-[0.08em] uppercase text-[#91918c] mb-2 font-['Pin_Sans']">
              Daily Programming
            </p>
            <h2 className="text-3xl md:text-5xl font-bold tracking-[-0.02em] leading-[1.1] font-['Pin_Sans'] text-balance">
              This Week&rsquo;s WODs
            </h2>
          </div>
          <div className="hidden md:flex gap-2">
            <button
              onClick={() => scroll(-1)}
              aria-label="Scroll left"
              className="w-10 h-10 rounded-full bg-[#33332e] text-white flex items-center justify-center hover:bg-[#e60023] transition-colors duration-150 active:scale-95"
            >
              <ChevronRight size={18} className="rotate-180" />
            </button>
            <button
              onClick={() => scroll(1)}
              aria-label="Scroll right"
              className="w-10 h-10 rounded-full bg-[#33332e] text-white flex items-center justify-center hover:bg-[#e60023] transition-colors duration-150 active:scale-95"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </motion.div>

        {/* Horizontal scroll-snap rail */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1], delay: 0.1 }}
        >
          <div
            ref={scrollRef}
            className="flex gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-4 -mx-6 px-6"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {WODS.map((wod, i) => (
              <motion.article
                key={wod.day}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1], delay: 0.15 + i * 0.06 }}
                whileHover={{ y: -4 }}
                className="snap-start flex-shrink-0 w-[280px] md:w-[320px] bg-[#33332e] rounded-2xl p-6 flex flex-col justify-between border border-[#44443e] hover:border-[#e60023] transition-colors duration-200 cursor-default"
              >
                {/* Day + intensity */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold tracking-[0.08em] uppercase text-[#91918c] font-['Pin_Sans']">
                    {wod.day} · {wod.date}
                  </span>
                  <span className={`text-[10px] font-bold tracking-wide uppercase px-2.5 py-1 rounded-full font-['Pin_Sans'] ${intensityColor[wod.intensity] || intensityColor.Medium}`}>
                    {wod.intensity}
                  </span>
                </div>

                {/* WOD name */}
                <h3 className="text-xl md:text-2xl font-bold tracking-[-0.01em] mb-1 font-['Pin_Sans']">
                  {wod.name}
                </h3>
                <p className="text-sm font-semibold text-[#e60023] mb-3 font-['Pin_Sans']">
                  {wod.type}
                </p>

                {/* Detail */}
                <p className="text-sm text-[#c8c8c1] leading-relaxed mb-5 font-['Pin_Sans']">
                  {wod.detail}
                </p>

                {/* Time */}
                <div className="flex items-center gap-2 text-xs text-[#91918c] font-['Pin_Sans']">
                  <Clock size={14} />
                  <span>{wod.time}</span>
                </div>

                {/* Flame icon for today */}
                {i === 0 && (
                  <div className="mt-4 flex items-center gap-1.5 text-[#e60023]">
                    <Flame size={16} />
                    <span className="text-xs font-bold uppercase tracking-wide font-['Pin_Sans']">Today&rsquo;s WOD</span>
                  </div>
                )}
              </motion.article>
            ))}
          </div>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.4, delay: 0.5 }}
          className="mt-10 md:mt-14 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
        >
          <p className="text-sm text-[#91918c] font-['Pin_Sans'] max-w-md">
            New to CrossFit? Every WOD is scalable. Our coaches will modify movements to match your level.
          </p>
          <a
            href="#free-trial"
            className="inline-flex items-center gap-2 bg-[#e60023] text-white text-sm font-bold px-6 py-3 rounded-2xl hover:bg-[#cc001f] transition-colors duration-150 active:scale-95 font-['Pin_Sans'] whitespace-nowrap"
          >
            Start Free Trial
            <ChevronRight size={16} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
