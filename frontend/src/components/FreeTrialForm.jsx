import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Check, ChevronDown } from 'lucide-react';
import textureImg from '../assets/concrete_wall_texture.jpg';

const FONT = "'Oswald', 'Bebas Neue', 'Space Mono', Arial, sans-serif";

const GOALS = [
  'Build strength',
  'Lose weight',
  'Learn CrossFit fundamentals',
  'Compete',
  'Just get moving',
];

const TIMES = ['Early morning (5–8 AM)', 'Midday', 'Evening (5–9 PM)', 'Weekends'];

const EASE_OUT = [0.23, 1, 0.32, 1];

const inputBase =
  'w-full bg-[#262622] border border-[#3a3a35] text-white placeholder-[#91918c] px-4 py-3.5 text-base outline-none transition-colors duration-150 focus:border-[#e60023] focus:bg-[#2c2c28]';

function FieldLabel({ children }) {
  return (
    <label
      className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#c8c8c1] mb-2"
      style={{ fontFamily: FONT }}
    >
      {children}
    </label>
  );
}

export default function FreeTrialForm() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    goal: '',
    time: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const set = (key) => (e) => {
    const value = e?.target ? e.target.value : e;
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const validate = () => {
    const er = {};
    if (!form.name.trim()) er.name = 'Tell us your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      er.email = 'Enter a valid email address.';
    if (form.phone.trim() && !/^[+\d][\d\s().-]{6,}$/.test(form.phone.trim()))
      er.phone = 'Enter a valid phone number.';
    if (!form.goal) er.goal = 'Pick the goal closest to yours.';
    if (!form.time) er.time = 'Pick a preferred time.';
    return er;
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const er = validate();
    if (Object.keys(er).length > 0) {
      setErrors(er);
      return;
    }
    // Frontend-only for now — wired to the backend once it is deployed.
    setSubmitted(true);
  };

  return (
    <section id="free-trial" className="relative overflow-hidden bg-[#1a1a17]">
      {/* Concrete texture backdrop */}
      <div className="absolute inset-0" aria-hidden="true">
        <img
          src={textureImg}
          alt=""
          className="h-full w-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a17] via-[#1a1a17]/85 to-[#1a1a17]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-6 py-24 md:py-32">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          {/* Left — editorial pitch */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, ease: EASE_OUT }}
          >
            <p
              className="text-xs font-semibold uppercase tracking-[0.2em] text-[#e60023] mb-5"
              style={{ fontFamily: FONT }}
            >
              Free Week Trial
            </p>
            <h2
              className="text-4xl md:text-5xl font-bold text-white leading-[1.05] tracking-tight text-balance"
              style={{ fontFamily: FONT }}
            >
              Seven days. Every class. Zero commitment.
            </h2>
            <p
              className="mt-6 max-w-md text-base leading-relaxed text-[#c8c8c1] text-pretty"
              style={{ fontFamily: FONT }}
            >
              Train on the floor in Beverly Hills for a full week — coached
              sessions, open gym, and the community that keeps you coming back.
              No card required.
            </p>

            <ul className="mt-10 space-y-0 border-t border-[#3a3a35]">
              {[
                'Unlimited coached classes for 7 days',
                'One-on-one intro session with a coach',
                'Full access to open gym hours',
              ].map((item, i) => (
                <li
                  key={item}
                  className="flex items-center gap-4 border-b border-[#3a3a35] py-4"
                >
                  <span
                    className="text-sm font-bold tabular-nums text-[#e60023]"
                    style={{ fontFamily: FONT }}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="flex items-center gap-3 text-sm text-[#e5e5e0]" style={{ fontFamily: FONT }}>
                    <Check className="h-4 w-4 shrink-0 text-[#e60023]" strokeWidth={3} />
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Right — the form */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, ease: EASE_OUT, delay: 0.08 }}
            className="relative"
          >
            <div className="border border-[#3a3a35] bg-[#1f1f1c] p-7 shadow-[0_8px_24px_rgba(0,0,0,0.4)] md:p-9">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.25, ease: EASE_OUT }}
                    className="flex min-h-[420px] flex-col items-center justify-center text-center"
                  >
                    <div className="flex h-16 w-16 items-center justify-center bg-[#e60023]">
                      <Check className="h-8 w-8 text-white" strokeWidth={3} />
                    </div>
                    <h3
                      className="mt-7 text-2xl font-bold text-white tracking-tight"
                      style={{ fontFamily: FONT }}
                    >
                      You’re in, {form.name.trim().split(' ')[0] || 'athlete'}.
                    </h3>
                    <p
                      className="mt-4 max-w-xs text-sm leading-relaxed text-[#c8c8c1]"
                      style={{ fontFamily: FONT }}
                    >
                      Your free week request is locked in. We’ll reach out at{' '}
                      <span className="font-semibold text-white">{form.email}</span>{' '}
                      within 24 hours to book your first session.
                    </p>
                    <p
                      className="mt-8 text-xs uppercase tracking-[0.15em] text-[#91918c]"
                      style={{ fontFamily: FONT }}
                    >
                      Beverly Hills · 24/7 member access
                    </p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, transition: { duration: 0.15 } }}
                    onSubmit={onSubmit}
                    noValidate
                    className="space-y-5"
                  >
                    <h3
                      className="text-xl font-bold text-white tracking-tight"
                      style={{ fontFamily: FONT }}
                    >
                      Claim your free week
                    </h3>

                    <div>
                      <FieldLabel>Full name</FieldLabel>
                      <input
                        type="text"
                        value={form.name}
                        onChange={set('name')}
                        placeholder="Alex Rivera"
                        className={inputBase}
                        style={{ fontFamily: FONT }}
                        autoComplete="name"
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-[#ff4d4d]" style={{ fontFamily: FONT }}>
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <FieldLabel>Email</FieldLabel>
                      <input
                        type="email"
                        value={form.email}
                        onChange={set('email')}
                        placeholder="you@example.com"
                        className={inputBase}
                        style={{ fontFamily: FONT }}
                        autoComplete="email"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-[#ff4d4d]" style={{ fontFamily: FONT }}>
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <FieldLabel>Phone (optional)</FieldLabel>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={set('phone')}
                        placeholder="(310) 555-0123"
                        className={inputBase}
                        style={{ fontFamily: FONT }}
                        autoComplete="tel"
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-[#ff4d4d]" style={{ fontFamily: FONT }}>
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <FieldLabel>Primary goal</FieldLabel>
                        <div className="relative">
                          <select
                            value={form.goal}
                            onChange={set('goal')}
                            className={`${inputBase} appearance-none pr-10 ${form.goal ? '' : 'text-[#91918c]'}`}
                            style={{ fontFamily: FONT }}
                          >
                            <option value="" disabled>
                              Select…
                            </option>
                            {GOALS.map((g) => (
                              <option key={g} value={g}>
                                {g}
                              </option>
                            ))}
                          </select>
                          <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#91918c]" />
                        </div>
                        {errors.goal && (
                          <p className="mt-1.5 text-xs text-[#ff4d4d]" style={{ fontFamily: FONT }}>
                            {errors.goal}
                          </p>
                        )}
                      </div>
                      <div>
                        <FieldLabel>Preferred time</FieldLabel>
                        <div className="relative">
                          <select
                            value={form.time}
                            onChange={set('time')}
                            className={`${inputBase} appearance-none pr-10 ${form.time ? '' : 'text-[#91918c]'}`}
                            style={{ fontFamily: FONT }}
                          >
                            <option value="" disabled>
                              Select…
                            </option>
                            {TIMES.map((t) => (
                              <option key={t} value={t}>
                                {t}
                              </option>
                            ))}
                          </select>
                          <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#91918c]" />
                        </div>
                        {errors.time && (
                          <p className="mt-1.5 text-xs text-[#ff4d4d]" style={{ fontFamily: FONT }}>
                            {errors.time}
                          </p>
                        )}
                      </div>
                    </div>

                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      className="group flex w-full items-center justify-center gap-2 bg-[#e60023] px-8 py-4 text-sm font-bold uppercase tracking-[0.1em] text-white transition-colors duration-150 hover:bg-[#cc001f] active:bg-[#b3001c]"
                      style={{ fontFamily: FONT, touchAction: 'manipulation' }}
                    >
                      Start my free week
                      <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
                    </motion.button>

                    <p
                      className="text-center text-xs leading-relaxed text-[#91918c]"
                      style={{ fontFamily: FONT }}
                    >
                      No credit card. No contract. Just show up ready to work.
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
