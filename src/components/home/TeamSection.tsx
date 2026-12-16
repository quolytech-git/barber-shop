import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Instagram, MessageCircle, Share2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { TEAM_MEMBERS } from '../../data/salonData';
import { ScrollReveal, SectionHeader } from '../MotionPrimitives';

export default function TeamSection() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const featured = TEAM_MEMBERS.filter((m) => m.featuredOnHome).slice(0, 3);

  return (
    <section id="team" className="relative py-16 sm:py-24 px-5 sm:px-8 lg:px-12">
      <div className="max-w-[1440px] mx-auto">
        <SectionHeader
          title="MY TEAM"
          subtitle="Behind every razor-sharp fade and sculpted beard stands a master Albanian barber devoted to craft, discipline, and effortless precision."
          action={
            <Link
              to="/team"
              className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-[10px] border border-white text-white text-[15px] font-medium hover:bg-[#D9BC72] hover:border-[#D9BC72] hover:text-[#1F1F1C] transition-all duration-300"
            >
              <span>Meet all barbers</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          }
        />

        {/* 3-Column Monochrome Portraits with Tilted White Hover Cards */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {featured.map((member, idx) => {
            const isOpen = activeId === member.id;
            return (
              <ScrollReveal key={member.id} delay={idx * 0.1}>
                <div
                  onMouseEnter={() => setActiveId(member.id)}
                  onMouseLeave={() => setActiveId(null)}
                  onClick={() => setActiveId(isOpen ? null : member.id)}
                  className="group relative aspect-[3/4] rounded-[20px] overflow-hidden bg-black border border-white/15 cursor-pointer"
                >
                  {/* Monochrome Studio Portrait */}
                  <img
                    src={member.image}
                    alt={`${member.name} — ${member.role}`}
                    className="w-full h-full object-cover object-top grayscale contrast-125 brightness-90 group-hover:scale-105 group-hover:brightness-100 transition-all duration-700"
                  />

                  {/* Subtle dark gradient fade at bottom into pure black */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

                  {/* Minimal subtle name hint when at rest */}
                  <div
                    className={`absolute bottom-5 left-5 right-5 flex items-center justify-between transition-opacity duration-300 ${
                      isOpen ? 'opacity-0' : 'opacity-100 group-hover:opacity-0'
                    }`}
                  >
                    <span className="font-display text-[32px] leading-none text-white/85">
                      {member.name}
                    </span>
                    <span className="text-[11px] uppercase tracking-[0.2em] text-[#D9BC72]">
                      Hover Info
                    </span>
                  </div>

                  {/* Signature Tilted White Popover Card on Hover */}
                  <motion.div
                    initial={false}
                    animate={
                      isOpen
                        ? { opacity: 1, y: 0, rotate: -3, scale: 1 }
                        : { opacity: 0, y: 24, rotate: 0, scale: 0.94 }
                    }
                    transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                    className="absolute bottom-5 left-5 right-5 rounded-[16px] bg-white text-[#222222] font-geist p-5 shadow-[0_24px_60px_rgba(0,0,0,0.9)] pointer-events-auto"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-[20px] font-bold tracking-[-0.02em] text-[#222222] leading-tight">
                          {member.name}
                        </h3>
                        <p className="text-[14px] font-medium text-[#555555] mt-0.5">
                          {member.role}
                        </p>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#D9BC72]/25 text-[#1F1F1C] text-[11px] font-bold">
                        {member.experience}
                      </span>
                    </div>

                    <p className="text-[13px] text-[#444444] mt-2 line-clamp-2">
                      {member.specialty}
                    </p>

                    {/* 3 Dark Circular Social Icons */}
                    <div className="mt-4 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <a
                          href={member.socials.instagram}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          aria-label={`${member.name} Instagram`}
                          className="w-8 h-8 rounded-full bg-[#1F1F1C] text-white flex items-center justify-center hover:bg-[#D9BC72] hover:text-[#1F1F1C] transition-colors"
                        >
                          <Instagram className="w-3.5 h-3.5" />
                        </a>
                        <a
                          href={member.socials.tiktok}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          aria-label={`${member.name} TikTok`}
                          className="w-8 h-8 rounded-full bg-[#1F1F1C] text-white flex items-center justify-center hover:bg-[#D9BC72] hover:text-[#1F1F1C] transition-colors"
                        >
                          <Share2 className="w-3.5 h-3.5" />
                        </a>
                        <a
                          href={member.socials.whatsapp}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          aria-label={`${member.name} WhatsApp`}
                          className="w-8 h-8 rounded-full bg-[#1F1F1C] text-white flex items-center justify-center hover:bg-[#D9BC72] hover:text-[#1F1F1C] transition-colors"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                        </a>
                      </div>

                      <Link
                        to={`/booking?barber=${member.id}`}
                        onClick={(e) => e.stopPropagation()}
                        className="text-[12px] font-bold uppercase tracking-wider text-[#1F1F1C] underline hover:text-[#634334]"
                      >
                        Book →
                      </Link>
                    </div>
                  </motion.div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
