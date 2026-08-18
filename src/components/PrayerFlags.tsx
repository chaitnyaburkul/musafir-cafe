const COLORS = [
  "oklch(0.62 0.16 30)",
  "oklch(0.82 0.13 90)",
  "oklch(0.7 0.11 150)",
  "oklch(0.88 0.02 85)",
  "oklch(0.6 0.11 240)",
];

export function PrayerFlags({ count = 16 }: { count?: number }) {
  const width = 1000;
  const gap = width / (count + 1);

  return (
    <svg
      viewBox={`0 0 ${width} 60`}
      className="h-12 w-full"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d={`M0 6 Q ${width / 2} 40 ${width} 6`}
        fill="none"
        stroke="oklch(0.93 0.023 85 / 35%)"
        strokeWidth="1.5"
      />
      {Array.from({ length: count }).map((_, i) => {
        const t = (i + 1) / (count + 1);
        const x = gap * (i + 1);
        // point on the quadratic curve
        const y = 2 * (1 - t) * t * 40 + t * t * 6 + (1 - t) * (1 - t) * 6;
        return (
          <g
            key={i}
            className="animate-sway"
            style={{ animationDelay: `${-(i % 5) * 0.55}s`, transformOrigin: `${x}px ${y}px` }}
          >
            <path
              d={`M${x - 9} ${y} L${x + 9} ${y} L${x + 9} ${y + 22} L${x} ${y + 17} L${x - 9} ${y + 22} Z`}
              fill={COLORS[i % COLORS.length]}
              opacity="0.85"
            />
          </g>
        );
      })}
    </svg>
  );
}
