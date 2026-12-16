import { motion } from 'framer-motion';
import { ArrowRight, Scissors } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PORTFOLIO_ITEMS } from '../../data/salonData';
import { ScrollReveal, SectionHeader } from '../MotionPrimitives';
import WatermarkMarquee from '../WatermarkMarquee';

export default function PortfolioSection() {
  const featured = PORTFOLIO_ITEMS.filter((item) => item.featuredOnHome).slice(0, 6);

  return (
    <section id="creative-portfolio" className="relative py-16 sm:py-24 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeader
          title="OUR CREATIONS"
          subtitle="Exceptional fades, scissor tailoring, and razor precision crafted daily in Tirana. Explore our transformations."
          action={
            <Link
              to="/portfolio"
              className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-[10px] border border-white text-white text-[15px] font-medium hover:bg-[#D9BC72] hover:border-[#D9BC72] hover:text-[#1F1F1C] transition-all duration-300"
            >
              <span>See our haircuts</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          }
        />
      </div>

      {/* 3x2 Creations Grid + Diagonal 100% APPROVED Gold Ribbon Overlay */}
      <div className="relative mt-14">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {featured.map((item, idx) => (
              <ScrollReveal key={item.id} delay={idx * 0.06}>
                <Link
                  to="/portfolio"
                  className="group relative block aspect-[4/5] rounded-[20px] overflow-hidden bg-[#1F1F1C] border border-white/25 hover:border-[#D9BC72] transition-colors duration-300"
                >
                  <motion.img
                    src={item.image}
                    alt={item.title}
                    whileHover={{ scale: 1.06 }}
                    transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-2">
                    <div>
                      <span className="text-[11px] uppercase tracking-[0.18em] text-[#D9BC72] font-semibold block">
                        {item.category}
                      </span>
                      <h3 className="font-display text-[26px] leading-none text-white mt-1">
                        {item.title}
                      </h3>
                    </div>
                    <span className="text-[12px] text-white/75 shrink-0">
                      by {item.barber.split(' ')[0]}
                    </span>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* Diagonal Gold Ribbon Ticker running across the center of the grid */}
        <div className="pointer-events-none absolute left-[-6%] right-[-6%] top-1/2 -translate-y-1/2 -rotate-[4deg] z-20">
          <WatermarkMarquee
            text="100% APPROVED"
            Icon={Scissors}
            variant="gold-ribbon"
            speedSeconds={18}
          />
        </div>
      </div>
    </section>
  );
}
