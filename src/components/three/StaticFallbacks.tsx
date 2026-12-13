import type { StageThemeConfig } from '../../data/businessData';

export function StaticMandapFallback({
  title = "Antony's Kalyana Veedu",
  subtitle = 'South Indian Wedding Mandap & Celebration Architecture',
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <div className="relative w-full h-full flex items-center justify-center bg-gradient-to-b from-[#3B0916] via-[#2A0610] to-[#1D040B] overflow-hidden select-none">
      <svg
        viewBox="0 0 800 500"
        className="w-full h-full max-w-4xl opacity-85"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="mandapGlow" cx="50%" cy="48%" r="45%">
            <stop offset="0%" stopColor="#F2DFB2" stopOpacity="0.45" />
            <stop offset="60%" stopColor="#D9B36C" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#2A0610" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="800" height="500" fill="url(#mandapGlow)" />
        {/* Canopy roof */}
        <path
          d="M170 120 L630 120 L590 92 L210 92 Z"
          fill="#5C1124"
          stroke="#D9B36C"
          strokeWidth="3"
        />
        <path d="M290 92 L510 92 L465 65 L335 65 Z" fill="#7A1931" stroke="#D9B36C" strokeWidth="2" />
        <polygon points="400,36 416,65 384,65" fill="#D9B36C" />
        {/* Four traditional pillars */}
        {[200, 285, 515, 600].map((x) => (
          <g key={x}>
            <rect x={x - 12} y="120" width="24" height="260" rx="4" fill="#F2E7D5" stroke="#D9B36C" strokeWidth="2" />
            <rect x={x - 18} y="370" width="36" height="18" fill="#D9B36C" />
          </g>
        ))}
        {/* Floral garland arcs */}
        <path
          d="M200 135 Q300 205 400 135 Q500 205 600 135"
          fill="none"
          stroke="#E67E22"
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray="4 10"
        />
        <path
          d="M200 142 Q300 212 400 142 Q500 212 600 142"
          fill="none"
          stroke="#FAF6EE"
          strokeWidth="6"
          strokeDasharray="2 8"
        />
        {/* Bridal throne */}
        <rect x="330" y="290" width="140" height="75" rx="16" fill="#FAF6EE" stroke="#D9B36C" strokeWidth="4" />
        {/* Mandap plinth */}
        <rect x="140" y="388" width="520" height="32" rx="4" fill="#F2E7D5" stroke="#D9B36C" strokeWidth="2" />
        <rect x="310" y="388" width="180" height="90" fill="#7A1931" opacity="0.85" />
        {/* Kuthuvilakku lamps */}
        {[155, 645].map((x) => (
          <g key={x}>
            <line x1={x} y1="305" x2={x} y2="395" stroke="#D9B36C" strokeWidth="6" />
            <ellipse cx={x} cy="395" rx="20" ry="6" fill="#D9B36C" />
            <circle cx={x} cy="295" r="9" fill="#FFBE55" />
          </g>
        ))}
      </svg>
      <div className="sr-only">
        {title} — {subtitle}
      </div>
    </div>
  );
}

export function StaticStageThemeFallback({ theme }: { theme: StageThemeConfig }) {
  return (
    <div
      className="w-full h-full flex flex-col items-center justify-center p-6 text-center rounded-2xl"
      style={{
        background: `radial-gradient(circle at 50% 35%, ${theme.uplightColor}33, #24060E 75%)`,
      }}
    >
      <svg viewBox="0 0 640 360" className="w-full max-w-lg" aria-hidden="true">
        <rect x="70" y="45" width="500" height="230" rx="8" fill={theme.drapePrimary} opacity="0.92" />
        <rect x="130" y="45" width="380" height="24" fill={theme.drapeSecondary} />
        <rect x="210" y="45" width="22" height="230" fill={theme.pillarColor} stroke={theme.pillarAccent} strokeWidth="2" />
        <rect x="408" y="45" width="22" height="230" fill={theme.pillarColor} stroke={theme.pillarAccent} strokeWidth="2" />
        <path
          d="M220 75 Q320 140 420 75"
          fill="none"
          stroke={theme.floralColors[0]}
          strokeWidth="12"
          strokeDasharray="5 9"
        />
        <rect x="260" y="200" width="120" height="62" rx="12" fill="#FAF4E8" stroke={theme.drapeSecondary} strokeWidth="3" />
        <rect x="50" y="275" width="540" height="36" rx="4" fill="#EFE6D6" />
        <rect x="170" y="275" width="300" height="14" fill={theme.carpetColor} />
      </svg>
      <p className="mt-2 text-sm text-[#F2DFB2]">
        Concept preview: <strong className="font-semibold">{theme.name}</strong>
      </p>
    </div>
  );
}
