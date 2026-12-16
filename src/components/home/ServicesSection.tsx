import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { HOME_SERVICES } from '../../data/salonData';
import { ScrollReveal, SectionHeader } from '../MotionPrimitives';

export default function ServicesSection() {
  return (
    <section id="service-barbershop" className="relative py-16 sm:py-24 px-5 sm:px-8 lg:px-12">
      <div className="max-w-[1440px] mx-auto">
        <SectionHeader
          title="MY SERVICES"
          subtitle="Our team of passionate Albanian barbers is committed to understanding your style and unique expectations, working closely with you to sharpen them through our signature rituals."
          action={
            <Link
              to="/services"
              className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-[10px] border border-white text-white text-[15px] font-medium hover:bg-[#D9BC72] hover:border-[#D9BC72] hover:text-[#1F1F1C] transition-all duration-300"
            >
              <span>Our services</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          }
        />

        {/* 3-Column Dark Service Cards with Tilted Photo Collages */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8">
          {HOME_SERVICES.map((service, idx) => (
            <ScrollReveal key={service.id} delay={idx * 0.1}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="group relative h-full rounded-[22px] bg-[#1F1F1C]/85 border border-white/33 p-7 sm:p-8 flex flex-col justify-between overflow-hidden hover:border-[#D9BC72]/70 transition-colors duration-300"
              >
                {/* Header Row: Service #1 + Circular 01 Badge */}
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-display text-[46px] sm:text-[50px] leading-[0.82] tracking-[-0.06em] text-[#D9BC72] uppercase">
                      {service.title}
                    </h3>
                    <span className="w-11 h-11 rounded-full border border-white/30 bg-black/50 flex items-center justify-center font-display text-[22px] text-white group-hover:bg-[#D9BC72] group-hover:text-[#1F1F1C] group-hover:border-[#D9BC72] transition-colors duration-300 shrink-0">
                      {service.number}
                    </span>
                  </div>

                  <p className="mt-4 text-[15px] sm:text-[16px] leading-[1.45] text-white/85">
                    {service.description}
                  </p>
                </div>

                {/* Tilted / Overlapping Photo Showcase matching reference */}
                <div className="relative mt-8 h-[230px] sm:h-[250px] flex items-center justify-center">
                  {/* Back Angled Photo */}
                  <motion.div
                    initial={false}
                    className="absolute w-[68%] h-[185px] rounded-[14px] overflow-hidden border border-white/25 shadow-2xl -rotate-6 -translate-x-8 translate-y-2 group-hover:-rotate-10 group-hover:-translate-x-10 transition-transform duration-500"
                  >
                    <img
                      src={service.secondaryImage}
                      alt={service.subtitle}
                      className="w-full h-full object-cover"
                    />
                  </motion.div>

                  {/* Front Angled Photo */}
                  <motion.div
                    initial={false}
                    className="relative z-10 w-[72%] h-[195px] rounded-[14px] overflow-hidden border border-[#D9BC72]/45 shadow-[0_20px_50px_rgba(0,0,0,0.85)] rotate-3 translate-x-7 -translate-y-1 group-hover:rotate-6 group-hover:translate-x-9 transition-transform duration-500"
                  >
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                    <span className="absolute bottom-2.5 left-3 right-3 text-[11px] uppercase tracking-[0.14em] text-[#D9BC72] font-semibold">
                      {service.subtitle}
                    </span>
                  </motion.div>
                </div>

                {/* Subtle Bottom Meta Footer */}
                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-[13px] text-white/70">
                  <span>{service.duration}</span>
                  <Link
                    to="/services"
                    className="text-[#D9BC72] font-semibold hover:underline inline-flex items-center gap-1"
                  >
                    <span>From {service.price}€</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
