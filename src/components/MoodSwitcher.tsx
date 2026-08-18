import { CloudRain, Moon, Snowflake, Sun, Sunset } from "lucide-react";

export type Mood = "dusk" | "monsoon" | "snowfall" | "sunset" | "midnight";

const MOODS: { value: Mood; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { value: "dusk", label: "dusk", icon: Sunset },
  { value: "monsoon", label: "monsoon", icon: CloudRain },
  { value: "snowfall", label: "snow", icon: Snowflake },
  { value: "sunset", label: "sunset", icon: Sun },
  { value: "midnight", label: "midnight", icon: Moon },
];

export function MoodSwitcher({ mood, onChange }: { mood: Mood; onChange: (m: Mood) => void }) {
  return (
    <div className="flex items-center gap-1.5 rounded-full border border-border bg-card/60 px-2 py-1.5 backdrop-blur-sm">
      {MOODS.map(({ value, label, icon: Icon }) => {
        const active = mood === value;
        return (
          <button
            key={value}
            type="button"
            onClick={() => onChange(value)}
            aria-pressed={active}
            title={label}
            className={`grid size-7 place-items-center rounded-full transition-all ${
              active
                ? "bg-primary text-primary-foreground shadow"
                : "text-muted-foreground hover:text-card-foreground"
            }`}
          >
            <Icon className="size-3.5" />
            <span className="sr-only">{label}</span>
          </button>
        );
      })}
    </div>
  );
}
