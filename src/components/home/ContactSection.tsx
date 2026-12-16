import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SALON_INFO } from '../../data/salonData';
import { ScrollReveal, SectionHeader } from '../MotionPrimitives';

export default function ContactSection() {
  const cards = [
    {
      icon: Phone,
      title: 'PHONE:',
      detail: SALON_INFO.phoneDisplay,
      href: SALON_INFO.phoneHref,
    },
    {
      icon: MapPin,
      title: 'ARBËR BARBERSHOP',
      detail: SALON_INFO.address,
      href: '/contact',
    },
    {
      icon: Clock,
      title: 'HOURS',
      detail: `${SALON_INFO.hours} • ${SALON_INFO.sundayHours}`,
      href: '/booking',
    },
    {
      icon: Mail,
      title: 'EMAIL',
      detail: SALON_INFO.email,
      href: `mailto:${SALON_INFO.email}`,
    },
  ];

  return (
    <section id="contact" className="relative py-16 sm:py-24 px-5 sm:px-8 lg:px-12">
      <div className="max-w-[1160px] mx-auto">
        <SectionHeader
          title="WHERE TO FIND US?"
          subtitle={`All the information about ${SALON_INFO.displayBrand} in the heart of Tirana.`}
        />

        {/* 2x2 Dark Info Container matching reference */}
        <ScrollReveal className="mt-14">
          <div className="rounded-[24px] bg-[#141413] border border-white/25 p-7 sm:p-10 shadow-[0_25px_80px_rgba(0,0,0,0.8)]">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-10">
              {cards.map((item) => {
                const Icon = item.icon;
                const isInternal = item.href.startsWith('/');
                const content = (
                  <div className="flex items-start gap-4 group">
                    <span className="w-12 h-12 rounded-full bg-[#D9BC72] text-[#1F1F1C] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                      <Icon className="w-5 h-5" />
                    </span>
                    <div>
                      <h3 className="font-display text-[32px] leading-[1.15] tracking-[-0.04em] text-white group-hover:text-[#D9BC72] transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-[15px] text-white/80 font-medium mt-0.5">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                );

                return isInternal ? (
                  <Link key={item.title} to={item.href}>
                    {content}
                  </Link>
                ) : (
                  <a key={item.title} href={item.href}>
                    {content}
                  </a>
                );
              })}
            </div>
          </div>
        </ScrollReveal>

        {/* WE ARE HERE ! Gold Heading + Tirana Map Embed */}
        <ScrollReveal delay={0.12} className="mt-12 text-center">
          <h3 className="font-display text-[38px] sm:text-[44px] leading-[1.1] tracking-[-0.04em] text-[#D9BC72]">
            WE ARE HERE !
          </h3>
          <div className="mt-5 rounded-[22px] overflow-hidden border border-white/25 bg-[#1F1F1C] h-[340px] sm:h-[400px] shadow-2xl">
            <iframe
              title="Arbër Barbershop Tirana Map"
              src={SALON_INFO.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full border-0 grayscale contrast-115 invert-[0.9] hue-rotate-180"
            />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
