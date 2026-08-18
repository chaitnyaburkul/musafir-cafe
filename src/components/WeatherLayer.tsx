import { useMemo } from "react";
import type { Mood } from "./MoodSwitcher";

export function WeatherLayer({ mood }: { mood: Mood }) {
  const particles = useMemo(() => {
    const count = mood === "snowfall" ? 48 : mood === "monsoon" ? 64 : 0;
    return Array.from({ length: count }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 4}s`,
      duration: `${1.5 + Math.random() * 2.5}s`,
      size: mood === "snowfall" ? 1 + Math.random() * 2.5 : 1 + Math.random(),
      opacity: 0.3 + Math.random() * 0.5,
    }));
  }, [mood]);

  if (mood === "monsoon") {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {particles.map((p) => (
          <span
            key={p.id}
            className="absolute top-0 h-16 w-px origin-top animate-rain bg-gradient-to-b from-transparent via-fog/60 to-transparent"
            style={{
              left: p.left,
              animationDelay: p.delay,
              animationDuration: p.duration,
              opacity: p.opacity,
            }}
          />
        ))}
      </div>
    );
  }

  if (mood === "snowfall") {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {particles.map((p) => (
          <span
            key={p.id}
            className="absolute -top-2 animate-snow rounded-full bg-fog shadow-[0_0_4px_rgba(255,255,255,0.4)]"
            style={{
              left: p.left,
              width: p.size,
              height: p.size,
              animationDelay: p.delay,
              animationDuration: p.duration,
              opacity: p.opacity,
            }}
          />
        ))}
      </div>
    );
  }

  if (mood === "midnight") {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {Array.from({ length: 32 }).map((_, i) => (
          <span
            key={i}
            className="absolute animate-twinkle rounded-full bg-fog"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 70}%`,
              width: 1 + Math.random() * 2,
              height: 1 + Math.random() * 2,
              animationDelay: `${Math.random() * 4}s`,
              animationDuration: `${2 + Math.random() * 3}s`,
              opacity: 0.2 + Math.random() * 0.6,
            }}
          />
        ))}
      </div>
    );
  }

  return null;
}
