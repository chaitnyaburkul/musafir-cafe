import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ChevronDown,
  ListMusic,
  Music4,
  Pause,
  Play,
  Shuffle,
  SkipBack,
  SkipForward,
} from "lucide-react";

import { SONG_LISTS, songsFor, thumbUrl, type Song, type SongList } from "@/lib/songs";

type YTPlayer = {
  loadVideoById: (id: string) => void;
  cueVideoById: (id: string) => void;
  playVideo: () => void;
  pauseVideo: () => void;
  getCurrentTime: () => number;
  getDuration: () => number;
  destroy: () => void;
};

declare global {
  interface Window {
    YT?: { Player: new (el: HTMLElement, opts: unknown) => YTPlayer; PlayerState: { ENDED: number; PLAYING: number; PAUSED: number } };
    onYouTubeIframeAPIReady?: () => void;
  }
}

function loadYouTubeApi(): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();
  if (window.YT?.Player) return Promise.resolve();
  return new Promise((resolve) => {
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      prev?.();
      resolve();
    };
    if (!document.getElementById("yt-iframe-api")) {
      const tag = document.createElement("script");
      tag.id = "yt-iframe-api";
      tag.src = "https://www.youtube.com/iframe_api";
      document.head.appendChild(tag);
    }
  });
}

function fmt(sec: number) {
  if (!Number.isFinite(sec) || sec <= 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export function CafeJukebox() {
  const [list, setList] = useState<SongList | "all">("trending");
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [duration, setDuration] = useState(0);
  const [musafirs, setMusafirs] = useState(27);

  const queue = useMemo(() => songsFor(list), [list]);
  const song: Song = queue[index] ?? queue[0]!;
  /** hosted file -> real audio element -> keeps playing in the background */
  const usesFile = Boolean(song.src);

  const playerRef = useRef<YTPlayer | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const holderRef = useRef<HTMLDivElement>(null);
  const readyRef = useRef(false);
  const wantPlayRef = useRef(false);
  const playingRef = useRef(false);
  playingRef.current = playing;

  const next = useCallback(() => {
    setIndex((i) => (i + 1) % queue.length);
    wantPlayRef.current = true;
  }, [queue.length]);

  const prev = useCallback(() => {
    setIndex((i) => (i - 1 + queue.length) % queue.length);
    wantPlayRef.current = true;
  }, [queue.length]);

  const shuffle = () => {
    setIndex(Math.floor(Math.random() * queue.length));
    wantPlayRef.current = true;
  };

  const toggle = useCallback(() => {
    if (audioRef.current && audioRef.current.src) {
      if (playingRef.current) audioRef.current.pause();
      else void audioRef.current.play();
      return;
    }
    const p = playerRef.current;
    if (!p) return;
    if (playingRef.current) p.pauseVideo();
    else p.playVideo();
  }, []);

  // build the youtube fallback engine once
  useEffect(() => {
    let cancelled = false;
    void loadYouTubeApi().then(() => {
      if (cancelled || !holderRef.current || playerRef.current || !window.YT) return;
      playerRef.current = new window.YT.Player(holderRef.current, {
        height: "100%",
        width: "100%",
        videoId: song.id,
        playerVars: { rel: 0, playsinline: 1, modestbranding: 1 },
        events: {
          onReady: () => {
            readyRef.current = true;
          },
          onStateChange: (e: { data: number }) => {
            const S = window.YT!.PlayerState;
            if (e.data === S.ENDED) next();
            if (e.data === S.PLAYING) setPlaying(true);
            if (e.data === S.PAUSED) setPlaying(false);
          },
        },
      });
    });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // swap track across whichever engine this song needs
  useEffect(() => {
    setProgress(0);
    setElapsed(0);
    setDuration(0);
    const audio = audioRef.current;
    const p = playerRef.current;
    const shouldPlay = wantPlayRef.current || playingRef.current;

    if (usesFile && audio) {
      p?.pauseVideo();
      audio.src = song.src!;
      audio.load();
      if (shouldPlay) void audio.play().catch(() => setPlaying(false));
    } else {
      if (audio) {
        audio.pause();
        audio.removeAttribute("src");
      }
      if (p && readyRef.current) {
        if (shouldPlay) p.loadVideoById(song.id);
        else p.cueVideoById(song.id);
      }
    }
    wantPlayRef.current = false;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [song.id, song.src]);

  // lock-screen / notification controls + metadata
  useEffect(() => {
    if (typeof navigator === "undefined" || !("mediaSession" in navigator)) return;
    const ms = navigator.mediaSession;
    ms.metadata = new MediaMetadata({
      title: song.title,
      artist: song.artist,
      album: "मुसाफ़िर कैफ़े · Musafir Cafe Radio",
      artwork: [
        { src: thumbUrl(song), sizes: "320x180", type: "image/jpeg" },
        { src: "/favicon.png", sizes: "64x64", type: "image/png" },
      ],
    });
    ms.setActionHandler("play", () => toggle());
    ms.setActionHandler("pause", () => toggle());
    ms.setActionHandler("previoustrack", () => prev());
    ms.setActionHandler("nexttrack", () => next());
    return () => {
      ms.setActionHandler("play", null);
      ms.setActionHandler("pause", null);
      ms.setActionHandler("previoustrack", null);
      ms.setActionHandler("nexttrack", null);
    };
  }, [song, toggle, prev, next]);

  useEffect(() => {
    if (typeof navigator === "undefined" || !("mediaSession" in navigator)) return;
    navigator.mediaSession.playbackState = playing ? "playing" : "paused";
  }, [playing]);

  // progress ticker
  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => {
      const audio = audioRef.current;
      const source =
        audio && audio.src
          ? { t: audio.currentTime, d: audio.duration }
          : playerRef.current
            ? { t: playerRef.current.getCurrentTime(), d: playerRef.current.getDuration() }
            : null;
      if (!source) return;
      const { t, d } = source;
      setElapsed(t);
      setDuration(Number.isFinite(d) ? d : 0);
      setProgress(Number.isFinite(d) && d > 0 ? (t / d) * 100 : 0);
    }, 500);
    return () => clearInterval(id);
  }, [playing]);

  useEffect(() => {
    const id = setInterval(() => {
      setMusafirs((c) => Math.max(6, Math.min(64, c + (Math.random() > 0.5 ? 1 : -1))));
    }, 4000);
    return () => clearInterval(id);
  }, []);

  const pickSong = (i: number) => {
    setIndex(i);
    wantPlayRef.current = true;
  };

  return (
    <div className="w-full max-w-md">
      {/* hidden engines */}
      <audio
        ref={audioRef}
        preload="metadata"
        playsInline
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={next}
        className="hidden"
      />
      <div className="pointer-events-none absolute size-0 overflow-hidden opacity-0">
        <div ref={holderRef} />
      </div>

      <div className="mb-2 flex items-center justify-center gap-2 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground">
        <span className="size-1.5 animate-pulse rounded-full bg-primary" />
        {musafirs} musafirs resting here
      </div>

      <div className="rounded-2xl border border-border bg-card/80 p-3 shadow-2xl backdrop-blur-md">
        <div className="flex items-center gap-3">
          <span className="relative grid size-12 shrink-0 place-items-center overflow-hidden rounded-xl bg-black/30">
            <img
              src={thumbUrl(song)}
              alt=""
              className="size-full object-cover"
              loading="lazy"
            />
            <Music4
              className={`absolute size-5 text-primary drop-shadow ${playing ? "animate-pulse" : ""}`}
            />
          </span>

          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-card-foreground">{song.title}</p>
            <p className="truncate font-mono text-[0.65rem] uppercase tracking-[0.18em] text-muted-foreground">
              {song.artist} · {usesFile ? "plays in background" : "musafir cafe radio"}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-1">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous song"
              className="grid size-8 place-items-center rounded-full text-muted-foreground transition-colors hover:text-primary"
            >
              <SkipBack className="size-4" />
            </button>
            <button
              type="button"
              onClick={toggle}
              aria-label={playing ? "Pause" : "Play"}
              className="grid size-10 place-items-center rounded-full bg-primary text-primary-foreground transition-transform hover:scale-105"
            >
              {playing ? <Pause className="size-4" /> : <Play className="size-4 translate-x-px" />}
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next song"
              className="grid size-8 place-items-center rounded-full text-muted-foreground transition-colors hover:text-primary"
            >
              <SkipForward className="size-4" />
            </button>
          </div>
        </div>

        <div className="mt-3 flex items-center gap-2">
          <span className="font-mono text-[0.6rem] text-muted-foreground">{fmt(elapsed)}</span>
          <div className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-primary transition-[width] duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="font-mono text-[0.6rem] text-muted-foreground">{fmt(duration)}</span>
        </div>

        <div className="mt-2 flex items-center justify-between">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="flex items-center gap-1.5 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-primary"
            aria-expanded={open}
          >
            {open ? <ChevronDown className="size-3" /> : <ListMusic className="size-3" />}
            {open ? "hide list" : `${queue.length} songs on the shelf`}
          </button>
          <button
            type="button"
            onClick={shuffle}
            className="flex items-center gap-1.5 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-primary"
          >
            <Shuffle className="size-3" /> shuffle
          </button>
        </div>

        {open ? (
          <div className="mt-3 border-t border-border pt-3">
            <div className="flex gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {SONG_LISTS.map((l) => {
                const active = l.slug === list;
                return (
                  <button
                    key={l.slug}
                    type="button"
                    onClick={() => {
                      setList(l.slug);
                      setIndex(0);
                    }}
                    aria-pressed={active}
                    className={`shrink-0 rounded-full px-2.5 py-1 text-[0.6rem] whitespace-nowrap uppercase tracking-[0.12em] transition-colors ${
                      active
                        ? "bg-primary text-primary-foreground"
                        : "border border-border text-muted-foreground hover:border-primary/60"
                    }`}
                  >
                    {l.label}
                  </button>
                );
              })}
            </div>

            <ul className="mt-2 max-h-56 overflow-y-auto pr-1">
              {queue.map((s, i) => {
                const active = i === index;
                return (
                  <li key={`${s.id}-${i}`}>
                    <button
                      type="button"
                      onClick={() => pickSong(i)}
                      className={`flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-xs transition-colors ${
                        active
                          ? "bg-primary/15 text-primary"
                          : "text-muted-foreground hover:bg-white/5 hover:text-card-foreground"
                      }`}
                    >
                      <span className="w-5 shrink-0 font-mono text-[0.6rem] opacity-60">
                        {i + 1}
                      </span>
                      <span className="min-w-0 flex-1 truncate">{s.title}</span>
                      <span className="shrink-0 truncate font-mono text-[0.6rem] opacity-60">
                        {s.artist}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ) : null}
      </div>
    </div>
  );
}
