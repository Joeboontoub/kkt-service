// Decorative circuit traces that "draw" themselves, with glowing nodes.
const paths = [
  { d: "M0 120 H220 L260 80 H520 L560 120 H760", color: "var(--color-volt-500)", delay: "0s" },
  { d: "M0 300 H140 L200 240 H420 L470 290 H900", color: "var(--color-orchid-500)", delay: "0.6s" },
  { d: "M1440 180 H1180 L1130 230 H900 L860 190 H700", color: "var(--color-ember-500)", delay: "1.2s" },
  { d: "M1440 420 H1260 L1210 370 H1000 L960 410 H820", color: "var(--color-gold-400)", delay: "1.8s" },
];

const nodes = [
  { cx: 760, cy: 120, color: "var(--color-volt-400)" },
  { cx: 900, cy: 290, color: "var(--color-orchid-400)" },
  { cx: 700, cy: 190, color: "var(--color-ember-400)" },
  { cx: 820, cy: 410, color: "var(--color-gold-400)" },
];

export default function CircuitLines({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 520"
      preserveAspectRatio="xMidYMid slice"
      className={`pointer-events-none ${className}`}
      fill="none"
    >
      <defs>
        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      {paths.map((p) => (
        <g key={p.d} filter="url(#glow)">
          <path d={p.d} stroke={p.color} strokeOpacity="0.15" strokeWidth="1.5" />
          <path
            d={p.d}
            stroke={p.color}
            strokeWidth="1.5"
            strokeLinecap="round"
            pathLength={1}
            strokeDasharray="0.12 0.88"
            strokeDashoffset={1}
            style={{ animation: `dash 3.5s linear ${p.delay} infinite` }}
          />
        </g>
      ))}
      {nodes.map((n) => (
        <circle key={`${n.cx}-${n.cy}`} cx={n.cx} cy={n.cy} r="4" fill={n.color} filter="url(#glow)" />
      ))}
    </svg>
  );
}
