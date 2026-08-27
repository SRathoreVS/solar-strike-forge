import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'WOD', route: '#wod' },
  { label: 'Events', route: '#events' },
  { label: 'Community', route: '#gallery' },
  { label: 'Coaches', route: '#coaches' },
  { label: 'Schedule', route: '#schedule' },
];

const PRIMARY_CTA = { label: 'Free Trial', route: '#free-trial' };

function scrollToHash(hash) {
  const el = document.querySelector(hash);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function BrandMark() {
  return (
    <svg
      width="2.25rem"
      height="2.25rem"
      viewBox="0 0 36 36"
      aria-hidden="true"
      className="shrink-0"
    >
      {/* Industrial plate */}
      <rect x="1" y="1" width="34" height="34" fill="#262622" stroke="#e60023" strokeWidth="2" />
      {/* Barbell glyph */}
      <rect x="6" y="16.5" width="24" height="3" fill="#ffffff" />
      <rect x="8" y="11" width="3.5" height="14" fill="#e60023" />
      <rect x="24.5" y="11" width="3.5" height="14" fill="#e60023" />
      <rect x="4.5" y="13" width="2.5" height="10" fill="#dadad3" />
      <rect x="29" y="13" width="2.5" height="10" fill="#dadad3" />
    </svg>
  );
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (e, route) => {
    e.preventDefault();
    setOpen(false);
    scrollToHash(route);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b transition-colors duration-200 ${
        scrolled
          ? 'bg-[#262622] border-[#e60023]'
          : 'bg-[#262622]/95 border-[#3a3a35]'
      }`}
    >
      {/* Top dateline rule */}
      <div className="h-1 w-full bg-[#e60023]" />

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        {/* Brand lockup */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            setOpen(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-3"
          aria-label="CrossFit Beverly Hills — back to top"
        >
          <BrandMark />
          <span className="font-['Pin_Sans'] leading-none">
            <span className="block text-[15px] font-extrabold uppercase tracking-[0.08em] text-white">
              CrossFit
            </span>
            <span className="block text-[11px] font-semibold uppercase tracking-[0.22em] text-[#e60023]">
              Beverly Hills
            </span>
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.route}
              href={link.route}
              onClick={(e) => handleNav(e, link.route)}
              className="group relative font-['Pin_Sans'] text-[13px] font-semibold uppercase tracking-[0.12em] text-[#dadad3] transition-colors duration-200 hover:text-white"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-[#e60023] transition-[width] duration-200 ease-out group-hover:w-full" />
            </a>
          ))}
          <a
            href={PRIMARY_CTA.route}
            onClick={(e) => handleNav(e, PRIMARY_CTA.route)}
            className="font-['Pin_Sans'] rounded-none bg-[#e60023] px-6 py-2.5 text-[13px] font-bold uppercase tracking-[0.12em] text-white shadow-[0_4px_12px_rgba(0,0,0,0.15)] transition-colors duration-150 hover:bg-[#cc001f] active:scale-95"
          >
            {PRIMARY_CTA.label}
          </a>
        </nav>

        {/* Mobile hamburger */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="flex h-10 w-10 items-center justify-center border border-[#3a3a35] text-white transition-colors duration-150 hover:border-[#e60023] hover:text-[#e60023] lg:hidden"
        >
          {open ? <X size={20} strokeWidth={2.5} /> : <Menu size={20} strokeWidth={2.5} />}
        </button>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.32, 0, 0.67, 0] }}
            className="overflow-hidden border-t border-[#3a3a35] bg-[#262622] lg:hidden"
            aria-label="Mobile"
          >
            <div className="flex flex-col px-4 py-4 sm:px-6">
              {NAV_LINKS.map((link, i) => (
                <a
                  key={link.route}
                  href={link.route}
                  onClick={(e) => handleNav(e, link.route)}
                  className={`font-['Pin_Sans'] py-3 text-sm font-semibold uppercase tracking-[0.14em] text-[#dadad3] transition-colors duration-150 hover:text-[#e60023] ${
                    i > 0 ? 'border-t border-[#3a3a35]' : ''
                  }`}
                >
                  {link.label}
                </a>
              ))}
              <a
                href={PRIMARY_CTA.route}
                onClick={(e) => handleNav(e, PRIMARY_CTA.route)}
                className="font-['Pin_Sans'] mt-4 bg-[#e60023] px-6 py-3 text-center text-sm font-bold uppercase tracking-[0.14em] text-white transition-colors duration-150 hover:bg-[#cc001f] active:scale-95"
              >
                {PRIMARY_CTA.label}
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
