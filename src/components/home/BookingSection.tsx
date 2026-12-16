import { useState } from 'react';
import { motion } from 'framer-motion';
import { Bot, Calendar, CheckCircle2, Clock, Globe, MapPin, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PRICING_TIERS, TEAM_MEMBERS } from '../../data/salonData';
import { ScrollReveal, SectionHeader } from '../MotionPrimitives';

const DAYS_OF_WEEK = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
const CALENDAR_DATES = Array.from({ length: 28 }, (_, i) => i + 1);
const TIME_SLOTS_24H = ['09:30', '10:30', '11:30', '13:00', '14:30', '16:00', '17:30', '19:00'];
const TIME_SLOTS_12H = [
  '9:30 AM',
  '10:30 AM',
  '11:30 AM',
  '1:00 PM',
  '2:30 PM',
  '4:00 PM',
  '5:30 PM',
  '7:00 PM',
];

export default function BookingSection() {
  const [selectedBarber, setSelectedBarber] = useState(TEAM_MEMBERS[0].id);
  const [selectedTier, setSelectedTier] = useState(PRICING_TIERS[2].id);
  const [selectedDate, setSelectedDate] = useState(18);
  const [selectedSlotIdx, setSelectedSlotIdx] = useState(2);
  const [is24h, setIs24h] = useState(true);
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [confirmedCode, setConfirmedCode] = useState<string | null>(null);

  const slots = is24h ? TIME_SLOTS_24H : TIME_SLOTS_12H;
  const activeBarber = TEAM_MEMBERS.find((b) => b.id === selectedBarber) ?? TEAM_MEMBERS[0];
  const activeTier = PRICING_TIERS.find((t) => t.id === selectedTier) ?? PRICING_TIERS[2];

  const handleQuickConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    const randomCode = `AB-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmedCode(randomCode);
  };

  return (
    <section id="réservation-barbershop" className="relative py-16 sm:py-24 px-5 sm:px-8 lg:px-12">
      <div className="max-w-[1440px] mx-auto">
        <SectionHeader
          title="YOUR BOOKING"
          subtitle="Pick your master barber, preferred Tirana time slot, and confirm your chair in seconds — zero wait time."
        />

        {/* 3-Pane Cal.com-Inspired Dark Reservation Console */}
        <ScrollReveal className="mt-14 max-w-[1100px] mx-auto">
          <div className="rounded-[22px] bg-[#141413] border border-white/25 overflow-hidden shadow-[0_30px_90px_rgba(0,0,0,0.85)]">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left Pane: Salon Info + Barber & Tier Selector */}
              <div className="lg:col-span-4 p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-white/15 flex flex-col justify-between bg-[#191917]">
                <div>
                  <div className="flex items-center gap-3">
                    <img
                      key={activeBarber.id}
                      src={activeBarber.image}
                      alt={activeBarber.name}
                      className="w-11 h-11 rounded-full object-cover object-top grayscale border border-[#D9BC72]"
                    />
                    <div>
                      <p className="text-[12px] uppercase tracking-[0.18em] text-[#D9BC72] font-semibold">
                        {activeBarber.name} • Tirana
                      </p>
                      <h3 className="font-display text-[28px] leading-none text-white mt-0.5">
                        {activeTier.title}
                      </h3>
                    </div>
                  </div>

                  {/* Barber Pills */}
                  <div className="mt-5">
                    <span className="text-[11px] uppercase tracking-[0.18em] text-white/50 block mb-2">
                      Select Master Barber
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {TEAM_MEMBERS.map((b) => (
                        <button
                          key={b.id}
                          type="button"
                          onClick={() => {
                            setSelectedBarber(b.id);
                            setConfirmedCode(null);
                          }}
                          className={`px-2.5 py-1 rounded-full text-[12px] font-medium transition-colors cursor-pointer ${
                            selectedBarber === b.id
                              ? 'bg-[#D9BC72] text-[#1F1F1C] font-bold'
                              : 'bg-white/10 text-white/80 hover:bg-white/20'
                          }`}
                        >
                          {b.name.split(' ')[0]}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Service Tier Select */}
                  <div className="mt-4">
                    <span className="text-[11px] uppercase tracking-[0.18em] text-white/50 block mb-2">
                      Ritual Package
                    </span>
                    <select
                      value={selectedTier}
                      onChange={(e) => {
                        setSelectedTier(e.target.value);
                        setConfirmedCode(null);
                      }}
                      className="w-full rounded-[10px] bg-black border border-white/25 px-3 py-2 text-[13px] text-white focus:outline-none focus:border-[#D9BC72]"
                    >
                      {PRICING_TIERS.map((t) => (
                        <option key={t.id} value={t.id}>
                          {t.title} — {t.price} ({t.duration})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="mt-6 space-y-2.5 text-[13px] text-white/75">
                    <div className="flex items-center gap-2.5">
                      <Clock className="w-4 h-4 text-[#D9BC72]" />
                      <span>{activeTier.duration} • {activeTier.price}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <MapPin className="w-4 h-4 text-[#D9BC72]" />
                      <span>In Person — Myslym Shyri 42</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Globe className="w-4 h-4 text-[#D9BC72]" />
                      <span>Europe/Tirane (CET)</span>
                    </div>
                  </div>
                </div>

                <Link
                  to="/booking"
                  className="mt-6 inline-flex items-center justify-center gap-2 w-full py-2.5 rounded-[10px] border border-white/25 text-[13px] text-[#D9BC72] font-semibold hover:bg-[#D9BC72] hover:text-[#1F1F1C] transition-colors"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Open Full Multi-Step Builder →</span>
                </Link>
              </div>

              {/* Middle Pane: Calendar Month Grid */}
              <div className="lg:col-span-4 p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-white/15">
                <div className="flex items-center justify-between mb-5">
                  <span className="font-bold text-[15px] text-white flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-[#D9BC72]" />
                    December 2026
                  </span>
                  <span className="text-[11px] uppercase tracking-wider text-white/50">
                    Tirana Open
                  </span>
                </div>

                <div className="grid grid-cols-7 gap-1.5 text-center mb-2">
                  {DAYS_OF_WEEK.map((d) => (
                    <span key={d} className="text-[11px] font-bold text-white/40 py-1">
                      {d}
                    </span>
                  ))}
                </div>

                <div className="grid grid-cols-7 gap-1.5">
                  {CALENDAR_DATES.map((day) => {
                    const isSunday = day % 7 === 0;
                    const isSelected = selectedDate === day;
                    return (
                      <button
                        key={day}
                        type="button"
                        disabled={isSunday}
                        onClick={() => {
                          setSelectedDate(day);
                          setConfirmedCode(null);
                        }}
                        className={`h-9 rounded-[8px] text-[13px] font-medium transition-all ${
                          isSunday
                            ? 'text-white/20 cursor-not-allowed'
                            : isSelected
                            ? 'bg-[#D9BC72] text-[#1F1F1C] font-bold shadow-[0_0_20px_rgba(217,188,114,0.35)] cursor-pointer'
                            : 'bg-white/5 text-white/85 hover:bg-white/15 cursor-pointer'
                        }`}
                      >
                        {day}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right Pane: 12h/24h Toggle + Time Slots + Instant Confirm */}
              <div className="lg:col-span-4 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-bold text-[14px] text-white">
                      Dec {selectedDate} • {activeBarber.name.split(' ')[0]}
                    </span>
                    <div className="inline-flex rounded-[8px] bg-black border border-white/20 p-0.5 text-[11px]">
                      <button
                        type="button"
                        onClick={() => setIs24h(false)}
                        className={`px-2 py-1 rounded-[6px] cursor-pointer ${
                          !is24h ? 'bg-white text-black font-bold' : 'text-white/60'
                        }`}
                      >
                        12h
                      </button>
                      <button
                        type="button"
                        onClick={() => setIs24h(true)}
                        className={`px-2 py-1 rounded-[6px] cursor-pointer ${
                          is24h ? 'bg-white text-black font-bold' : 'text-white/60'
                        }`}
                      >
                        24h
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    {slots.map((slot, idx) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => {
                          setSelectedSlotIdx(idx);
                          setConfirmedCode(null);
                        }}
                        className={`py-2 px-3 rounded-[8px] text-[13px] font-semibold border transition-all cursor-pointer ${
                          selectedSlotIdx === idx
                            ? 'bg-[#D9BC72] text-[#1F1F1C] border-[#D9BC72]'
                            : 'bg-transparent text-white/85 border-white/20 hover:border-[#D9BC72]'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Quick Instant Booking Confirmation */}
                {confirmedCode ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="mt-5 p-4 rounded-[12px] bg-[#D9BC72]/15 border border-[#D9BC72] text-left"
                  >
                    <div className="flex items-center gap-2 text-[#D9BC72] font-bold text-[13px]">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Seat Confirmed • {confirmedCode}</span>
                    </div>
                    <p className="text-[12px] text-white/85 mt-1">
                      {activeTier.title} with {activeBarber.name} on Dec {selectedDate} at{' '}
                      {slots[selectedSlotIdx]}.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleQuickConfirm} className="mt-5 space-y-2.5">
                    <input
                      type="text"
                      required
                      placeholder="Your Full Name"
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      className="w-full rounded-[8px] bg-black border border-white/20 px-3 py-2 text-[13px] text-white placeholder:text-white/40 focus:outline-none focus:border-[#D9BC72]"
                    />
                    <input
                      type="tel"
                      required
                      placeholder="Phone (+355 69 ...)"
                      value={clientPhone}
                      onChange={(e) => setClientPhone(e.target.value)}
                      className="w-full rounded-[8px] bg-black border border-white/20 px-3 py-2 text-[13px] text-white placeholder:text-white/40 focus:outline-none focus:border-[#D9BC72]"
                    />
                    <button
                      type="submit"
                      className="w-full py-2.5 rounded-[10px] bg-[#D9BC72] text-[#1F1F1C] font-bold text-[14px] hover:bg-white transition-colors cursor-pointer"
                    >
                      Confirm Chair ({slots[selectedSlotIdx]})
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>

          {/* AI Receptionist Feature Strip matching original's AI Agent Demo placement */}
          <div className="mt-6 rounded-[18px] bg-[#1F1F1C]/80 border border-white/20 p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#D9BC72] text-[#1F1F1C] flex items-center justify-center shrink-0">
                <Bot className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#D9BC72] font-bold">
                  AI Receptionist Powered by QuolyTech®
                </span>
                <h4 className="font-display text-[26px] leading-none text-white mt-0.5">
                  Need instant haircut advice or a VIP wedding slot?
                </h4>
              </div>
            </div>
            <Link
              to="/booking?tab=concierge"
              className="px-5 py-2.5 rounded-[10px] border border-[#D9BC72] text-[#D9BC72] text-[14px] font-semibold hover:bg-[#D9BC72] hover:text-[#1F1F1C] transition-colors shrink-0"
            >
              Chat with AI Barber Concierge →
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
