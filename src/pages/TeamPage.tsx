import { motion } from 'framer-motion';
import { Award, Calendar, Instagram, MessageCircle, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { TEAM_MEMBERS } from '../data/salonData';
import { ScrollReveal, SectionHeader } from '../components/MotionPrimitives';

export default function TeamPage() {
  return (
    <main className="min-h-screen bg-black text-white pt-12 pb-24">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="text-center mb-4">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#D9BC72]/45 bg-[#1F1F1C] text-[#D9BC72] text-[12px] font-bold uppercase tracking-[0.22em]">
            <Award className="w-3.5 h-3.5" />
            TIRANA MASTER BARBERS
          </span>
        </div>

        <SectionHeader
          title="OUR TEAM"
          subtitle="Four Albanian grooming artisans combining Mediterranean hospitality, Milanese tailoring, and razor-sharp precision."
        />

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {TEAM_MEMBERS.map((member, idx) => (
            <ScrollReveal key={member.id} delay={idx * 0.08}>
              <motion.div
                whileHover={{ y: -5 }}
                className="group rounded-[24px] bg-[#141413] border border-white/25 overflow-hidden grid grid-cols-1 sm:grid-cols-12 hover:border-[#D9BC72] transition-colors"
              >
                {/* Portrait Column */}
                <div className="sm:col-span-5 relative aspect-[3/4] sm:aspect-auto overflow-hidden bg-black">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover object-top grayscale contrast-125 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-[#D9BC72] text-[#1F1F1C] text-[11px] font-bold">
                    {member.experience} Exp.
                  </span>
                </div>

                {/* Details Column */}
                <div className="sm:col-span-7 p-6 sm:p-7 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h2 className="font-display text-[38px] leading-[0.88] text-[#D9BC72]">
                          {member.name}
                        </h2>
                        <p className="text-xs uppercase tracking-[0.18em] text-white/60 mt-1">
                          {member.role}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/10 text-xs font-bold text-[#D9BC72]">
                        <Star className="w-3.5 h-3.5 fill-current" />
                        {member.rating.toFixed(1)}
                      </span>
                    </div>

                    <p className="mt-4 text-sm text-white/80 leading-relaxed">{member.bio}</p>

                    <div className="mt-4 p-3 rounded-[12px] bg-[#1F1F1C] border border-white/10">
                      <span className="text-[11px] uppercase tracking-wider text-[#D9BC72] font-bold block">
                        Signature Craft
                      </span>
                      <span className="text-xs text-white/85">{member.specialty}</span>
                    </div>

                    {/* Today's Open Chairs */}
                    <div className="mt-4">
                      <span className="text-[11px] uppercase tracking-wider text-white/50 flex items-center gap-1.5 mb-2">
                        <Calendar className="w-3.5 h-3.5 text-[#D9BC72]" />
                        Next Available Today
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {member.availability.map((slot) => (
                          <Link
                            key={slot}
                            to={`/booking?barber=${member.id}&slot=${encodeURIComponent(slot)}`}
                            className="px-2.5 py-1 rounded-[7px] bg-black border border-white/20 text-[12px] text-white/85 hover:bg-[#D9BC72] hover:text-[#1F1F1C] hover:border-[#D9BC72] transition-colors"
                          >
                            {slot}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <a
                        href={member.socials.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${member.name} Instagram`}
                        className="w-9 h-9 rounded-full bg-[#1F1F1C] border border-white/20 flex items-center justify-center hover:bg-[#D9BC72] hover:text-[#1F1F1C] transition-colors"
                      >
                        <Instagram className="w-4 h-4" />
                      </a>
                      <a
                        href={member.socials.whatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${member.name} WhatsApp`}
                        className="w-9 h-9 rounded-full bg-[#1F1F1C] border border-white/20 flex items-center justify-center hover:bg-[#D9BC72] hover:text-[#1F1F1C] transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                      </a>
                    </div>

                    <Link
                      to={`/booking?barber=${member.id}`}
                      className="px-4 py-2 rounded-[10px] bg-[#D9BC72] text-[#1F1F1C] font-bold text-xs uppercase tracking-wider hover:bg-white transition-colors"
                    >
                      Book {member.name.split(' ')[0]} →
                    </Link>
                  </div>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </main>
  );
}
