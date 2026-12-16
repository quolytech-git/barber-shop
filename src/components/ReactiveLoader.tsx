import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';
import { Scissors } from 'lucide-react';
import BarberPoleIcon from './BarberPoleIcon';

interface ReactiveLoaderProps {
  onComplete: () => void;
}

const STATUS_MESSAGES = [
  'HONING JAPANESE SHEARS',
  'WARMING EUCALYPTUS TOWELS',
  'CALIBRATING GOLD TRIMMERS',
  'PREPARING TIRANA ATELIER',
  'READY FOR PRECISION',
];

export default function ReactiveLoader({ onComplete }: ReactiveLoaderProps) {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  const mouseX = useMotionValue(typeof window !== 'undefined' ? window.innerWidth / 2 : 500);
  const mouseY = useMotionValue(typeof window !== 'undefined' ? window.innerHeight / 2 : 400);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 20 });

  useEffect(() => {
    const handleMove = (e: PointerEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener('pointermove', handleMove);
    return () => window.removeEventListener('pointermove', handleMove);
  }, [mouseX, mouseY]);

  useEffect(() => {
    let fontsLoaded = false;
    document.fonts?.ready?.then(() => {
      fontsLoaded = true;
    });

    const start = performance.now();
    const minDuration = 1450;

    let rafId = 0;
    const tick = (now: number) => {
      const elapsed = Math.max(0, now - start);
      const ratio = Math.min(1, Math.max(0, elapsed / minDuration));
      // Ease out cubic curve that holds briefly at 94 until fonts settle
      const eased = 1 - Math.pow(1 - ratio, 3);
      const target = Math.max(
        0,
        fontsLoaded || elapsed > 1100 ? Math.round(eased * 100) : Math.min(94, Math.round(eased * 100))
      );

      setProgress(target);

      if (target >= 100 && elapsed >= minDuration) {
        setIsExiting(true);
        window.setTimeout(onComplete, 620);
        return;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete]);

  const statusIdx = Math.min(
    STATUS_MESSAGES.length - 1,
    Math.floor((progress / 100) * STATUS_MESSAGES.length)
  );

  return (
    <AnimatePresence>
      {!isExiting && (
        <motion.div
          key="arber-reactive-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[120] bg-black flex flex-col items-center justify-center overflow-hidden select-none"
        >
          {/* Mouse-reactive champagne-gold ambient spotlight */}
          <motion.div
            style={{
              left: smoothX,
              top: smoothY,
            }}
            className="pointer-events-none fixed -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(217,188,114,0.16)_0%,rgba(217,188,114,0.04)_42%,transparent_72%)]"
          />

          {/* Top subtle split-shutter line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#D9BC72] to-transparent"
          />

          {/* Top Tirana Atelier Coordinates */}
          <div className="absolute top-6 inset-x-6 flex items-center justify-between text-[11px] uppercase tracking-[0.22em] text-white/50 font-body">
            <span>41.3275° N, 19.8187° E • TIRANA</span>
            <button
              type="button"
              onClick={() => {
                setIsExiting(true);
                window.setTimeout(onComplete, 200);
              }}
              className="px-3 py-1 rounded-full border border-white/20 text-white/60 hover:text-[#D9BC72] hover:border-[#D9BC72] transition-colors cursor-pointer"
            >
              Skip Intro →
            </button>
          </div>

          {/* Center Interactive Emblem */}
          <div className="relative flex flex-col items-center text-center px-6">
            <motion.div
              animate={{
                rotate: [0, 3, -3, 0],
                scale: [0.96, 1.02, 0.96],
              }}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
              className="relative mb-6 flex items-center justify-center w-24 h-24 rounded-full border border-[#D9BC72]/40 bg-[#1F1F1C]/60 shadow-[0_0_60px_rgba(217,188,114,0.22)]"
            >
              <BarberPoleIcon size={34} />
              {/* Orbiting shear pulse ring */}
              <motion.span
                animate={{ rotate: 360 }}
                transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 rounded-full border border-dashed border-[#D9BC72]/45"
              />
            </motion.div>

            <motion.div
              initial={{ y: 18, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-2 text-[#D9BC72]/80 text-xs uppercase tracking-[0.28em] mb-2"
            >
              <Scissors className="w-3.5 h-3.5" />
              <span>ARBËR BARBERSHOP ATELIER</span>
              <Scissors className="w-3.5 h-3.5 -scale-x-100" />
            </motion.div>

            {/* Giant Bebas Neue Display Percentage */}
            <div className="relative overflow-hidden">
              <motion.h1
                className="font-display text-[88px] sm:text-[130px] leading-[0.85] tracking-[-0.04em] text-[#D9BC72] tabular-nums"
              >
                {String(progress).padStart(2, '0')}
                <span className="text-white/40 text-[52px] sm:text-[72px] ml-1">%</span>
              </motion.h1>
            </div>

            {/* Progress Bar */}
            <div className="w-64 sm:w-80 h-[3px] bg-white/10 rounded-full overflow-hidden mt-4 mb-4">
              <motion.div
                className="h-full bg-gradient-to-r from-[#D9BC72]/60 via-[#D9BC72] to-white rounded-full"
                style={{ width: `${progress}%` }}
                transition={{ ease: 'easeOut', duration: 0.1 }}
              />
            </div>

            {/* Reactive Status Phrase */}
            <AnimatePresence mode="wait">
              <motion.p
                key={statusIdx}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
                className="text-xs sm:text-sm uppercase tracking-[0.22em] text-[#C7C3C3] font-medium"
              >
                {STATUS_MESSAGES[statusIdx]}
              </motion.p>
            </AnimatePresence>
          </div>

          {/* Bottom Craft Credit */}
          <div className="absolute bottom-6 text-[11px] tracking-[0.18em] uppercase text-white/40">
            Crafted by <span className="text-[#D9BC72]">QuolyTech®</span> • Tirana, Albania
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
