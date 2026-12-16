import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ShoppingBag, X } from 'lucide-react';
import BarberPoleIcon from './BarberPoleIcon';
import { SALON_INFO } from '../data/salonData';
import { useCart } from '../context/CartContext';

const NAV_LINKS = [
  { label: 'Services', to: '/services' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Our Team', to: '/team' },
  { label: 'The Shop', to: '/shop' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { totalItems, openDrawer } = useCart();
  const location = useLocation();
  const isShopRoute = location.pathname.startsWith('/shop');

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-50 h-[85px] w-full transition-colors duration-300 border-b ${
          scrolled
            ? 'bg-black/90 backdrop-blur-md border-[rgba(217,188,115,0.28)]'
            : 'bg-black/85 backdrop-blur-md border-[rgba(217,188,115,0.21)]'
        }`}
      >
        <div className="max-w-[1440px] mx-auto h-full px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-4">
          {/* Left Brand Lockup */}
          <Link to="/" className="flex items-center gap-2.5 group shrink-0">
            <span className="hidden sm:inline-flex transition-transform duration-300 group-hover:scale-105">
              <BarberPoleIcon size={24} />
            </span>
            <span className="font-body font-bold text-[20px] leading-[1.4] tracking-[-0.04em] text-white group-hover:text-[#D9BC72] transition-colors">
              Arbër Barber
            </span>
          </Link>

          {/* Center Navigation Links (Desktop) */}
          <nav className="hidden md:flex items-center gap-7 lg:gap-9" aria-label="Primary Navigation">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `relative text-[16px] font-medium tracking-[-0.02em] transition-colors duration-200 ${
                    isActive ? 'text-[#D9BC72]' : 'text-white hover:text-[#D9BC72]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-underline"
                        className="absolute -bottom-1.5 left-0 right-0 h-[2px] bg-[#D9BC72] rounded-full"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-3 shrink-0">
            {(isShopRoute || totalItems > 0) && (
              <motion.button
                type="button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                onClick={openDrawer}
                aria-label="Open shopping cart"
                className="relative flex items-center justify-center w-10 h-10 rounded-[8px] bg-white text-[#1F1F1C] border border-white hover:bg-[#D9BC72] hover:border-[#D9BC72] transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                {totalItems > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#D9BC72] text-[#1F1F1C] text-[10px] font-bold flex items-center justify-center border border-black">
                    {totalItems}
                  </span>
                )}
              </motion.button>
            )}

            <Link
              to="/booking"
              className="btn-nav-book inline-flex items-center gap-2.5 px-3.5 py-2.5 text-[14px] sm:text-[15px] font-medium text-white hover:border-[#D9BC72] hover:text-[#D9BC72] transition-all duration-200"
            >
              <span>Book Now</span>
              {/* Custom Calendar "12" Icon matching reference */}
              <span className="hidden sm:inline-flex items-center justify-center w-[20px] h-[20px] rounded-[4px] border border-white/80 text-[10px] font-bold leading-none pt-[2px] relative">
                <span className="absolute -top-[3px] left-[4px] w-[2px] h-[4px] bg-white rounded-full" />
                <span className="absolute -top-[3px] right-[4px] w-[2px] h-[4px] bg-white rounded-full" />
                12
              </span>
            </Link>

            {/* Mobile Hamburger Button (2-line clean style) */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex flex-col items-center justify-center w-10 h-10 rounded-[8px] border border-white/25 bg-[#1F1F1C] text-white cursor-pointer"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <span className="flex flex-col gap-1.5 w-5">
                  <span className="h-[1.5px] w-full bg-white rounded-full" />
                  <span className="h-[1.5px] w-3.5 bg-[#D9BC72] rounded-full ml-auto" />
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-[85px] bottom-0 z-40 bg-black/95 backdrop-blur-xl md:hidden flex flex-col justify-between p-6 border-t border-white/10"
          >
            <div className="flex flex-col gap-3 mt-4">
              <Link
                to="/"
                className="font-display text-4xl tracking-tight text-white hover:text-[#D9BC72] py-2 border-b border-white/10"
              >
                HOME ATELIER
              </Link>
              {NAV_LINKS.map((item, idx) => (
                <motion.div
                  key={item.to}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.04 }}
                >
                  <Link
                    to={item.to}
                    className={`block font-display text-4xl tracking-tight py-2 border-b border-white/10 ${
                      location.pathname === item.to ? 'text-[#D9BC72]' : 'text-white'
                    }`}
                  >
                    {item.label.toUpperCase()}
                  </Link>
                </motion.div>
              ))}
              <Link
                to="/booking"
                className="mt-4 w-full py-3.5 rounded-[12px] bg-[#D9BC72] text-[#1F1F1C] font-bold text-center text-base"
              >
                Book an Appointment
              </Link>
            </div>

            <div className="border-t border-white/15 pt-4 text-xs text-white/60 space-y-1">
              <p className="text-[#D9BC72] font-semibold">{SALON_INFO.address}</p>
              <p>
                {SALON_INFO.hours} • {SALON_INFO.phoneDisplay}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
