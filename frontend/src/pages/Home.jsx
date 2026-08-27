import { motion } from 'framer-motion';
import Seo from '../components/Seo';
import Header from '../components/Header';
import HeroGymFloor from '../components/HeroGymFloor';
import WODTicker from '../components/WODTicker';
import EventCalendar from '../components/EventCalendar';
import PhotoGallery from '../components/PhotoGallery';
import ClassScheduleAndPricing from '../components/ClassScheduleAndPricing';
import CoachProfiles from '../components/CoachProfiles';
import FreeTrialForm from '../components/FreeTrialForm';
import Footer from '../components/Footer';
import leadImg from '../assets/industrial_gym_floor_crossfit.jpg';

const FONT = "'Pin Sans', 'Oswald', 'Bebas Neue', 'Space Mono', Arial, sans-serif";

export default function Home() {
  const today = new Date();
  const dateline = today
    .toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })
    .toUpperCase();

  return (
    <div style={{ fontFamily: FONT }} className="bg-white text-black">
      <Seo
        title="Crossfit Hub — Beverly Hills Top-Rated CrossFit Gym"
        description="Join Crossfit Hub in Beverly Hills. Start your free week, train with certified coaches, and join a raw, industrial-strength CrossFit community."
        canonical="https://crossfit-hub-digital.preview.imagine.bo/"
      />

      <Header />

      {/* OPENING MOVE — Masthead: centered wordmark + dateline rule above wide lead image, headline below */}
      <section className="relative pt-28 md:pt-36 pb-0 bg-white">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
            className="flex items-center justify-center gap-3"
          >
            <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true">
              <rect x="1" y="1" width="38" height="38" rx="8" fill="#e60023" />
              <text x="20" y="27" textAnchor="middle" fontSize="17" fontWeight="800" fill="#ffffff" fontFamily={FONT}>
                CH
              </text>
            </svg>
            <span
              className="uppercase tracking-[-0.02em] font-extrabold text-3xl md:text-5xl"
              style={{ fontFamily: FONT }}
            >
              Crossfit&nbsp;Hub
            </span>
          </motion.div>

          <div className="mt-6 flex items-center justify-center gap-4">
            <span className="h-px flex-1 bg-black/70 max-w-[120px]" />
            <span className="uppercase text-xs md:text-sm font-semibold tracking-[0.2em] text-[#33332e]">
              {dateline} — Beverly Hills, CA
            </span>
            <span className="h-px flex-1 bg-black/70 max-w-[120px]" />
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="relative mt-10 md:mt-14 w-full"
        >
          <div className="relative w-full h-[46vh] md:h-[62vh] overflow-hidden">
            <img
              src={leadImg}
              alt="Industrial CrossFit gym floor in Beverly Hills"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
          className="text-balance text-center uppercase font-extrabold tracking-[-0.03em] leading-[0.95] px-6 py-14 md:py-20"
          style={{ fontFamily: FONT, fontSize: 'clamp(2.5rem, 7vw, 5.5rem)' }}
        >
          Beverly Hills&rsquo; Top&#8209;Rated<br />
          <span style={{ color: '#e60023' }}>CrossFit Gym</span>
        </motion.h1>
        <p className="text-center text-lg md:text-xl text-[#33332e] max-w-2xl mx-auto -mt-8 pb-16 px-6 leading-relaxed">
          Start your free week. Concrete floors, steel plates, and a coaching staff that actually watches your form.
        </p>
      </section>

      <section id="hero">
        <HeroGymFloor />
      </section>

      <section id="wod">
        <WODTicker />
      </section>

      <section id="events">
        <EventCalendar />
      </section>

      <section id="gallery">
        <PhotoGallery />
      </section>

      <section id="schedule">
        <ClassScheduleAndPricing />
      </section>

      <section id="coaches">
        <CoachProfiles />
      </section>

      <section id="free-trial">
        <FreeTrialForm />
      </section>

      <Footer />
    </div>
  );
}
