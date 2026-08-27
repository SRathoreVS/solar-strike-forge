import { useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, ChevronRight, Check } from 'lucide-react';

const SCHEDULE_DAYS = [
  {
    day: 'Monday',
    classes: [
      { time: '05:30', name: 'CrossFit WOD', coach: 'Rico', spots: 4 },
      { time: '06:30', name: 'CrossFit WOD', coach: 'Rico', spots: 6 },
      { time: '07:30', name: 'Olympic Lifting', coach: 'Maya', spots: 8 },
      { time: '12:00', name: 'Lunch Express', coach: 'Dre', spots: 12 },
      { time: '17:30', name: 'CrossFit WOD', coach: 'Maya', spots: 3 },
      { time: '18:30', name: 'CrossFit WOD', coach: 'Dre', spots: 5 },
      { time: '19:30', name: 'Open Gym', coach: '—', spots: 20 },
    ],
  },
  {
    day: 'Tuesday',
    classes: [
      { time: '05:30', name: 'CrossFit WOD', coach: 'Maya', spots: 5 },
      { time: '06:30', name: 'CrossFit WOD', coach: 'Maya', spots: 7 },
      { time: '07:30', name: 'Gymnastics Skills', coach: 'Rico', spots: 10 },
      { time: '12:00', name: 'Lunch Express', coach: 'Dre', spots: 14 },
      { time: '17:30', name: 'CrossFit WOD', coach: 'Rico', spots: 2 },
      { time: '18:30', name: 'CrossFit WOD', coach: 'Maya', spots: 6 },
      { time: '19:30', name: 'Mobility & Recovery', coach: 'Dre', spots: 15 },
    ],
  },
  {
    day: 'Wednesday',
    classes: [
      { time: '05:30', name: 'CrossFit WOD', coach: 'Dre', spots: 6 },
      { time: '06:30', name: 'CrossFit WOD', coach: 'Dre', spots: 8 },
      { time: '07:30', name: 'Olympic Lifting', coach: 'Rico', spots: 9 },
      { time: '12:00', name: 'Lunch Express', coach: 'Maya', spots: 11 },
      { time: '17:30', name: 'CrossFit WOD', coach: 'Dre', spots: 4 },
      { time: '18:30', name: 'CrossFit WOD', coach: 'Rico', spots: 7 },
      { time: '19:30', name: 'Open Gym', coach: '—', spots: 20 },
    ],
  },
  {
    day: 'Thursday',
    classes: [
      { time: '05:30', name: 'CrossFit WOD', coach: 'Maya', spots: 3 },
      { time: '06:30', name: 'CrossFit WOD', coach: 'Maya', spots: 5 },
      { time: '07:30', name: 'Endurance Engine', coach: 'Dre', spots: 12 },
      { time: '12:00', name: 'Lunch Express', coach: 'Rico', spots: 13 },
      { time: '17:30', name: 'CrossFit WOD', coach: 'Maya', spots: 6 },
      { time: '18:30', name: 'CrossFit WOD', coach: 'Dre', spots: 8 },
      { time: '19:30', name: 'Mobility & Recovery', coach: 'Rico', spots: 14 },
    ],
  },
  {
    day: 'Friday',
    classes: [
      { time: '05:30', name: 'CrossFit WOD', coach: 'Rico', spots: 7 },
      { time: '06:30', name: 'CrossFit WOD', coach: 'Rico', spots: 9 },
      { time: '07:30', name: 'Olympic Lifting', coach: 'Maya', spots: 10 },
      { time: '12:00', name: 'Lunch Express', coach: 'Dre', spots: 15 },
      { time: '17:30', name: 'CrossFit WOD', coach: 'Rico', spots: 5 },
      { time: '18:30', name: 'Competition Prep', coach: 'Maya', spots: 8 },
    ],
  },
  {
    day: 'Saturday',
    classes: [
      { time: '08:00', name: 'Community WOD', coach: 'All Coaches', spots: 20 },
      { time: '09:30', name: 'CrossFit WOD', coach: 'Dre', spots: 12 },
      { time: '11:00', name: 'Open Gym', coach: '—', spots: 20 },
    ],
  },
  {
    day: 'Sunday',
    classes: [
      { time: '09:00', name: 'Open Gym', coach: '—', spots: 20 },
      { time: '10:30', name: 'Mobility & Recovery', coach: 'Maya', spots: 16 },
    ],
  },
];

const PRICING_TIERS = [
  {
    name: 'Drop-In',
    price: '$35',
    period: 'per class',
    description: 'Perfect for visitors or trying us out.',
    features: ['Single class access', 'All equipment included', 'Coach-led session', 'No commitment'],
    highlight: false,
  },
  {
    name: 'Unlimited',
    price: '$249',
    period: 'per month',
    description: 'Full access. Train as often as you want.',
    features: [
      'Unlimited classes',
      'Open gym access 24/7',
      'All specialty programs',
      'Monthly body composition scan',
      'Guest pass (1/month)',
    ],
    highlight: true,
  },
  {
    name: '8-Class Pack',
    price: '$199',
    period: 'per month',
    description: 'Structured training with flexibility.',
    features: ['8 classes per month', 'Rollover 2 unused classes', 'All class types', 'Coach check-in monthly'],
    highlight: false,
  },
];

function scrollToFreeTrial() {
  const el = document.getElementById('free-trial');
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export default function ClassScheduleAndPricing() {
  const [activeDay, setActiveDay] = useState(0);
  const day = SCHEDULE_DAYS[activeDay] ?? SCHEDULE_DAYS[0];

  return (
    <section id="schedule" className="w-full bg-[#ffffff] py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Section heading — editorial style */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
          className="mb-16"
        >
          <p className="font-['Pin_Sans'] text-xs font-semibold uppercase tracking-[0.08em] text-[#e60023] mb-3">
            Schedule &amp; Pricing
          </p>
          <h2 className="font-['Pin_Sans'] text-4xl sm:text-5xl font-extrabold tracking-[-0.02em] text-[#000000] text-balance leading-[1.1]">
            Train on Your Terms
          </h2>
          <p className="font-['Pin_Sans'] text-base text-[#33332e] leading-relaxed mt-4 max-w-2xl text-pretty">
            Seven days of programming, three ways to pay. Every class is coach-led, capped for quality, and built around the workout of the day.
          </p>
        </motion.div>

        {/* ---- SCHEDULE ---- */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1], delay: 0.1 }}
        >
          {/* Day tabs — horizontal scroll-snap rail */}
          <div className="flex gap-2 overflow-x-auto pb-4 mb-8 snap-x snap-mandatory scrollbar-none [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {SCHEDULE_DAYS.map((d, i) => (
              <button
                key={d.day}
                onClick={() => setActiveDay(i)}
                className={`snap-start flex-shrink-0 font-['Pin_Sans'] text-sm font-bold px-5 py-2.5 rounded-full transition-colors duration-150 active:scale-95 ${
                  i === activeDay
                    ? 'bg-[#000000] text-[#ffffff]'
                    : 'bg-[#f6f6f3] text-[#33332e] hover:bg-[#e5e5e0]'
                }`}
              >
                {d.day}
              </button>
            ))}
          </div>

          {/* Class rows — editorial numbered rows with hairline rules */}
          <div className="border-t border-[#dadad3]">
            {(day?.classes ?? []).map((cls, idx) => (
              <motion.div
                key={`${day.day}-${cls.time}`}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1], delay: idx * 0.04 }}
                className="flex items-center gap-4 sm:gap-6 py-4 border-b border-[#dadad3] group hover:bg-[#fbfbf9] transition-colors duration-150 px-2 sm:px-4 -mx-2 sm:-mx-4"
              >
                {/* Time */}
                <div className="flex items-center gap-2 w-20 sm:w-24 flex-shrink-0">
                  <Clock className="w-4 h-4 text-[#e60023] flex-shrink-0" />
                  <span className="font-['Pin_Sans'] text-sm sm:text-base font-bold text-[#000000] tabular-nums">
                    {cls.time}
                  </span>
                </div>

                {/* Class name */}
                <div className="flex-1 min-w-0">
                  <p className="font-['Pin_Sans'] text-sm sm:text-base font-semibold text-[#000000] truncate">
                    {cls.name}
                  </p>
                  <p className="font-['Pin_Sans'] text-xs text-[#33332e] mt-0.5">
                    Coach {cls.coach}
                  </p>
                </div>

                {/* Spots remaining */}
                <div className="flex-shrink-0 text-right">
                  <span
                    className={`font-['Pin_Sans'] text-xs font-semibold uppercase tracking-[0.08em] ${
                      cls.spots <= 4 ? 'text-[#e60023]' : 'text-[#33332e]'
                    }`}
                  >
                    {cls.spots <= 4 ? `${cls.spots} left` : `${cls.spots} spots`}
                  </span>
                </div>

                {/* Book arrow */}
                <button
                  onClick={scrollToFreeTrial}
                  aria-label={`Book ${cls.name} at ${cls.time}`}
                  className="flex-shrink-0 w-9 h-9 rounded-full bg-[#f6f6f3] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-150 hover:bg-[#e60023] hover:text-[#ffffff] text-[#000000] active:scale-95"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ---- PRICING ---- */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1], delay: 0.15 }}
          className="mt-24"
        >
          <h3 className="font-['Pin_Sans'] text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#000000] mb-2 text-balance">
            Simple, Honest Pricing
          </h3>
          <p className="font-['Pin_Sans'] text-base text-[#33332e] leading-relaxed mb-12 max-w-xl text-pretty">
            No initiation fees. No contracts. Cancel anytime.
          </p>

          {/* Pricing cards — horizontal scroll-snap rail per layout constraints */}
          <div className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-none [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:overflow-visible lg:grid lg:grid-cols-3 lg:gap-8">
            {PRICING_TIERS.map((tier, i) => (
              <motion.div
                key={tier.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1], delay: i * 0.08 }}
                whileHover={{ y: -4 }}
                className={`snap-start flex-shrink-0 w-[85vw] sm:w-[400px] lg:w-auto rounded-2xl p-8 flex flex-col transition-shadow duration-200 ${
                  tier.highlight
                    ? 'bg-[#262622] text-[#ffffff] shadow-[0_8px_24px_rgba(0,0,0,0.2)]'
                    : 'bg-[#f6f6f3] text-[#000000] shadow-[0_1px_3px_rgba(0,0,0,0.1)] hover:shadow-[0_4px_12px_rgba(0,0,0,0.15)]'
                }`}
              >
                {/* Tier name */}
                <p
                  className={`font-['Pin_Sans'] text-xs font-semibold uppercase tracking-[0.08em] mb-4 ${
                    tier.highlight ? 'text-[#ffffff]/70' : 'text-[#33332e]'
                  }`}
                >
                  {tier.name}
                </p>

                {/* Price */}
                <div className="flex items-baseline gap-2 mb-2">
                  <span
                    className={`font-['Pin_Sans'] text-5xl font-extrabold tracking-[-0.03em] tabular-nums ${
                      tier.highlight ? 'text-[#ffffff]' : 'text-[#000000]'
                    }`}
                  >
                    {tier.price}
                  </span>
                  <span
                    className={`font-['Pin_Sans'] text-sm font-medium ${
                      tier.highlight ? 'text-[#ffffff]/60' : 'text-[#33332e]'
                    }`}
                  >
                    {tier.period}
                  </span>
                </div>

                <p
                  className={`font-['Pin_Sans'] text-sm leading-relaxed mb-6 ${
                    tier.highlight ? 'text-[#ffffff]/70' : 'text-[#33332e]'
                  }`}
                >
                  {tier.description}
                </p>

                {/* Features */}
                <ul className="flex-1 space-y-3 mb-8">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-3">
                      <Check
                        className={`w-4 h-4 mt-0.5 flex-shrink-0 ${
                          tier.highlight ? 'text-[#e60023]' : 'text-[#e60023]'
                        }`}
                      />
                      <span
                        className={`font-['Pin_Sans'] text-sm leading-snug ${
                          tier.highlight ? 'text-[#ffffff]/85' : 'text-[#33332e]'
                        }`}
                      >
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <button
                  onClick={scrollToFreeTrial}
                  className={`w-full font-['Pin_Sans'] text-sm font-bold py-3 px-8 rounded-2xl transition-colors duration-150 active:scale-95 ${
                    tier.highlight
                      ? 'bg-[#e60023] text-[#ffffff] hover:bg-[#cc001f]'
                      : 'bg-transparent border border-[#dadad3] text-[#000000] hover:bg-[#000000]/5'
                  }`}
                >
                  Start Free Week
                </button>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
