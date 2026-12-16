import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ChevronDown, Clock, Scissors, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { EXTENDED_SERVICES, SERVICE_ADDONS } from '../data/salonData';
import { ScrollReveal, SectionHeader } from '../components/MotionPrimitives';
import WatermarkMarquee from '../components/WatermarkMarquee';

const FACE_SHAPES = ['Oval', 'Square', 'Round', 'Diamond'] as const;
const HAIR_TEXTURES = ['Straight', 'Wavy', 'Curly / Coily', 'Thick'] as const;

const RECOMMENDATIONS: Record<string, { cut: string; barber: string; tip: string }> = {
  'Oval-Straight': {
    cut: 'Executive Scissor Crop + Low Taper',
    barber: 'Besnik Leka',
    tip: 'Keep natural volume on top with Tirana Matte Clay and a clean low taper around the ear.',
  },
  'Square-Wavy': {
    cut: 'Textured Quiff + Mid Skin Fade',
    barber: 'Arbër Hoxha',
    tip: 'Accentuate your strong jawline with a crisp mid skin fade and Adriatic Sea-Salt Mist.',
  },
  'Round-Curly / Coily': {
    cut: 'High Drop Fade + Defined Crop',
    barber: 'Arbër Hoxha',
    tip: 'Vertical height on top elongates the face while a sharp temple lineup frames your brow.',
  },
  'Diamond-Thick': {
    cut: 'Classic Pompadour + Sculpted Beard',
    barber: 'Dritan Kola',
    tip: 'Pair fullness along the cheekbones with a squared beard contour using Illyria Beard Elixir.',
  },
};

const FAQS = [
  {
    q: 'Do I need to book in advance on Rruga Myslym Shyri?',
    a: 'We strongly recommend reserving online at least 24 hours ahead, especially Thursday–Saturday. Walk-ins are welcomed whenever a chair opens.',
  },
  {
    q: 'Is espresso and hot towel service included?',
    a: 'Every visit includes Tirana espresso or chilled sparkling water. Hot eucalyptus towels are included in Haircut + Beard, The "Special", and Black Dandy.',
  },
  {
    q: 'Can I book a private group session for a wedding?',
    a: 'Yes — our Tirana studio offers private morning or Sunday VIP groom-party buyouts for up to 6 groomsmen. Visit the Contact page to request a private slot.',
  },
];

export default function ServicesPage() {
  const [category, setCategory] = useState<string>('All');
  const [selectedServiceId, setSelectedServiceId] = useState(EXTENDED_SERVICES[3].id);
  const [selectedAddons, setSelectedAddons] = useState<string[]>(['hot-towel']);
  const [faceShape, setFaceShape] = useState<(typeof FACE_SHAPES)[number]>('Square');
  const [hairTexture, setHairTexture] = useState<(typeof HAIR_TEXTURES)[number]>('Wavy');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const filtered =
    category === 'All'
      ? EXTENDED_SERVICES
      : EXTENDED_SERVICES.filter((s) => s.category === category);

  const activeService =
    EXTENDED_SERVICES.find((s) => s.id === selectedServiceId) ?? EXTENDED_SERVICES[0];
  const addonItems = SERVICE_ADDONS.filter((a) => selectedAddons.includes(a.id));
  const totalPrice =
    activeService.price + addonItems.reduce((sum, a) => sum + a.price, 0);

  const recKey = `${faceShape}-${hairTexture}`;
  const rec = RECOMMENDATIONS[recKey] ?? {
    cut: `Bespoke ${hairTexture} Taper for ${faceShape} Frame`,
    barber: 'Arbër Hoxha',
    tip: 'Our barber tailors guard transitions and beard symmetry during your 5-minute chair consultation.',
  };

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <main className="min-h-screen bg-black text-white pt-12 pb-24">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="text-center">
          <span className="inline-block px-4 py-1.5 rounded-full border border-[#D9BC72]/40 bg-[#1F1F1C] text-[#D9BC72] text-[12px] font-bold uppercase tracking-[0.22em] mb-4">
            TIRANA GROOMING MENU
          </span>
        </div>

        <SectionHeader
          title="OUR SERVICES"
          subtitle="Six tailored grooming rituals engineered for precision fades, straight-razor shaves, and effortless daily maintenance."
        />

        {/* Category Filter Pills */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5">
          {['All', 'Haircut', 'Beard', 'Detailing', 'Ritual'].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-5 py-2 rounded-full text-[14px] font-medium border transition-all cursor-pointer ${
                category === cat
                  ? 'bg-[#D9BC72] text-[#1F1F1C] border-[#D9BC72] font-bold'
                  : 'bg-[#1F1F1C] text-white/80 border-white/20 hover:border-[#D9BC72]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((service, idx) => (
            <ScrollReveal key={service.id} delay={idx * 0.05}>
              <div className="h-full rounded-[22px] bg-[#141413] border border-white/25 overflow-hidden flex flex-col justify-between hover:border-[#D9BC72] transition-colors">
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.subtitle}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141413] via-transparent to-black/30" />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/75 border border-[#D9BC72]/50 text-[#D9BC72] text-[11px] font-bold uppercase tracking-wider">
                    {service.category}
                  </span>
                  <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-[#D9BC72] text-[#1F1F1C] font-display text-[22px] leading-none">
                    {service.price}€
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-xs text-white/50 mb-1">
                      <span>{service.title}</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-[#D9BC72]" />
                        {service.duration}
                      </span>
                    </div>
                    <h3 className="font-display text-[36px] leading-[0.9] text-[#D9BC72]">
                      {service.subtitle}
                    </h3>
                    <p className="mt-3 text-[14px] text-white/80 leading-relaxed">
                      {service.description}
                    </p>
                    <ul className="mt-4 space-y-2">
                      {service.highlights.map((h) => (
                        <li key={h} className="flex items-center gap-2 text-[13px] text-[#C7C3C3]">
                          <Check className="w-3.5 h-3.5 text-[#D9BC72] shrink-0" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    to={`/booking?service=${service.id}`}
                    className="mt-6 w-full py-3 rounded-[10px] border border-white/30 text-center text-[14px] font-semibold hover:bg-[#D9BC72] hover:text-[#1F1F1C] hover:border-[#D9BC72] transition-colors"
                  >
                    Book This Ritual →
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Interactive Ritual + Add-On Price Calculator & AI Face-Shape Style Finder */}
        <div className="mt-20 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Ritual Calculator */}
          <ScrollReveal className="rounded-[24px] bg-[#1F1F1C]/80 border border-white/25 p-7 sm:p-9">
            <div className="flex items-center gap-2 text-[#D9BC72] text-xs uppercase tracking-[0.2em] font-bold">
              <Scissors className="w-4 h-4" />
              <span>CUSTOM RITUAL BUILDER</span>
            </div>
            <h2 className="font-display text-[48px] leading-none text-white mt-2">
              BUILD YOUR SESSION
            </h2>

            <div className="mt-6">
              <label className="text-xs uppercase tracking-wider text-white/60 block mb-2">
                1. Base Service
              </label>
              <select
                value={selectedServiceId}
                onChange={(e) => setSelectedServiceId(e.target.value)}
                className="w-full rounded-[10px] bg-black border border-white/25 px-4 py-3 text-sm text-white focus:border-[#D9BC72] focus:outline-none"
              >
                {EXTENDED_SERVICES.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.subtitle} — {s.price}€ ({s.duration})
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-6">
              <label className="text-xs uppercase tracking-wider text-white/60 block mb-2.5">
                2. Optional Atelier Add-Ons
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {SERVICE_ADDONS.map((addon) => {
                  const active = selectedAddons.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      onClick={() => toggleAddon(addon.id)}
                      className={`p-3 rounded-[12px] border text-left transition-all cursor-pointer ${
                        active
                          ? 'bg-[#D9BC72]/15 border-[#D9BC72] text-white'
                          : 'bg-black/60 border-white/15 text-white/75 hover:border-white/40'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[13px] font-semibold">
                        <span>{addon.name}</span>
                        <span className="text-[#D9BC72]">+{addon.price}€</span>
                      </div>
                      <span className="text-[11px] text-white/50">{addon.duration}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-7 pt-5 border-t border-white/15 flex items-center justify-between">
              <div>
                <span className="text-xs text-white/60 block">Estimated Total</span>
                <span className="font-display text-[48px] leading-none text-[#D9BC72]">
                  {totalPrice}€
                </span>
              </div>
              <Link
                to={`/booking?service=${activeService.id}`}
                className="px-6 py-3 rounded-[12px] bg-[#D9BC72] text-[#1F1F1C] font-bold text-sm hover:bg-white transition-colors"
              >
                Reserve Build →
              </Link>
            </div>
          </ScrollReveal>

          {/* Interactive Face-Shape & Texture Style Finder */}
          <ScrollReveal delay={0.1} className="rounded-[24px] bg-[#1F1F1C]/80 border border-white/25 p-7 sm:p-9 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-[#D9BC72] text-xs uppercase tracking-[0.2em] font-bold">
                <Sparkles className="w-4 h-4" />
                <span>STYLE ADVISOR</span>
              </div>
              <h2 className="font-display text-[48px] leading-none text-white mt-2">
                FIND YOUR SIGNATURE CUT
              </h2>

              <div className="mt-6">
                <span className="text-xs uppercase tracking-wider text-white/60 block mb-2">
                  Face Structure
                </span>
                <div className="flex flex-wrap gap-2">
                  {FACE_SHAPES.map((shape) => (
                    <button
                      key={shape}
                      type="button"
                      onClick={() => setFaceShape(shape)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border cursor-pointer transition-colors ${
                        faceShape === shape
                          ? 'bg-[#D9BC72] text-[#1F1F1C] border-[#D9BC72]'
                          : 'bg-black text-white/75 border-white/20'
                      }`}
                    >
                      {shape}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-5">
                <span className="text-xs uppercase tracking-wider text-white/60 block mb-2">
                  Hair Density & Texture
                </span>
                <div className="flex flex-wrap gap-2">
                  {HAIR_TEXTURES.map((tex) => (
                    <button
                      key={tex}
                      type="button"
                      onClick={() => setHairTexture(tex)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border cursor-pointer transition-colors ${
                        hairTexture === tex
                          ? 'bg-[#D9BC72] text-[#1F1F1C] border-[#D9BC72]'
                          : 'bg-black text-white/75 border-white/20'
                      }`}
                    >
                      {tex}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <motion.div
              key={recKey}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-7 p-5 rounded-[16px] bg-black border border-[#D9BC72]/50"
            >
              <span className="text-[11px] uppercase tracking-[0.18em] text-[#D9BC72] font-bold">
                Recommended Match
              </span>
              <h3 className="font-display text-[32px] leading-none text-white mt-1">
                {rec.cut}
              </h3>
              <p className="text-sm text-white/75 mt-2">{rec.tip}</p>
              <p className="text-xs text-[#D9BC72] font-semibold mt-3">
                Best Master Barber: {rec.barber}
              </p>
            </motion.div>
          </ScrollReveal>
        </div>

        {/* FAQ Accordion */}
        <div className="mt-20 max-w-3xl mx-auto">
          <h2 className="font-display text-[54px] text-center text-[#D9BC72] leading-none">
            ATELIER QUESTIONS
          </h2>
          <div className="mt-8 space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="rounded-[16px] bg-[#141413] border border-white/20 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-6 py-4 flex items-center justify-between text-left font-semibold text-[15px] text-white cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#D9BC72] transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-5 text-sm text-white/75 leading-relaxed">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <WatermarkMarquee text="ARBËR ATELIER" Icon={Scissors} speedSeconds={26} className="mt-12" />
    </main>
  );
}
