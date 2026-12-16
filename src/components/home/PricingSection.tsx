import { motion } from 'framer-motion';
import { Bookmark, Check, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PRICING_TIERS } from '../../data/salonData';
import { ScrollReveal, SectionHeader } from '../MotionPrimitives';

export default function PricingSection() {
  return (
    <section id="pricing-barbershop" className="relative py-16 sm:py-24 px-5 sm:px-8 lg:px-12">
      <div className="max-w-[1440px] mx-auto">
        <SectionHeader
          title="OUR PRICING"
          subtitle="Transparent atelier pricing tailored for every style — from classic Tirana fades to the full Royal Black Dandy experience."
        />

        {/* 4-Column Pricing Grid */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 lg:gap-7">
          {PRICING_TIERS.map((tier, idx) => {
            const isGold = Boolean(tier.isFeatured);
            return (
              <ScrollReveal key={tier.id} delay={idx * 0.08}>
                <motion.div
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className={`relative h-full rounded-[22px] p-7 flex flex-col justify-between transition-shadow duration-300 ${
                    isGold
                      ? 'bg-[#D9BC72] text-[#1F1F1C] shadow-[0_24px_70px_rgba(217,188,114,0.28)]'
                      : 'bg-[#1F1F1C]/90 text-white border border-white/35 hover:border-[#D9BC72]/70'
                  }`}
                >
                  <div>
                    {/* Top Row + Featured Bookmark Badge */}
                    <div className="flex items-start justify-between gap-3">
                      <h3
                        className={`font-display leading-[0.84] tracking-[-0.06em] uppercase ${
                          isGold
                            ? 'text-[42px] sm:text-[44px] text-[#1F1F1C]'
                            : 'text-[44px] sm:text-[48px] text-[#D9BC72]'
                        }`}
                      >
                        {tier.title}
                      </h3>
                      {isGold && (
                        <span className="w-10 h-10 rounded-full bg-[#1F1F1C] text-[#D9BC72] flex items-center justify-center shrink-0">
                          <Bookmark className="w-4 h-4 fill-current" />
                        </span>
                      )}
                    </div>

                    <div
                      className={`my-5 h-[1px] w-full ${
                        isGold ? 'bg-[#1F1F1C]/20' : 'bg-white/20'
                      }`}
                    />

                    {/* 5 Checklist Features */}
                    <ul className="space-y-3">
                      {tier.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5 text-[14px] leading-[1.4]">
                          {isGold ? (
                            <CheckCircle2 className="w-4 h-4 text-[#166534] shrink-0 mt-0.5" />
                          ) : (
                            <Check className="w-4 h-4 text-[#D9BC72] shrink-0 mt-0.5" />
                          )}
                          <span className={isGold ? 'text-[#1F1F1C] font-medium' : 'text-[#C7C3C3]'}>
                            {feat}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <div
                      className={`my-6 h-[1px] w-full ${
                        isGold ? 'bg-[#1F1F1C]/20' : 'bg-white/20'
                      }`}
                    />
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`font-display text-[36px] leading-[1.1] tracking-[0.01em] ${
                          isGold ? 'text-[#1F1F1C]' : 'text-white'
                        }`}
                      >
                        {tier.price}
                      </span>

                      <Link
                        to={`/booking?tier=${tier.id}`}
                        className={`px-4 py-2 rounded-[10px] text-[13px] font-bold transition-colors ${
                          isGold
                            ? 'bg-[#1F1F1C] text-white hover:bg-black'
                            : 'bg-white/10 text-white border border-white/25 hover:bg-[#D9BC72] hover:text-[#1F1F1C] hover:border-[#D9BC72]'
                        }`}
                      >
                        Reserve →
                      </Link>
                    </div>
                  </div>
                </motion.div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
