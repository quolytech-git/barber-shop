import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { HERO_PILLS, SALON_INFO } from '../../data/salonData';
import { MagneticWrapper } from '../MotionPrimitives';

export default function HeroSection() {
  return (
    <section className="relative w-full min-h-[calc(100vh-85px)] bg-black overflow-hidden pt-6 sm:pt-10 pb-16 sm:pb-24 flex flex-col justify-center">
      {/* Subtle radial warm gold ambient aura behind portrait */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[520px] rounded-full opacity-25 blur-[130px]"
        style={{ background: 'radial-gradient(circle, #D9BC72 0%, transparent 70%)' }}
      />

      <div className="relative max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12">
        {/* Giant Background Display H1 matching 270px Bebas Neue gold */}
        <motion.div
          initial={{ opacity: 0, y: 34, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-0 text-center select-none pointer-events-none mb-[-34px] sm:mb-[-72px] lg:mb-[-118px]"
        >
          <h1 className="font-display display-features text-[78px] sm:text-[150px] md:text-[196px] xl:text-[252px] leading-[0.88] tracking-[-0.06em] text-[#D9BC72] uppercase whitespace-nowrap">
            {SALON_INFO.brandName}
          </h1>
        </motion.div>

        {/* Three-Column Layered Composition */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-end gap-10 lg:gap-6">
          {/* Left Column Overlay: Subtitle + Gold CTA + Client Trust */}
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.75, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 order-2 lg:order-1 flex flex-col items-start lg:pb-8"
          >
            <p className="text-[18px] sm:text-[19px] leading-[1.25] text-white/95 max-w-[360px]">
              <strong className="font-bold text-white">An expert men’s grooming atelier</strong> in
              Tirana that sharpens your style and transforms you into{' '}
              <strong className="font-bold text-white">your sharpest self.</strong>
            </p>

            <div className="mt-6">
              <MagneticWrapper>
                <a
                  href="#réservation-barbershop"
                  className="btn-gold-glow inline-flex items-center justify-center px-7 py-3.5 rounded-[14px] font-bold italic text-[16px] tracking-[-0.01em] transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98]"
                >
                  Book an Appointment
                </a>
              </MagneticWrapper>
            </div>

            {/* Client Trust Avatar + Arrow + 5 Gold Stars */}
            <a
              href="#témoignages"
              className="mt-8 inline-flex items-center gap-3.5 group"
            >
              <div className="relative flex items-center">
                <img
                  src="/images/hero-card-client.jpg"
                  alt="Verified Tirana Client"
                  className="w-12 h-12 rounded-full object-cover border border-white/40 shadow-lg"
                />
                <span className="-ml-3 w-11 h-11 rounded-full bg-[#1F1F1C] border border-white/60 flex items-center justify-center text-white group-hover:bg-[#D9BC72] group-hover:text-[#1F1F1C] group-hover:border-[#D9BC72] transition-all duration-300">
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
              <div>
                <p className="text-[14px] font-medium text-white/90 group-hover:text-[#D9BC72] transition-colors">
                  They trust us to take care of them
                </p>
                <div className="flex items-center gap-1 mt-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-3.5 h-3.5 fill-[#D9BC72] text-[#D9BC72]"
                    />
                  ))}
                  <span className="ml-1.5 text-[12px] text-white/60 font-medium">
                    4.98 / 5.0
                  </span>
                </div>
              </div>
            </a>
          </motion.div>

          {/* Center Hero Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 order-1 lg:order-2 flex justify-center"
          >
            <div className="relative w-full max-w-[390px] sm:max-w-[430px] aspect-[3/4] rounded-[20px] overflow-hidden border border-[rgba(217,188,114,0.38)] shadow-[0_30px_90px_rgba(0,0,0,0.85)] group">
              <motion.img
                src="/images/hero-portrait.jpg"
                alt="Master barber sculpting a skin fade and beard at Arbër Barbershop"
                whileHover={{ scale: 1.04 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="w-full h-full object-cover"
              />
              {/* Subtle vignette + Tirana signature corner tag */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/15" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-white/80">
                <span className="px-2.5 py-1 rounded-full bg-black/65 backdrop-blur-md border border-white/15">
                  Tirana • Myslym Shyri
                </span>
                <span className="px-2.5 py-1 rounded-full bg-[#D9BC72]/90 text-[#1F1F1C] font-bold">
                  Est. 2016
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Column Overlay: Floating Glassmorphic Card + 2x2 Services Pills */}
          <motion.div
            initial={{ opacity: 0, x: 28 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.75, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 order-3 flex flex-col items-start lg:items-end lg:pb-8 gap-8"
          >
            {/* Floating Glass Card ("Haircut + Beard 25€ 100% Approved") */}
            <motion.a
              href="#pricing-barbershop"
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              whileHover={{ scale: 1.03 }}
              className="glass-hero-card rounded-[16px] p-3.5 w-full max-w-[248px] flex items-center justify-between gap-3 group"
            >
              <div className="flex flex-col justify-between h-full">
                <div>
                  <span className="text-[13px] font-medium text-white/85 block leading-tight">
                    Haircut + Beard
                  </span>
                  <span className="font-display text-[38px] leading-none text-[#D9BC72] block mt-1">
                    25€
                  </span>
                </div>
                <div className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-semibold text-white/90">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#D9BC72]" />
                  <span>100% Approved</span>
                </div>
              </div>

              <div className="w-[82px] h-[112px] rounded-[12px] overflow-hidden border border-white/25 shrink-0">
                <img
                  src="/images/hero-card-client.jpg"
                  alt="Haircut and Beard Result"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </motion.a>

            {/* Our Services 2x2 Pill Tag Grid */}
            <div className="w-full max-w-[260px] lg:text-right">
              <p className="text-[14px] font-bold tracking-[-0.01em] text-[#D9BC72] mb-3">
                Our Services:
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                {HERO_PILLS.map((pill) => (
                  <Link
                    key={pill}
                    to="/services"
                    className="px-3.5 py-2 rounded-full border border-white/25 bg-[#1F1F1C]/65 text-white/90 text-[13px] font-medium text-center hover:border-[#D9BC72] hover:text-[#D9BC72] hover:bg-[#1F1F1C] transition-all duration-200"
                  >
                    {pill}
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
