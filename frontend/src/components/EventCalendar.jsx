import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Calendar, Check, ChevronRight, Clock, MapPin, Users } from 'lucide-react';

const CATEGORIES = ['All', 'Competition', 'Community', 'Seminar', 'Social'];

const EVENTS = [
  {
    id: 'ev-01',
    day: '07',
    month: 'JUN',
    weekday: 'Saturday',
    time: '9:00 AM – 12:00 PM',
    title: 'BH Throwdown: In-House Partner Comp',
    category: 'Competition',
    location: 'Main Floor',
    spots: 24,
    blurb:
      'Two-person teams, three scored workouts, one barbell each. All divisions welcome — scaled and Rx brackets run side by side.',
  },
  {
    id: 'ev-02',
    day: '14',
    month: 'JUN',
    weekday: 'Saturday',
    time: '10:30 AM – 12:00 PM',
    title: 'Olympic Lifting Clinic: Snatch Fundamentals',
    category: 'Seminar',
    location: 'Platform Bay',
    spots: 12,
    blurb:
      'Ninety minutes on positions, pulls and footwork with Coach Ramirez. Bring lifting shoes and a notebook — video review included.',
  },
  {
    id: 'ev-03',
    day: '21',
    month: 'JUN',
    weekday: 'Saturday',
    time: '8:00 AM – 10:00 AM',
    title: 'Murph Prep: Community Long Grinder',
    category: 'Community',
    location: 'Main Floor',
    spots: 40,
    blurb:
      'A paced volume builder open to every member. Partitioned reps, team options, and coffee on the patio after the last pull-up.',
  },
  {
    id: 'ev-04',
    day: '28',
    month: 'JUN',
    weekday: 'Saturday',
    time: '6:00 PM – 9:00 PM',
    title: 'Rooftop Social & Member BBQ',
    category: 'Social',
    location: 'Rooftop Deck',
    spots: 60,
    blurb:
      'No barbells, no clock. Burgers, recovery drinks and the quarterly member awards. Bring a friend — guests train free all weekend.',
  },
  {
    id: 'ev-05',
    day: '05',
    month: 'JUL',
    weekday: 'Saturday',
    time: '9:00 AM – 11:00 AM',
    title: 'Gymnastics Skills: Bar Muscle-Up Progressions',
    category: 'Seminar',
    location: 'Rig Station',
    spots: 10,
    blurb:
      'Hollow-to-arch mechanics, turnover drills and banded transitions. Capped at ten athletes so everyone gets bar time.',
  },
  {
    id: 'ev-06',
    day: '12',
    month: 'JUL',
    weekday: 'Saturday',
    time: '7:00 AM – 9:00 AM',
    title: 'Run Club: Beverly Hills Loop',
    category: 'Community',
    location: 'Meet at Front Desk',
    spots: 30,
    blurb:
      'A social 5K through the flats, all paces welcome, finishing back at the box for mobility and cold brew.',
  },
];

const CATEGORY_STYLES = {
  Competition: 'bg-[#e60023] text-white',
  Community: 'bg-[#262622] text-white',
  Seminar: 'bg-[#f6f6f3] text-[#262622] border border-[#dadad3]',
  Social: 'bg-[#f6f6f3] text-[#262622] border border-[#dadad3]',
};

export default function EventCalendar() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [rsvps, setRsvps] = useState({});

  const filteredEvents = useMemo(() => {
    if (activeCategory === 'All') return EVENTS;
    return EVENTS.filter((event) => event.category === activeCategory);
  }, [activeCategory]);

  const toggleRsvp = (id) => {
    setRsvps((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="events" className="relative bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
          className="mb-14"
        >
          <div className="flex items-center gap-3">
            <span className="h-[2px] w-10 bg-[#e60023]" aria-hidden="true" />
            <span className="font-['Pin_Sans'] text-xs font-semibold uppercase tracking-[0.08em] text-[#62625b]">
              Community Calendar
            </span>
          </div>
          <div className="mt-5 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <h2 className="max-w-xl text-balance font-['Pin_Sans'] text-4xl font-bold leading-[1.15] tracking-[-0.8px] text-black sm:text-5xl">
              More than a workout. It’s a scene.
            </h2>
            <p className="max-w-sm text-pretty font-['Pin_Sans'] text-base leading-relaxed text-[#33332e]">
              Comps, clinics, run clubs and rooftop nights — the box stays loud
              long after the clock stops. Save your spot at the front desk.
            </p>
          </div>
        </motion.div>

        {/* Filter chips */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1], delay: 0.05 }}
          className="mb-10 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter events by category"
        >
          {CATEGORIES.map((category) => {
            const isActive = category === activeCategory;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-4 py-2 font-['Pin_Sans'] text-sm font-bold leading-none transition-colors duration-150 active:scale-95 ${
                  isActive
                    ? 'bg-black text-white'
                    : 'bg-[#f6f6f3] text-black hover:bg-[#e5e5e0]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </motion.div>

        {/* Editorial numbered rows separated by hairline rules */}
        <div className="border-t border-[#dadad3]">
          {filteredEvents.map((event, index) => {
            const isGoing = Boolean(rsvps[event.id]);
            const spotsLeft = event.spots - (isGoing ? 1 : 0);
            return (
              <motion.article
                key={event.id}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: 0.4,
                  ease: [0.23, 1, 0.32, 1],
                  delay: Math.min(index, 5) * 0.06,
                }}
                className="group border-b border-[#dadad3] py-8 transition-colors duration-200 hover:bg-[#fbfbf9]"
              >
                <div className="flex flex-col gap-6 md:flex-row md:items-start md:gap-10">
                  {/* Date block */}
                  <div className="flex items-start gap-5 md:w-44 md:shrink-0">
                    <span
                      className="font-['Pin_Sans'] text-sm font-semibold tabular-nums text-[#91918c]"
                      aria-hidden="true"
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <div className="font-['Pin_Sans'] text-5xl font-bold leading-none tracking-[-0.03em] text-black tabular-nums">
                        {event.day}
                      </div>
                      <div className="mt-2 font-['Pin_Sans'] text-xs font-semibold uppercase tracking-[0.08em] text-[#e60023]">
                        {event.month} · {event.weekday}
                      </div>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-3">
                      <span
                        className={`rounded-full px-3 py-1 font-['Pin_Sans'] text-xs font-bold leading-none ${
                          CATEGORY_STYLES[event.category] ?? CATEGORY_STYLES.Seminar
                        }`}
                      >
                        {event.category}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-['Pin_Sans'] text-xs font-medium text-[#62625b]">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        {event.time}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-['Pin_Sans'] text-xs font-medium text-[#62625b]">
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                        {event.location}
                      </span>
                    </div>
                    <h3 className="mt-3 text-balance font-['Pin_Sans'] text-xl font-bold leading-snug tracking-[-0.01em] text-black sm:text-2xl">
                      {event.title}
                    </h3>
                    <p className="mt-2 max-w-2xl text-pretty font-['Pin_Sans'] text-base leading-relaxed text-[#33332e]">
                      {event.blurb}
                    </p>
                    <div className="mt-3 inline-flex items-center gap-1.5 font-['Pin_Sans'] text-xs font-semibold uppercase tracking-[0.08em] text-[#62625b]">
                      <Users className="h-3.5 w-3.5" aria-hidden="true" />
                      {spotsLeft} of {event.spots} spots open
                    </div>
                  </div>

                  {/* RSVP action — pure local UI state, no network call */}
                  <div className="flex shrink-0 items-center md:self-center">
                    <button
                      type="button"
                      onClick={() => toggleRsvp(event.id)}
                      aria-pressed={isGoing}
                      className={`inline-flex h-10 items-center gap-2 rounded-2xl px-5 font-['Pin_Sans'] text-sm font-bold leading-none transition-colors duration-150 active:scale-95 ${
                        isGoing
                          ? 'bg-[#262622] text-white hover:bg-black'
                          : 'bg-[#e60023] text-white hover:bg-[#cc001f]'
                      }`}
                    >
                      {isGoing ? (
                        <>
                          <Check className="h-4 w-4" aria-hidden="true" />
                          You’re in
                        </>
                      ) : (
                        <>
                          <Calendar className="h-4 w-4" aria-hidden="true" />
                          Count me in
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Footer strip of the section */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
          className="mt-10 flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center"
        >
          <p className="font-['Pin_Sans'] text-sm leading-relaxed text-[#62625b]">
            Every event is free for members. Guests train free on event weekends —
            bring a friend and we’ll take care of the rest.
          </p>
          <a
            href="#free-trial"
            className="group/cta inline-flex items-center gap-2 font-['Pin_Sans'] text-base font-semibold text-[#e60023] transition-colors duration-150 hover:text-[#cc001f]"
          >
            Start with a free week
            <ArrowRight
              className="h-4 w-4 transition-transform duration-150 group-hover/cta:translate-x-1"
              aria-hidden="true"
            />
          </a>
        </motion.div>

        {/* Subtle scroll hint for long lists */}
        {filteredEvents.length > 4 && (
          <div className="mt-6 flex items-center gap-2 font-['Pin_Sans'] text-xs font-medium uppercase tracking-[0.08em] text-[#91918c]">
            <ChevronRight className="h-3.5 w-3.5 rotate-90" aria-hidden="true" />
            {filteredEvents.length} events this season
          </div>
        )}
      </div>
    </section>
  );
}
