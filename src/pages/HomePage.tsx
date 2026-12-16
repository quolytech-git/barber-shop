import {
  Camera,
  Heart,
  PhoneOutgoing,
  Scissors,
  Sparkles,
  Star,
  Store,
  UserCheck,
} from 'lucide-react';
import WatermarkMarquee from '../components/WatermarkMarquee';
import BookingSection from '../components/home/BookingSection';
import ContactSection from '../components/home/ContactSection';
import HeroSection from '../components/home/HeroSection';
import InstagramShopSection from '../components/home/InstagramShopSection';
import PortfolioSection from '../components/home/PortfolioSection';
import PricingSection from '../components/home/PricingSection';
import ServicesSection from '../components/home/ServicesSection';
import TeamSection from '../components/home/TeamSection';
import TestimonialsSection from '../components/home/TestimonialsSection';

export default function HomePage() {
  return (
    <main className="w-full bg-black text-white overflow-x-clip">
      <HeroSection />

      <WatermarkMarquee text="BARBERSHOP" Icon={Scissors} speedSeconds={26} />
      <ServicesSection />

      <WatermarkMarquee text="GALLERY" Icon={Camera} speedSeconds={24} reverse />
      <PortfolioSection />

      <WatermarkMarquee text="OUR BARBERS" Icon={UserCheck} speedSeconds={26} />
      <TeamSection />

      <WatermarkMarquee text="OUR CLIENTS" Icon={Heart} speedSeconds={22} reverse />
      <TestimonialsSection />

      <WatermarkMarquee text="UNBEATABLE PRICES" Icon={Star} speedSeconds={28} />
      <PricingSection />

      <WatermarkMarquee text="RESERVATION" Icon={Sparkles} speedSeconds={24} reverse />
      <BookingSection />

      <WatermarkMarquee text="INSTAGRAM" Icon={Store} speedSeconds={24} />
      <InstagramShopSection />

      <WatermarkMarquee text="CONTACT US" Icon={PhoneOutgoing} speedSeconds={26} reverse />
      <ContactSection />
    </main>
  );
}
