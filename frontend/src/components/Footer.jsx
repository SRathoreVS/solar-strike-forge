import { MapPin, Clock, Car, Dumbbell, ShowerHead, Wifi, ArrowRight, Phone, Mail } from 'lucide-react';

const FONT_STACK = "'Pin Sans', 'Oswald', 'Bebas Neue', 'Space Mono', Arial, sans-serif";

const FOOTER_LINKS = [
  { label: 'Class Schedule', route: '#schedule' },
  { label: 'Coaches', route: '#coaches' },
  { label: 'Start Free Trial', route: '#free-trial' },
];

const HOURS = [
  { days: 'Monday — Friday', time: '5:00 AM — 10:00 PM' },
  { days: 'Saturday', time: '7:00 AM — 8:00 PM' },
  { days: 'Sunday', time: '8:00 AM — 6:00 PM' },
  { days: 'Members', time: '24/7 key-fob access' },
];

const FACILITY = [
  { icon: Dumbbell, label: '12,000 sq ft of open floor, rigs & platforms' },
  { icon: ShowerHead, label: 'Locker rooms, showers & towel service' },
  { icon: Car, label: 'Free validated parking on-site' },
  { icon: Wifi, label: 'Member lounge with Wi-Fi & recovery zone' },
];

function scrollTo(route) {
  if (!route || !route.startsWith('#')) return;
  const el = document.getElementById(route.slice(1));
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export default function Footer() {
  return (
    <footer
      className="relative w-full text-white"
      style={{ fontFamily: FONT_STACK, backgroundColor: '#262622' }}
    >
      {/* Red top rule — editorial dateline treatment */}
      <div className="h-1 w-full" style={{ backgroundColor: '#e60023' }} />

      <div className="mx-auto max-w-7xl px-6 pt-16 pb-10 md:px-10">
        {/* Big CTA band */}
        <div className="flex flex-col gap-8 border-b pb-12 md:flex-row md:items-end md:justify-between" style={{ borderColor: 'rgba(255,255,255,0.14)' }}>
          <div className="max-w-2xl">
            <p
              className="mb-3 text-xs font-semibold uppercase"
              style={{ letterSpacing: '0.08em', color: 'rgba(255,255,255,0.6)' }}
            >
              Beverly Hills, CA
            </p>
            <h2
              className="text-balance text-4xl font-bold leading-[1.1] md:text-5xl"
              style={{ letterSpacing: '-0.02em' }}
            >
              Your first week is on us. Come lift something heavy.
            </h2>
          </div>
          <button
            type="button"
            onClick={() => scrollTo('#free-trial')}
            className="group inline-flex h-12 shrink-0 items-center gap-2 px-8 text-sm font-bold text-white transition-colors duration-150 active:scale-95"
            style={{ backgroundColor: '#e60023', borderRadius: '16px', touchAction: 'manipulation' }}
            onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#cc001f'; }}
            onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#e60023'; }}
          >
            Start Free Trial
            <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
          </button>
        </div>

        {/* Main columns */}
        <div className="grid grid-cols-1 gap-12 py-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand + location */}
          <div>
            <a
              href="#top"
              onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="flex items-center gap-3"
              aria-label="CrossFit Beverly Hills — back to top"
            >
              {/* Brand mark: icon-plus-wordmark, initials CH */}
              <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true">
                <rect x="1" y="1" width="38" height="38" rx="9" fill="#e60023" />
                {/* barbell glyph */}
                <g stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round">
                  <line x1="9" y1="20" x2="31" y2="20" />
                  <line x1="12" y1="14" x2="12" y2="26" />
                  <line x1="16" y1="16" x2="16" y2="24" />
                  <line x1="28" y1="14" x2="28" y2="26" />
                  <line x1="24" y1="16" x2="24" y2="24" />
                </g>
              </svg>
              <span className="text-lg leading-tight">
                <span className="font-bold">CrossFit</span>{' '}
                <span className="font-normal" style={{ color: 'rgba(255,255,255,0.75)' }}>Beverly Hills</span>
              </span>
            </a>

            <div className="mt-6 space-y-3 text-sm" style={{ color: 'rgba(255,255,255,0.7)' }}>
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" style={{ color: '#e60023' }} />
                <span>
                  9454 Wilshire Blvd, Suite 100<br />
                  Beverly Hills, CA 90210
                </span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0" style={{ color: '#e60023' }} />
                <a href="tel:+13105550194" className="transition-colors duration-200 hover:text-white">
                  (310) 555-0194
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0" style={{ color: '#e60023' }} />
                <a href="mailto:train@crossfitbh.com" className="transition-colors duration-200 hover:text-white">
                  train@crossfitbh.com
                </a>
              </p>
            </div>
          </div>

          {/* Hours */}
          <div>
            <h3
              className="mb-5 flex items-center gap-2 text-xs font-semibold uppercase"
              style={{ letterSpacing: '0.08em', color: 'rgba(255,255,255,0.6)' }}
            >
              <Clock className="h-4 w-4" style={{ color: '#e60023' }} />
              Hours &amp; Access
            </h3>
            <ul className="space-y-0">
              {(HOURS ?? []).map((row) => (
                <li
                  key={row.days}
                  className="flex items-baseline justify-between gap-4 border-b py-2.5 text-sm"
                  style={{ borderColor: 'rgba(255,255,255,0.1)' }}
                >
                  <span style={{ color: 'rgba(255,255,255,0.7)' }}>{row.days}</span>
                  <span className="whitespace-nowrap font-semibold tabular-nums text-white">{row.time}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs leading-relaxed" style={{ color: 'rgba(255,255,255,0.55)' }}>
              24/7 access for all monthly members — your key fob works every day of the year, holidays included.
            </p>
          </div>

          {/* Facility */}
          <div>
            <h3
              className="mb-5 text-xs font-semibold uppercase"
              style={{ letterSpacing: '0.08em', color: 'rgba(255,255,255,0.6)' }}
            >
              The Facility
            </h3>
            <ul className="space-y-4">
              {(FACILITY ?? []).map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.label} className="flex items-start gap-3 text-sm" style={{ color: 'rgba(255,255,255,0.75)' }}>
                    <span
                      className="flex h-8 w-8 shrink-0 items-center justify-center"
                      style={{ backgroundColor: 'rgba(230,0,35,0.14)', borderRadius: '8px' }}
                    >
                      <Icon className="h-4 w-4" style={{ color: '#e60023' }} />
                    </span>
                    <span className="leading-snug pt-1.5">{item.label}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Explore + parking note */}
          <div>
            <h3
              className="mb-5 text-xs font-semibold uppercase"
              style={{ letterSpacing: '0.08em', color: 'rgba(255,255,255,0.6)' }}
            >
              Explore
            </h3>
            <ul className="space-y-1">
              {(FOOTER_LINKS ?? []).map((link) => (
                <li key={link.route}>
                  <button
                    type="button"
                    onClick={() => scrollTo(link.route)}
                    className="group -ml-2 flex items-center gap-1.5 px-2 py-1.5 text-sm font-medium transition-colors duration-200 hover:text-white"
                    style={{ color: 'rgba(255,255,255,0.75)', touchAction: 'manipulation' }}
                  >
                    <span
                      className="h-px w-0 transition-all duration-200 group-hover:w-4"
                      style={{ backgroundColor: '#e60023' }}
                    />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>

            <div
              className="mt-6 p-4 text-xs leading-relaxed"
              style={{ backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: '16px', color: 'rgba(255,255,255,0.65)' }}
            >
              <p className="mb-1 flex items-center gap-1.5 font-semibold text-white">
                <Car className="h-3.5 w-3.5" style={{ color: '#e60023' }} />
                Getting here
              </p>
              Enter the garage from Charleville Blvd — bring your ticket in and we validate. Metro D Line stop is two blocks east.
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col items-start justify-between gap-4 border-t pt-8 text-xs md:flex-row md:items-center"
          style={{ borderColor: 'rgba(255,255,255,0.14)', color: 'rgba(255,255,255,0.5)' }}
        >
          <p>© {new Date().getFullYear()} CrossFit Beverly Hills. All rights reserved.</p>
          <p className="uppercase" style={{ letterSpacing: '0.08em' }}>
            Forging elite fitness in the 90210
          </p>
        </div>
      </div>
    </footer>
  );
}
