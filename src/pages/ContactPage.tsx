import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Clock, Crown, Mail, MapPin, Phone, Send } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';
import { ScrollReveal, SectionHeader } from '../components/MotionPrimitives';

export default function ContactPage() {
  const [inquiryType, setInquiryType] = useState<'general' | 'vip-wedding'>('general');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <main className="min-h-screen bg-black text-white pt-12 pb-24">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeader
          title="CONTACT ATELIER"
          subtitle="Visit our flagship barbershop on Rruga Myslym Shyri in Tirana, or request a private VIP wedding grooming buyout."
        />

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Studio Info + Map */}
          <ScrollReveal className="lg:col-span-5 space-y-6">
            <div className="rounded-[22px] bg-[#141413] border border-white/25 p-7 space-y-6">
              {[
                { icon: MapPin, label: 'FLAGSHIP ADDRESS', val: SALON_INFO.address },
                { icon: Phone, label: 'DIRECT PHONE & WHATSAPP', val: SALON_INFO.phoneDisplay },
                { icon: Mail, label: 'CONCIERGE EMAIL', val: SALON_INFO.email },
                {
                  icon: Clock,
                  label: 'OPENING HOURS',
                  val: `${SALON_INFO.hours} • ${SALON_INFO.sundayHours}`,
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="flex items-start gap-4">
                    <span className="w-11 h-11 rounded-full bg-[#D9BC72] text-[#1F1F1C] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </span>
                    <div>
                      <span className="text-[11px] uppercase tracking-[0.2em] text-[#D9BC72] font-bold">
                        {item.label}
                      </span>
                      <p className="text-sm text-white/90 font-medium mt-0.5">{item.val}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="rounded-[22px] overflow-hidden border border-white/25 h-[260px] bg-[#1F1F1C]">
              <iframe
                title="Tirana Studio Map"
                src={SALON_INFO.mapEmbedUrl}
                loading="lazy"
                className="w-full h-full border-0 grayscale contrast-115 invert-[0.9] hue-rotate-180"
              />
            </div>
          </ScrollReveal>

          {/* Right Interactive Inquiry / VIP Wedding Request Form */}
          <ScrollReveal delay={0.1} className="lg:col-span-7">
            <div className="rounded-[24px] bg-[#141413] border border-white/25 p-7 sm:p-9">
              <div className="flex flex-wrap gap-2.5 mb-7">
                <button
                  type="button"
                  onClick={() => {
                    setInquiryType('general');
                    setSent(false);
                  }}
                  className={`px-4 py-2 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
                    inquiryType === 'general'
                      ? 'bg-[#D9BC72] text-[#1F1F1C] border-[#D9BC72]'
                      : 'bg-black text-white/75 border-white/20'
                  }`}
                >
                  General Inquiry
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setInquiryType('vip-wedding');
                    setSent(false);
                  }}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
                    inquiryType === 'vip-wedding'
                      ? 'bg-[#D9BC72] text-[#1F1F1C] border-[#D9BC72]'
                      : 'bg-black text-white/75 border-white/20'
                  }`}
                >
                  <Crown className="w-3.5 h-3.5" />
                  <span>VIP Wedding &amp; Groom Party</span>
                </button>
              </div>

              {sent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 text-center"
                >
                  <div className="w-16 h-16 mx-auto rounded-full bg-[#D9BC72] text-[#1F1F1C] flex items-center justify-center mb-4">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h2 className="font-display text-5xl text-[#D9BC72]">MESSAGE RECEIVED</h2>
                  <p className="text-sm text-white/80 mt-2 max-w-md mx-auto">
                    Faleminderit, {name}! Arbër’s Tirana concierge desk will reply to {email} within
                    2 business hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSent(false);
                      setMessage('');
                    }}
                    className="mt-6 px-5 py-2.5 rounded-[10px] border border-white/25 text-sm hover:border-[#D9BC72] cursor-pointer"
                  >
                    Send Another Note
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h2 className="font-display text-[44px] leading-none text-white">
                    {inquiryType === 'vip-wedding'
                      ? 'RESERVE PRIVATE GROOM SESSION'
                      : 'SEND A MESSAGE TO TIRANA'}
                  </h2>
                  <p className="text-sm text-white/65">
                    {inquiryType === 'vip-wedding'
                      ? 'Private studio buyout for groomsmen, hot towel rituals, espresso & refreshments.'
                      : 'Questions about products, hair consultations, or custom appointments.'}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    <input
                      type="text"
                      required
                      placeholder="Your Full Name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="rounded-[10px] bg-black border border-white/20 px-4 py-3 text-sm text-white focus:border-[#D9BC72] focus:outline-none"
                    />
                    <input
                      type="email"
                      required
                      placeholder="Email Address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="rounded-[10px] bg-black border border-white/20 px-4 py-3 text-sm text-white focus:border-[#D9BC72] focus:outline-none"
                    />
                  </div>

                  <input
                    type="tel"
                    placeholder="Phone Number (+355 69 ...)"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full rounded-[10px] bg-black border border-white/20 px-4 py-3 text-sm text-white focus:border-[#D9BC72] focus:outline-none"
                  />

                  <textarea
                    rows={5}
                    required
                    placeholder={
                      inquiryType === 'vip-wedding'
                        ? 'Wedding date, number of groomsmen, preferred morning hours...'
                        : 'How can our Tirana barbers assist you?'
                    }
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full rounded-[10px] bg-black border border-white/20 px-4 py-3 text-sm text-white focus:border-[#D9BC72] focus:outline-none"
                  />

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-[12px] bg-[#D9BC72] text-[#1F1F1C] font-bold text-sm inline-flex items-center justify-center gap-2 hover:bg-white transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>
                      {inquiryType === 'vip-wedding'
                        ? 'Request VIP Groom Buyout'
                        : 'Send Message'}
                    </span>
                  </button>
                </form>
              )}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </main>
  );
}
