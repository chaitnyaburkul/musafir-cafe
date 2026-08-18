import { createFileRoute } from "@tanstack/react-router";
import { Instagram, Mail, Music2 } from "lucide-react";
import { useState } from "react";

import heroImage from "@/assets/musafir-hero.jpg";
import { PrayerFlags } from "@/components/PrayerFlags";
import { CafeJukebox } from "@/components/CafeJukebox";
import { MoodSwitcher, type Mood } from "@/components/MoodSwitcher";
import { WeatherLayer } from "@/components/WeatherLayer";
import {
  CONTACT_EMAIL,
  INSTAGRAM_URL,
  SPOTIFY_PLAYLIST_URL,
  YOUTUBE_MUSIC_URL,
} from "@/lib/radio";

const TITLE = "मुसाफ़िर कैफ़े — Musafir Cafe | always-on mountain radio";
const DESCRIPTION =
  "A cozy always-on radio station from a foggy mountain cafe. Lo-fi, old Bollywood road-trip songs and Himalayan folk-fusion, open all hours.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MusafirCafe,
});

function MusafirCafe() {
  const [mood, setMood] = useState<Mood>("dusk");

  return (
    <main className="relative min-h-screen overflow-hidden" data-mood={mood}>
      {/* illustrated backdrop */}
      <div className="absolute inset-0 grain transition-all duration-1000">
        <img
          src={heroImage}
          alt="Illustration of a lantern-lit mountain cafe with a steaming kettle, sleeping dog and prayer flags above a foggy Himalayan valley"
          width={1920}
          height={1088}
          className="size-full object-cover object-[65%_center] brightness-125 saturate-110 transition-all duration-1000 md:object-center"
          style={{
            filter:
              mood === "midnight"
                ? "brightness(0.55) saturate(0.85)"
                : mood === "monsoon"
                  ? "brightness(0.75) saturate(0.9)"
                  : mood === "snowfall"
                    ? "brightness(1.05) saturate(0.85)"
                    : mood === "sunset"
                      ? "brightness(1.1) saturate(1.15) hue-rotate(-12deg)"
                      : "brightness(1.25) saturate(1.1)",
          }}
        />
        <div
          className="absolute inset-0 transition-all duration-1000"
          style={{
            background:
              mood === "monsoon"
                ? "radial-gradient(ellipse 75% 65% at 50% 20%, transparent, oklch(0.18 0.03 220) 100%)"
                : mood === "snowfall"
                  ? "radial-gradient(ellipse 75% 65% at 50% 20%, transparent, oklch(0.35 0.02 210) 100%)"
                  : mood === "sunset"
                    ? "radial-gradient(ellipse 80% 70% at 50% 25%, transparent, oklch(0.35 0.08 45 / 80%) 100%)"
                    : mood === "midnight"
                      ? "radial-gradient(ellipse 70% 60% at 50% 20%, transparent, oklch(0.1 0.02 240) 100%)"
                      : "radial-gradient(ellipse 75% 65% at 50% 20%, transparent, var(--dusk) 100%)",
            opacity: mood === "sunset" ? 0.75 : 0.55,
          }}
        />
        <div
          className="absolute inset-0 bg-gradient-to-b transition-all duration-1000"
          style={{
            background:
              mood === "sunset"
                ? "linear-gradient(to bottom, oklch(0.25 0.06 35 / 55%), transparent 50%, oklch(0.2 0.05 30 / 95%))"
                : "linear-gradient(to bottom, var(--background) / 55%, transparent, var(--background) / 95%)",
          }}
        />
        {/* drifting fog bands */}
        <div className="pointer-events-none absolute bottom-[30%] -left-[10%] h-40 w-[120%] animate-drift bg-gradient-to-b from-transparent via-fog/10 to-transparent blur-xl" />
        <div className="pointer-events-none absolute bottom-[12%] -left-[10%] h-28 w-[120%] animate-drift bg-gradient-to-b from-transparent via-fog/10 to-transparent blur-2xl [animation-direction:reverse] [animation-duration:30s]" />
        {/* lantern glow + kettle steam */}
        <div
          className="pointer-events-none absolute left-[18%] top-[28%] size-40 animate-flicker rounded-full blur-md transition-all duration-1000"
          style={{
            background:
              mood === "midnight"
                ? "radial-gradient(circle, color-mix(in oklab, var(--lantern) 70%, transparent), transparent 60%)"
                : "radial-gradient(circle, color-mix(in oklab, var(--lantern) 45%, transparent), transparent 70%)",
            transform: mood === "midnight" ? "scale(1.25)" : "scale(1)",
          }}
        />
        <div className="pointer-events-none absolute left-[16%] top-[62%] h-16 w-8 animate-steam rounded-full bg-fog/25 blur-md" />
        <div
          className="pointer-events-none absolute left-[19%] top-[64%] h-14 w-6 animate-steam rounded-full bg-fog/20 blur-md"
          style={{ animationDelay: "1.8s" }}
        />
        <WeatherLayer mood={mood} />
      </div>

      {/* content */}
      <div className="absolute right-4 top-4 z-20 animate-fade-up opacity-40 transition-opacity duration-300 hover:opacity-100 md:right-6 md:top-6">
        <MoodSwitcher mood={mood} onChange={setMood} />
      </div>

      <div className="relative z-10 mx-auto flex min-h-screen max-w-2xl flex-col items-center px-5 pb-14 pt-8 md:justify-between">
        <div className="flex w-full animate-fade-up items-start justify-center gap-3">
          <PrayerFlags />
        </div>

        <header className="mt-6 animate-fade-up text-center [animation-delay:120ms]">
          <h1 className="font-display text-glow text-[clamp(2.6rem,9vw,4.25rem)] leading-tight text-primary">
            मुसाफ़िर कैफ़े
          </h1>
          <p className="mt-3 font-mono text-[0.72rem] uppercase tracking-[0.32em] text-muted-foreground">
            musafir cafe · <span className="text-accent">open above the clouds</span>
          </p>
        </header>

        <div className="mt-auto w-full" />

        <div className="w-full animate-fade-up [animation-delay:260ms]">
          <div className="flex justify-center">
            <CafeJukebox />
          </div>

          <div className="mx-auto mt-4 flex max-w-md gap-3">
            <a
              href={SPOTIFY_PLAYLIST_URL}
              target="_blank"
              rel="noreferrer noopener"
              className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-border px-3 py-3 text-sm font-medium transition-colors hover:border-primary hover:bg-primary/10"
            >
              <Music2 className="size-4" /> Spotify
            </a>
            <a
              href={YOUTUBE_MUSIC_URL}
              target="_blank"
              rel="noreferrer noopener"
              className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-border px-3 py-3 text-sm font-medium transition-colors hover:border-primary hover:bg-primary/10"
            >
              <Music2 className="size-4" /> YT Music
            </a>
          </div>

          <p className="mx-auto mt-6 max-w-sm text-center text-sm leading-relaxed text-muted-foreground">
            Pull up a bench. The kettle's on, the fog rolls in, and the road can wait a while.
          </p>
        </div>

        <footer className="mt-8 flex flex-col items-center gap-2 text-xs text-muted-foreground">
          <div className="flex items-center gap-4">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="flex items-center gap-1.5 transition-colors hover:text-primary"
            >
              <Mail className="size-3.5" /> {CONTACT_EMAIL}
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer noopener"
              className="flex items-center gap-1.5 transition-colors hover:text-primary"
            >
              <Instagram className="size-3.5" /> @musafircafe
            </a>
          </div>
          <p className="font-mono tracking-[0.18em] uppercase">open all hours · no last call</p>
        </footer>
      </div>
    </main>
  );
}
