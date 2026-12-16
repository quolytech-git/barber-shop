import { motion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';

interface WatermarkMarqueeProps {
  text: string;
  Icon: LucideIcon;
  speedSeconds?: number;
  reverse?: boolean;
  variant?: 'watermark' | 'gold-ribbon';
  className?: string;
}

export default function WatermarkMarquee({
  text,
  Icon,
  speedSeconds = 26,
  reverse = false,
  variant = 'watermark',
  className = '',
}: WatermarkMarqueeProps) {
  const items = Array.from({ length: 8 });

  if (variant === 'gold-ribbon') {
    return (
      <div
        className={`w-full overflow-hidden bg-[#D9BC72] py-2.5 shadow-[0_12px_40px_rgba(0,0,0,0.65)] border-y border-black/15 select-none ${className}`}
      >
        <motion.div
          className="flex w-max items-center"
          animate={{ x: reverse ? ['-50%', '0%'] : ['0%', '-50%'] }}
          transition={{ duration: speedSeconds, repeat: Infinity, ease: 'linear' }}
        >
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center shrink-0">
              {items.map((_, idx) => (
                <div key={idx} className="flex items-center gap-5 px-5 shrink-0">
                  <span className="font-display text-[26px] sm:text-[28px] leading-[34px] tracking-[-0.03em] text-[#09090B] uppercase">
                    {text}
                  </span>
                  <Icon className="w-5 h-5 text-[#09090B] shrink-0" strokeWidth={2.1} />
                </div>
              ))}
            </div>
          ))}
        </motion.div>
      </div>
    );
  }

  return (
    <div
      className={`w-full overflow-hidden py-8 sm:py-12 select-none pointer-events-none ${className}`}
      aria-hidden="true"
    >
      <motion.div
        className="flex w-max items-center"
        animate={{ x: reverse ? ['-50%', '0%'] : ['0%', '-50%'] }}
        transition={{ duration: speedSeconds, repeat: Infinity, ease: 'linear' }}
      >
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center shrink-0">
            {items.map((_, idx) => (
              <div key={idx} className="flex items-center gap-8 sm:gap-12 px-5 sm:px-8 shrink-0">
                <span className="font-display text-[84px] sm:text-[136px] md:text-[168px] leading-[0.85] tracking-[-0.03em] text-white/[0.08] uppercase whitespace-nowrap">
                  {text}
                </span>
                <Icon
                  className="w-12 h-12 sm:w-20 sm:h-20 text-white/[0.08] shrink-0"
                  strokeWidth={1.3}
                />
              </div>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
