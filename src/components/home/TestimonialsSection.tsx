import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, BadgeCheck, Play, Star, Video, X } from 'lucide-react';
import { TESTIMONIALS, type TestimonialItem } from '../../data/salonData';
import { SectionHeader } from '../MotionPrimitives';

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(2);
  const [videoModal, setVideoModal] = useState<TestimonialItem | null>(null);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const getOffset = (index: number) => {
    const total = TESTIMONIALS.length;
    let diff = index - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <section id="témoignages" className="relative py-16 sm:py-24 px-5 sm:px-8 lg:px-12 overflow-hidden">
      <div className="max-w-[1440px] mx-auto">
        <SectionHeader
          title="TESTIMONIALS"
          subtitle="Real stories from our clients across Tirana and beyond. Discover why gentlemen trust Arbër Barbershop every week."
        />

        {/* Interactive Coverflow Carousel */}
        <div className="relative mt-14 h-[430px] sm:h-[450px] flex items-center justify-center">
          {/* Previous / Next Flanking Arrow Controls */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous testimonial"
            className="absolute left-2 sm:left-8 lg:left-24 z-30 w-12 h-12 rounded-full bg-[#1F1F1C]/90 border border-white/35 text-white flex items-center justify-center hover:bg-[#D9BC72] hover:text-[#1F1F1C] hover:border-[#D9BC72] transition-all duration-200 shadow-xl cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next testimonial"
            className="absolute right-2 sm:right-8 lg:right-24 z-30 w-12 h-12 rounded-full bg-[#1F1F1C]/90 border border-white/35 text-white flex items-center justify-center hover:bg-[#D9BC72] hover:text-[#1F1F1C] hover:border-[#D9BC72] transition-all duration-200 shadow-xl cursor-pointer"
          >
            <ArrowRight className="w-5 h-5" />
          </button>

          {/* Cards Stage */}
          <div className="relative w-full max-w-[1160px] h-full flex items-center justify-center">
            {TESTIMONIALS.map((item, idx) => {
              const offset = getOffset(idx);
              const isCenter = offset === 0;
              const absOffset = Math.abs(offset);
              const isVisible = absOffset <= 2;

              if (!isVisible) return null;

              const translateX = offset * 290;
              const scale = isCenter ? 1 : absOffset === 1 ? 0.87 : 0.74;
              const opacity = isCenter ? 1 : absOffset === 1 ? 0.62 : 0.28;
              const zIndex = isCenter ? 20 : absOffset === 1 ? 10 : 5;

              return (
                <motion.div
                  key={item.id}
                  onClick={() => setActiveIndex(idx)}
                  animate={{
                    x: translateX,
                    scale,
                    opacity,
                    zIndex,
                  }}
                  transition={{ type: 'spring', stiffness: 260, damping: 28 }}
                  style={{ zIndex }}
                  className={`absolute w-[290px] sm:w-[340px] h-[390px] rounded-[22px] overflow-hidden cursor-pointer shadow-[0_25px_70px_rgba(0,0,0,0.85)] border transition-colors duration-300 ${
                    item.type === 'video'
                      ? 'bg-[#111110] border-white/30 text-white'
                      : isCenter
                      ? 'bg-white border-white text-[#1F1F1C]'
                      : 'bg-[#D9D9D9] border-white/40 text-[#222222]'
                  }`}
                >
                  {item.type === 'video' ? (
                    <div className="relative w-full h-full flex flex-col justify-between p-6">
                      <img
                        src={item.videoPreviewImage || item.avatar}
                        alt={item.clientName}
                        className="absolute inset-0 w-full h-full object-cover brightness-75"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/70" />

                      {/* Top Client Row */}
                      <div className="relative z-10 flex items-start justify-between gap-2">
                        <div className="flex items-center gap-3">
                          <img
                            src={item.avatar}
                            alt={item.clientName}
                            className="w-10 h-10 rounded-full object-cover border border-white/40"
                          />
                          <div>
                            <h3 className="font-bold text-[15px] text-white leading-tight">
                              {item.clientName}
                            </h3>
                            <p className="text-[12px] text-[#D9BC72]">{item.service}</p>
                          </div>
                        </div>
                        <span className="w-8 h-8 rounded-full bg-white/15 backdrop-blur-md flex items-center justify-center text-white">
                          <Video className="w-4 h-4" />
                        </span>
                      </div>

                      {/* Centered Play Button */}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveIndex(idx);
                          setVideoModal(item);
                        }}
                        aria-label={`Play video review by ${item.clientName}`}
                        className="relative z-10 mx-auto w-16 h-16 rounded-full bg-white text-[#1F1F1C] flex items-center justify-center shadow-[0_0_40px_rgba(255,255,255,0.4)] hover:bg-[#D9BC72] hover:scale-110 transition-all cursor-pointer"
                      >
                        <Play className="w-6 h-6 fill-current ml-0.5" />
                      </button>

                      {/* Bottom Stars + Date */}
                      <div className="relative z-10 flex items-center justify-between">
                        <div className="flex items-center gap-1">
                          {Array.from({ length: item.rating }).map((_, s) => (
                            <Star key={s} className="w-4 h-4 fill-[#F5B800] text-[#F5B800]" />
                          ))}
                        </div>
                        <span className="text-[12px] text-white/75">{item.date}</span>
                      </div>
                    </div>
                  ) : (
                    <div className="w-full h-full flex flex-col justify-between p-6">
                      {/* Top Client Row */}
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-3">
                          <img
                            src={item.avatar}
                            alt={item.clientName}
                            className="w-11 h-11 rounded-full object-cover border border-black/15"
                          />
                          <div>
                            <h3 className="font-bold text-[15px] leading-tight">
                              {item.clientName}
                            </h3>
                            <p className="text-[12px] text-[#555555]">{item.service}</p>
                          </div>
                        </div>
                        <BadgeCheck className="w-6 h-6 text-[#D9BC72] shrink-0" />
                      </div>

                      {/* Headline + Review Body */}
                      <div className="my-auto py-4">
                        <h4 className="font-display text-[28px] leading-[0.95] tracking-[-0.02em] text-[#1F1F1C] uppercase">
                          {item.headline}
                        </h4>
                        <p className="mt-3 text-[14px] leading-[1.5] text-[#333333]">
                          “{item.quote}”
                        </p>
                      </div>

                      {/* Bottom Stars + Date */}
                      <div className="flex items-center justify-between pt-3 border-t border-black/10">
                        <div className="flex items-center gap-1">
                          {Array.from({ length: item.rating }).map((_, s) => (
                            <Star key={s} className="w-4 h-4 fill-[#F5B800] text-[#F5B800]" />
                          ))}
                        </div>
                        <span className="text-[12px] font-medium text-[#666666]">{item.date}</span>
                      </div>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Carousel Dot Indicators */}
        <div className="mt-6 flex items-center justify-center gap-2">
          {TESTIMONIALS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`View review ${idx + 1}`}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                idx === activeIndex ? 'w-7 bg-[#D9BC72]' : 'w-2 bg-white/30 hover:bg-white/60'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Video Review Preview Modal */}
      <AnimatePresence>
        {videoModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setVideoModal(null)}
            className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-md flex items-center justify-center p-5"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-[22px] bg-[#1F1F1C] border border-[#D9BC72]/50 overflow-hidden shadow-2xl"
            >
              <div className="relative aspect-[4/3]">
                <img
                  src={videoModal.videoPreviewImage || videoModal.avatar}
                  alt={videoModal.clientName}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent" />
                <button
                  type="button"
                  onClick={() => setVideoModal(null)}
                  className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/70 text-white flex items-center justify-center hover:bg-[#D9BC72] hover:text-[#1F1F1C] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
                <div className="absolute bottom-4 left-5 right-5">
                  <span className="px-2.5 py-1 rounded-full bg-[#D9BC72] text-[#1F1F1C] text-[11px] font-bold uppercase tracking-wider">
                    Verified Video Story • {videoModal.duration}
                  </span>
                  <h3 className="font-display text-3xl text-white mt-2">
                    {videoModal.clientName} — {videoModal.service}
                  </h3>
                </div>
              </div>
              <div className="p-6">
                <p className="text-white/90 text-[15px] leading-relaxed">“{videoModal.quote}”</p>
                <div className="mt-4 flex items-center justify-between text-xs text-white/60">
                  <span>Recorded at Arbër Barbershop, Tirana</span>
                  <span>{videoModal.date}</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
