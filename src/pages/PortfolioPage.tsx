import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Camera, Heart, Instagram, MoveHorizontal, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PORTFOLIO_ITEMS, type PortfolioItem } from '../data/salonData';
import { ScrollReveal, SectionHeader } from '../components/MotionPrimitives';

const CATEGORIES = ['All', 'Skin Fade', 'Beard Sculpt', 'Classic Cut', 'Texture & Braids'] as const;

export default function PortfolioPage() {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>('All');
  const [sliderPos, setSliderPos] = useState(52);
  const [lightboxItem, setLightboxItem] = useState<PortfolioItem | null>(null);

  const items =
    filter === 'All'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === filter);

  return (
    <main className="min-h-screen bg-black text-white pt-12 pb-24">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header Badge matching original /portfolio ("BARBER GALERIE") */}
        <div className="text-center mb-4">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#D9BC72]/45 bg-[#1F1F1C] text-[#D9BC72] text-[12px] font-bold uppercase tracking-[0.22em]">
            <Camera className="w-3.5 h-3.5" />
            BARBER GALERIE • TIRANA
          </span>
        </div>

        <SectionHeader
          title="MY PORTFOLIO"
          subtitle="Exceptional haircuts to elevate your presence. Explore our creations in photography, showcasing over 10 years of Albanian barber craftsmanship."
        />

        {/* Interactive Before / After Transformation Comparison Slider */}
        <ScrollReveal className="mt-12 max-w-[920px] mx-auto">
          <div className="rounded-[22px] bg-[#141413] border border-white/25 p-5 sm:p-7">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
              <div>
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#D9BC72] font-bold">
                  INTERACTIVE TRANSFORMATION
                </span>
                <h2 className="font-display text-[32px] leading-none text-white mt-0.5">
                  DRAG TO COMPARE: BEFORE &amp; AFTER FADE
                </h2>
              </div>
              <span className="text-xs text-white/60">Crafted by Arbër Hoxha</span>
            </div>

            <div className="relative w-full aspect-[16/10] rounded-[16px] overflow-hidden select-none border border-white/20">
              {/* After Image (Full Background) */}
              <img
                src="/images/hero-portrait.jpg"
                alt="After Skin Fade and Beard Sculpt"
                className="w-full h-full object-cover"
              />
              <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-[#D9BC72] text-[#1F1F1C] text-[11px] font-bold tracking-wider">
                AFTER • FINISHED
              </span>

              {/* Before Image Clipped */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
              >
                <img
                  src="/images/portfolio-4.jpg"
                  alt="Before Trim"
                  className="w-full h-full object-cover grayscale brightness-75"
                />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/80 text-white border border-white/25 text-[11px] font-bold tracking-wider">
                  BEFORE • RAW
                </span>
              </div>

              {/* Divider Line + Handle */}
              <div
                className="absolute top-0 bottom-0 w-[2px] bg-[#D9BC72] shadow-[0_0_20px_rgba(217,188,114,0.9)] pointer-events-none"
                style={{ left: `${sliderPos}%` }}
              >
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#D9BC72] text-[#1F1F1C] flex items-center justify-center shadow-xl">
                  <MoveHorizontal className="w-5 h-5" />
                </div>
              </div>

              {/* Accessible Range Input Overlay */}
              <input
                type="range"
                min={8}
                max={92}
                value={sliderPos}
                onChange={(e) => setSliderPos(Number(e.target.value))}
                aria-label="Before and after comparison slider"
                className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
              />
            </div>
          </div>
        </ScrollReveal>

        {/* Category Filter Tabs */}
        <div className="mt-14 flex flex-wrap items-center justify-center gap-2.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`px-5 py-2 rounded-full text-[14px] font-medium border transition-all cursor-pointer ${
                filter === cat
                  ? 'bg-[#D9BC72] text-[#1F1F1C] border-[#D9BC72] font-bold'
                  : 'bg-[#1F1F1C] text-white/80 border-white/20 hover:border-[#D9BC72]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* 3-Column Photo Grid */}
        <motion.div layout className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          <AnimatePresence>
            {items.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                onClick={() => setLightboxItem(item)}
                className="group relative aspect-[4/5] rounded-[20px] overflow-hidden bg-[#1F1F1C] border border-white/20 cursor-pointer hover:border-[#D9BC72] transition-colors"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/15 to-transparent" />

                {/* Top Instagram Pill matching original portfolio grid */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/20 text-[11px] text-white">
                    <Instagram className="w-3 h-3 text-[#D9BC72]" />
                    {item.instagramHandle}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/70 text-[11px] text-[#D9BC72] font-semibold">
                    <Heart className="w-3 h-3 fill-current" />
                    {item.likes}
                  </span>
                </div>

                <div className="absolute bottom-4 left-4 right-4">
                  <span className="text-[11px] uppercase tracking-[0.18em] text-[#D9BC72] font-bold">
                    {item.category} • {item.duration}
                  </span>
                  <h3 className="font-display text-[28px] leading-none text-white mt-1">
                    {item.title}
                  </h3>
                  <p className="text-xs text-white/65 mt-1">Barber: {item.barber}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-[100] bg-black/88 backdrop-blur-md flex items-center justify-center p-5"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl rounded-[22px] bg-[#141413] border border-[#D9BC72]/45 overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-2"
            >
              <img
                src={lightboxItem.image}
                alt={lightboxItem.title}
                className="w-full h-80 md:h-full object-cover"
              />
              <div className="p-6 sm:p-7 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <span className="text-xs uppercase tracking-[0.2em] text-[#D9BC72] font-bold">
                      {lightboxItem.category}
                    </span>
                    <button
                      type="button"
                      onClick={() => setLightboxItem(null)}
                      className="w-8 h-8 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-[#D9BC72] hover:text-[#1F1F1C] cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <h3 className="font-display text-4xl leading-none text-white mt-3">
                    {lightboxItem.title}
                  </h3>
                  <p className="text-sm text-white/75 mt-3">
                    Sculpted by master barber <strong className="text-white">{lightboxItem.barber}</strong> in Tirana ({lightboxItem.duration}).
                  </p>
                </div>

                <Link
                  to="/booking"
                  onClick={() => setLightboxItem(null)}
                  className="mt-6 w-full py-3 rounded-[10px] bg-[#D9BC72] text-[#1F1F1C] font-bold text-sm text-center hover:bg-white transition-colors"
                >
                  Book This Look →
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
