import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import BarberPoleIcon from './BarberPoleIcon';
import { QUOLYTECH_INFO, SALON_INFO } from '../data/salonData';

const FOOTER_LINKS = [
  { label: 'Services', to: '/services' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Our Team', to: '/team' },
  { label: 'The Shop', to: '/shop' },
  { label: 'Booking', to: '/booking' },
  { label: 'Contact', to: '/contact' },
];

export default function Footer() {
  return (
    <footer className="w-full bg-black text-white">
      {/* Top Dark Footer Band */}
      <div className="border-t border-white/25">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 py-10 flex flex-col lg:flex-row items-center justify-between gap-8">
          {/* Left Logo Lockup */}
          <Link to="/" className="flex items-center gap-3 group">
            <BarberPoleIcon size={24} />
            <div>
              <span className="font-body font-bold text-[20px] tracking-[-0.04em] text-white group-hover:text-[#D9BC72] transition-colors block leading-none">
                Arbër Barber
              </span>
              <span className="text-[11px] uppercase tracking-[0.2em] text-white/50">
                {SALON_INFO.city}
              </span>
            </div>
          </Link>

          {/* Center Pipe-Separated Navigation */}
          <nav
            className="flex flex-wrap items-center justify-center gap-y-2 text-[15px] font-medium tracking-[-0.02em]"
            aria-label="Footer Navigation"
          >
            {FOOTER_LINKS.map((item, idx) => (
              <span key={item.to} className="inline-flex items-center">
                <Link
                  to={item.to}
                  className="text-white/85 hover:text-[#D9BC72] transition-colors px-3"
                >
                  {item.label}
                </Link>
                {idx < FOOTER_LINKS.length - 1 && (
                  <span className="text-white/30 select-none">|</span>
                )}
              </span>
            ))}
          </nav>

          {/* Right Gold Circular Social Icons */}
          <div className="flex items-center gap-3">
            {[
              {
                name: 'Facebook',
                href: 'https://facebook.com',
                svg: (
                  <path
                    d="M15 3h-3a4 4 0 0 0-4 4v3H5v4h3v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h3V3Z"
                    fill="currentColor"
                  />
                ),
              },
              {
                name: 'Instagram',
                href: SALON_INFO.instagramUrl,
                svg: (
                  <>
                    <rect
                      x="3"
                      y="3"
                      width="18"
                      height="18"
                      rx="5"
                      stroke="currentColor"
                      strokeWidth="2"
                      fill="none"
                    />
                    <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" fill="none" />
                    <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
                  </>
                ),
              },
              {
                name: 'X',
                href: 'https://x.com',
                svg: (
                  <path
                    d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"
                    fill="currentColor"
                  />
                ),
              },
            ].map((social) => (
              <motion.a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                whileHover={{ y: -3, scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                className="w-10 h-10 rounded-full bg-[#D9BC72] text-[#1F1F1C] flex items-center justify-center shadow-[0_6px_18px_rgba(217,188,114,0.28)] hover:bg-white transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
                  {social.svg}
                </svg>
              </motion.a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom White Attribution Strip matching reference + QuolyTech® branding */}
      <div className="bg-white border-t border-[#DDDDDD] text-[#1F1F1C]">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 py-3.5 flex flex-col sm:flex-row items-center justify-center sm:justify-between gap-2 text-[14px]">
          <p className="text-[#666666] font-medium text-center sm:text-left">
            Copyright © {new Date().getFullYear()} {SALON_INFO.displayBrand} — All Rights Reserved
          </p>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-block h-4 w-[1px] bg-[#DDDDDD]" />
            <a
              href={QUOLYTECH_INFO.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 font-inter font-bold tracking-[-0.04em] text-[#1F1F1C] hover:text-[#634334] transition-colors"
            >
              <span className="text-[#666666] font-medium tracking-normal">Made by</span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#0A0A0A] text-white text-[12px] font-bold tracking-[-0.03em] group-hover:bg-[#1F1F1C] transition-colors">
                <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
                <span>&lt;/&gt;</span>
                <span>{QUOLYTECH_INFO.name}</span>
              </span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
