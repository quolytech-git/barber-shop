import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Bot,
  Calendar,
  CheckCircle2,
  Clock,
  Send,
  Sparkles,
  User,
} from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import {
  EXTENDED_SERVICES,
  SALON_INFO,
  SERVICE_ADDONS,
  TEAM_MEMBERS,
} from '../data/salonData';
import { SectionHeader } from '../components/MotionPrimitives';

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
}

export default function BookingPage() {
  const [searchParams] = useSearchParams();
  const initialTab = searchParams.get('tab') === 'concierge' ? 'concierge' : 'builder';
  const initialBarber = searchParams.get('barber') || TEAM_MEMBERS[0].id;
  const initialService = searchParams.get('service') || EXTENDED_SERVICES[3].id;

  const [tab, setTab] = useState<'builder' | 'concierge'>(initialTab);
  const [step, setStep] = useState(1);
  const [selectedServiceId, setSelectedServiceId] = useState(initialService);
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [selectedBarberId, setSelectedBarberId] = useState(initialBarber);
  const [selectedDay, setSelectedDay] = useState('Friday, Dec 18');
  const [selectedTime, setSelectedTime] = useState(searchParams.get('slot') || '14:30');
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [bookingRef, setBookingRef] = useState<string | null>(null);

  // AI Barber Concierge State
  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm1',
      sender: 'bot',
      text: `Mirë se vini at ${SALON_INFO.displayBrand}! I'm your Tirana AI Barber Concierge. Tell me what cut you're looking for, your preferred day, or ask about wedding groom packages.`,
    },
  ]);

  const service =
    EXTENDED_SERVICES.find((s) => s.id === selectedServiceId) ?? EXTENDED_SERVICES[0];
  const barber = TEAM_MEMBERS.find((b) => b.id === selectedBarberId) ?? TEAM_MEMBERS[0];
  const addons = SERVICE_ADDONS.filter((a) => selectedAddons.includes(a.id));

  const totalPrice = useMemo(
    () => service.price + addons.reduce((acc, a) => acc + a.price, 0),
    [service.price, addons]
  );

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingRef(`TIR-${Math.floor(10000 + Math.random() * 89999)}`);
  };

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = chatInput.trim();
    if (!trimmed) return;

    const userMsg: ChatMessage = { id: `u-${Date.now()}`, sender: 'user', text: trimmed };
    const lower = trimmed.toLowerCase();

    let reply =
      'Great choice! I recommend The Arbër Royal Ritual (30€, 60 min) with Arbër Hoxha. Switch to the Step-by-Step Builder tab to lock in 14:30 or 17:00 today.';
    if (lower.includes('beard') || lower.includes('shave')) {
      reply =
        'Dritan Kola is our Tirana straight-razor & beard geometry specialist. Haircut + Beard is 25€ and includes double eucalyptus hot towels.';
    } else if (lower.includes('wedding') || lower.includes('group')) {
      reply =
        'For wedding groom parties in Tirana, we reserve private blocks on Rruga Myslym Shyri with espresso & champagne. Leave your phone on the Contact page for VIP buyouts!';
    } else if (lower.includes('price') || lower.includes('cost')) {
      reply =
        "Men's Haircut is 15€, Haircut + Beard is 25€, The \"Special\" is 30€, and the VIP Black Dandy Ritual is 45€.";
    }

    setMessages((prev) => [
      ...prev,
      userMsg,
      { id: `b-${Date.now() + 1}`, sender: 'bot', text: reply },
    ]);
    setChatInput('');
  };

  return (
    <main className="min-h-screen bg-black text-white pt-12 pb-24">
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeader
          title="BOOK YOUR CHAIR"
          subtitle="Reserve your tailored Tirana session in 4 effortless steps or chat with our AI Barber Receptionist."
        />

        {/* Mode Switcher */}
        <div className="mt-10 flex justify-center gap-3">
          <button
            type="button"
            onClick={() => setTab('builder')}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold border transition-all cursor-pointer ${
              tab === 'builder'
                ? 'bg-[#D9BC72] text-[#1F1F1C] border-[#D9BC72]'
                : 'bg-[#1F1F1C] text-white/80 border-white/25 hover:border-[#D9BC72]'
            }`}
          >
            <Calendar className="w-4 h-4" />
            <span>Step-by-Step Builder</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('concierge')}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold border transition-all cursor-pointer ${
              tab === 'concierge'
                ? 'bg-[#D9BC72] text-[#1F1F1C] border-[#D9BC72]'
                : 'bg-[#1F1F1C] text-white/80 border-white/25 hover:border-[#D9BC72]'
            }`}
          >
            <Bot className="w-4 h-4" />
            <span>AI Barber Receptionist</span>
          </button>
        </div>

        {tab === 'builder' ? (
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Multi-Step Form */}
            <div className="lg:col-span-8 rounded-[24px] bg-[#141413] border border-white/25 p-6 sm:p-8">
              {/* Stepper Header */}
              <div className="flex items-center justify-between border-b border-white/15 pb-5 mb-7">
                {[1, 2, 3, 4].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => !bookingRef && setStep(n)}
                    className="flex items-center gap-2 cursor-pointer"
                  >
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                        step >= n
                          ? 'bg-[#D9BC72] text-[#1F1F1C]'
                          : 'bg-white/10 text-white/50'
                      }`}
                    >
                      {n}
                    </span>
                    <span className="hidden sm:inline text-xs uppercase tracking-wider font-semibold text-white/80">
                      {n === 1 ? 'Ritual' : n === 2 ? 'Barber' : n === 3 ? 'Schedule' : 'Confirm'}
                    </span>
                  </button>
                ))}
              </div>

              {bookingRef ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-8 text-center"
                >
                  <div className="w-16 h-16 mx-auto rounded-full bg-[#D9BC72] text-[#1F1F1C] flex items-center justify-center mb-4">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <span className="text-xs uppercase tracking-[0.22em] text-[#D9BC72] font-bold">
                    TIRANA PASS ISSUED
                  </span>
                  <h2 className="font-display text-5xl text-white mt-2">
                    SEE YOU ON MYSLYM SHYRI
                  </h2>
                  <p className="text-sm text-white/75 mt-2">
                    Confirmation Code:{' '}
                    <strong className="text-[#D9BC72] font-bold">{bookingRef}</strong>
                  </p>
                  <div className="mt-6 max-w-md mx-auto rounded-[16px] bg-black border border-[#D9BC72]/40 p-5 text-left text-sm space-y-2">
                    <p>
                      <span className="text-white/50">Client:</span> {clientName} ({clientPhone})
                    </p>
                    <p>
                      <span className="text-white/50">Ritual:</span> {service.subtitle} ({totalPrice}€)
                    </p>
                    <p>
                      <span className="text-white/50">Master Barber:</span> {barber.name}
                    </p>
                    <p>
                      <span className="text-white/50">Time:</span> {selectedDay} at {selectedTime}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setBookingRef(null);
                      setStep(1);
                    }}
                    className="mt-6 px-6 py-2.5 rounded-[10px] border border-white/30 text-sm hover:border-[#D9BC72] cursor-pointer"
                  >
                    Book Another Appointment
                  </button>
                </motion.div>
              ) : (
                <>
                  {step === 1 && (
                    <div>
                      <h3 className="font-display text-4xl text-[#D9BC72] mb-4">
                        1. CHOOSE YOUR RITUAL &amp; ADD-ONS
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {EXTENDED_SERVICES.map((s) => (
                          <button
                            key={s.id}
                            type="button"
                            onClick={() => setSelectedServiceId(s.id)}
                            className={`p-4 rounded-[14px] border text-left transition-all cursor-pointer ${
                              selectedServiceId === s.id
                                ? 'bg-[#D9BC72]/15 border-[#D9BC72]'
                                : 'bg-black/60 border-white/15 hover:border-white/40'
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-bold text-sm text-white">{s.subtitle}</span>
                              <span className="font-display text-2xl text-[#D9BC72]">{s.price}€</span>
                            </div>
                            <span className="text-xs text-white/55">{s.duration}</span>
                          </button>
                        ))}
                      </div>

                      <p className="mt-6 text-xs uppercase tracking-wider text-white/60 mb-2">
                        Optional Enhancements
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {SERVICE_ADDONS.map((a) => {
                          const active = selectedAddons.includes(a.id);
                          return (
                            <button
                              key={a.id}
                              type="button"
                              onClick={() => toggleAddon(a.id)}
                              className={`p-3 rounded-[10px] border text-left text-xs flex items-center justify-between cursor-pointer ${
                                active
                                  ? 'bg-[#D9BC72] text-[#1F1F1C] border-[#D9BC72] font-bold'
                                  : 'bg-black border-white/15 text-white/80'
                              }`}
                            >
                              <span>{a.name}</span>
                              <span>+{a.price}€</span>
                            </button>
                          );
                        })}
                      </div>

                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="mt-7 w-full py-3 rounded-[10px] bg-[#D9BC72] text-[#1F1F1C] font-bold text-sm cursor-pointer"
                      >
                        Continue to Master Barber →
                      </button>
                    </div>
                  )}

                  {step === 2 && (
                    <div>
                      <h3 className="font-display text-4xl text-[#D9BC72] mb-4">
                        2. SELECT YOUR MASTER BARBER
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {TEAM_MEMBERS.map((m) => (
                          <button
                            key={m.id}
                            type="button"
                            onClick={() => setSelectedBarberId(m.id)}
                            className={`p-4 rounded-[16px] border text-left flex items-center gap-4 transition-all cursor-pointer ${
                              selectedBarberId === m.id
                                ? 'bg-[#D9BC72]/15 border-[#D9BC72]'
                                : 'bg-black/60 border-white/15 hover:border-white/40'
                            }`}
                          >
                            <img
                              src={m.image}
                              alt={m.name}
                              className="w-16 h-16 rounded-full object-cover grayscale border border-white/25"
                            />
                            <div>
                              <h4 className="font-bold text-base text-white">{m.name}</h4>
                              <p className="text-xs text-[#D9BC72]">{m.role}</p>
                              <p className="text-[11px] text-white/55 mt-1">{m.experience} Exp.</p>
                            </div>
                          </button>
                        ))}
                      </div>
                      <div className="mt-7 flex gap-3">
                        <button
                          type="button"
                          onClick={() => setStep(1)}
                          className="px-5 py-3 rounded-[10px] border border-white/25 text-sm cursor-pointer"
                        >
                          ← Back
                        </button>
                        <button
                          type="button"
                          onClick={() => setStep(3)}
                          className="flex-1 py-3 rounded-[10px] bg-[#D9BC72] text-[#1F1F1C] font-bold text-sm cursor-pointer"
                        >
                          Continue to Date &amp; Time →
                        </button>
                      </div>
                    </div>
                  )}

                  {step === 3 && (
                    <div>
                      <h3 className="font-display text-4xl text-[#D9BC72] mb-4">
                        3. PICK DATE &amp; TIME SLOT
                      </h3>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 mb-6">
                        {[
                          'Wednesday, Dec 16',
                          'Thursday, Dec 17',
                          'Friday, Dec 18',
                          'Saturday, Dec 19',
                          'Monday, Dec 21',
                          'Tuesday, Dec 22',
                        ].map((day) => (
                          <button
                            key={day}
                            type="button"
                            onClick={() => setSelectedDay(day)}
                            className={`py-2.5 px-3 rounded-[10px] border text-xs font-semibold cursor-pointer ${
                              selectedDay === day
                                ? 'bg-[#D9BC72] text-[#1F1F1C] border-[#D9BC72]'
                                : 'bg-black border-white/20 text-white/80'
                            }`}
                          >
                            {day}
                          </button>
                        ))}
                      </div>

                      <div className="grid grid-cols-3 sm:grid-cols-5 gap-2.5">
                        {barber.availability.map((slot) => (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setSelectedTime(slot)}
                            className={`py-2.5 rounded-[10px] border text-sm font-bold cursor-pointer ${
                              selectedTime === slot
                                ? 'bg-[#D9BC72] text-[#1F1F1C] border-[#D9BC72]'
                                : 'bg-black border-white/20 text-white/80'
                            }`}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>

                      <div className="mt-7 flex gap-3">
                        <button
                          type="button"
                          onClick={() => setStep(2)}
                          className="px-5 py-3 rounded-[10px] border border-white/25 text-sm cursor-pointer"
                        >
                          ← Back
                        </button>
                        <button
                          type="button"
                          onClick={() => setStep(4)}
                          className="flex-1 py-3 rounded-[10px] bg-[#D9BC72] text-[#1F1F1C] font-bold text-sm cursor-pointer"
                        >
                          Continue to Guest Details →
                        </button>
                      </div>
                    </div>
                  )}

                  {step === 4 && (
                    <form onSubmit={handleConfirmBooking} className="space-y-4">
                      <h3 className="font-display text-4xl text-[#D9BC72] mb-2">
                        4. GUEST DETAILS &amp; CONFIRMATION
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <input
                          type="text"
                          required
                          placeholder="Full Name (e.g., Arben Krasniqi)"
                          value={clientName}
                          onChange={(e) => setClientName(e.target.value)}
                          className="rounded-[10px] bg-black border border-white/25 px-4 py-3 text-sm text-white focus:border-[#D9BC72] focus:outline-none"
                        />
                        <input
                          type="tel"
                          required
                          placeholder="Mobile (+355 69 ...)"
                          value={clientPhone}
                          onChange={(e) => setClientPhone(e.target.value)}
                          className="rounded-[10px] bg-black border border-white/25 px-4 py-3 text-sm text-white focus:border-[#D9BC72] focus:outline-none"
                        />
                      </div>
                      <textarea
                        rows={3}
                        placeholder="Hair notes, espresso preference, or reference notes..."
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        className="w-full rounded-[10px] bg-black border border-white/25 px-4 py-3 text-sm text-white focus:border-[#D9BC72] focus:outline-none"
                      />
                      <div className="flex gap-3">
                        <button
                          type="button"
                          onClick={() => setStep(3)}
                          className="px-5 py-3 rounded-[10px] border border-white/25 text-sm cursor-pointer"
                        >
                          ← Back
                        </button>
                        <button
                          type="submit"
                          className="flex-1 py-3 rounded-[10px] bg-[#D9BC72] text-[#1F1F1C] font-bold text-sm hover:bg-white transition-colors cursor-pointer"
                        >
                          Confirm Appointment ({totalPrice}€)
                        </button>
                      </div>
                    </form>
                  )}
                </>
              )}
            </div>

            {/* Right Live Summary Card */}
            <aside className="lg:col-span-4 rounded-[24px] bg-[#1F1F1C] border border-[#D9BC72]/40 p-6 sm:p-7 h-fit sticky top-28">
              <div className="flex items-center gap-2 text-[#D9BC72] text-xs uppercase tracking-[0.2em] font-bold">
                <Sparkles className="w-4 h-4" />
                <span>BOOKING SUMMARY</span>
              </div>
              <h3 className="font-display text-4xl text-white mt-2">{service.subtitle}</h3>

              <div className="mt-5 space-y-3 text-sm border-y border-white/15 py-4">
                <div className="flex items-center justify-between">
                  <span className="text-white/60 flex items-center gap-2">
                    <User className="w-4 h-4 text-[#D9BC72]" />
                    Barber
                  </span>
                  <span className="font-semibold">{barber.name}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/60 flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-[#D9BC72]" />
                    Date
                  </span>
                  <span className="font-semibold">{selectedDay}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/60 flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#D9BC72]" />
                    Time
                  </span>
                  <span className="font-semibold">{selectedTime} CET</span>
                </div>
              </div>

              {addons.length > 0 && (
                <div className="mt-4 space-y-1.5 text-xs text-white/75">
                  {addons.map((a) => (
                    <div key={a.id} className="flex justify-between">
                      <span>+ {a.name}</span>
                      <span className="text-[#D9BC72]">{a.price}€</span>
                    </div>
                  ))}
                </div>
              )}

              <div className="mt-6 flex items-end justify-between">
                <span className="text-xs uppercase tracking-wider text-white/60">Total Due in Studio</span>
                <span className="font-display text-5xl leading-none text-[#D9BC72]">
                  {totalPrice}€
                </span>
              </div>
            </aside>
          </div>
        ) : (
          /* AI Barber Receptionist Chat Interface */
          <div className="mt-10 max-w-2xl mx-auto rounded-[24px] bg-[#141413] border border-white/25 overflow-hidden shadow-2xl">
            <div className="px-6 py-4 bg-[#1F1F1C] border-b border-white/15 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-[#D9BC72] text-[#1F1F1C] flex items-center justify-center">
                  <Bot className="w-5 h-5" />
                </span>
                <div>
                  <h3 className="font-bold text-sm text-white">Arbër AI Receptionist</h3>
                  <span className="text-[11px] text-[#10B981] font-semibold">
                    ● Online • Built with QuolyTech®
                  </span>
                </div>
              </div>
              <span className="text-xs text-white/50">Tirana CET</span>
            </div>

            <div className="p-6 h-[340px] overflow-y-auto space-y-4">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[82%] px-4 py-3 rounded-[16px] text-sm leading-relaxed ${
                      m.sender === 'user'
                        ? 'bg-[#D9BC72] text-[#1F1F1C] font-medium'
                        : 'bg-[#1F1F1C] border border-white/15 text-white/90'
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}
            </div>

            <form
              onSubmit={handleSendChat}
              className="p-4 border-t border-white/15 bg-[#111110] flex gap-2.5"
            >
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Ask about beard trims, skin fades, pricing, or group weddings..."
                className="flex-1 rounded-[10px] bg-black border border-white/20 px-4 py-2.5 text-sm text-white focus:border-[#D9BC72] focus:outline-none"
              />
              <button
                type="submit"
                className="px-4 py-2.5 rounded-[10px] bg-[#D9BC72] text-[#1F1F1C] font-bold hover:bg-white transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}
      </div>
    </main>
  );
}
