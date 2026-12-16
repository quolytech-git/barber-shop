import { motion } from 'framer-motion';

interface BarberPoleIconProps {
  size?: number;
  className?: string;
}

export default function BarberPoleIcon({ size = 28, className = '' }: BarberPoleIconProps) {
  return (
    <svg
      width={size}
      height={size * 1.45}
      viewBox="0 0 36 52"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Top finial cap */}
      <circle cx="18" cy="4.5" r="2.5" fill="#D9BC72" />
      <path d="M9 10C9 7.8 13 6 18 6C23 6 27 7.8 27 10H9Z" fill="#D9BC72" />
      <rect x="7.5" y="10" width="21" height="2.8" rx="1.4" fill="#FFFFFF" />

      {/* Glass cylinder clip */}
      <defs>
        <clipPath id="barber-pole-clip">
          <rect x="10" y="13" width="16" height="26" rx="1.5" />
        </clipPath>
      </defs>

      <rect x="10" y="13" width="16" height="26" rx="1.5" fill="#1F1F1C" />

      {/* Continuous spinning helical stripes */}
      <g clipPath="url(#barber-pole-clip)">
        <motion.g
          animate={{ y: [0, -16] }}
          transition={{ duration: 1.35, repeat: Infinity, ease: 'linear' }}
        >
          {[-16, -8, 0, 8, 16, 24, 32, 40].map((yPos, idx) => (
            <polygon
              key={yPos}
              points={`6,${yPos + 6} 30,${yPos - 2} 30,${yPos + 2.5} 6,${yPos + 10.5}`}
              fill={idx % 2 === 0 ? '#D9BC72' : '#FFFFFF'}
              opacity={idx % 2 === 0 ? 0.96 : 0.92}
            />
          ))}
        </motion.g>
        {/* Glass reflection highlight */}
        <rect
          x="12"
          y="13"
          width="3"
          height="26"
          fill="url(#pole-shine)"
          opacity="0.35"
        />
      </g>

      <defs>
        <linearGradient id="pole-shine" x1="12" y1="13" x2="15" y2="13" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFFFFF" stopOpacity="0.85" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Cylinder border */}
      <rect
        x="10"
        y="13"
        width="16"
        height="26"
        rx="1.5"
        stroke="rgba(255,255,255,0.45)"
        strokeWidth="1"
      />

      {/* Bottom finial cap */}
      <rect x="7.5" y="39.2" width="21" height="2.8" rx="1.4" fill="#FFFFFF" />
      <path d="M9 42C9 44.2 13 46 18 46C23 46 27 44.2 27 42H9Z" fill="#D9BC72" />
      <circle cx="18" cy="47.5" r="2.2" fill="#D9BC72" />
    </svg>
  );
}
