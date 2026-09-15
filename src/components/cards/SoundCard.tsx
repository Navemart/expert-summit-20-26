"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { media, soundCard } from "@/data/event";
import { cn } from "@/lib/utils";

export function SoundCard({ className }: { className?: string }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    // Belt-and-suspenders: some browsers resume media playback from bfcache
    // or HMR remounts — force a silent, paused starting state every mount.
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }
    return () => {
      audio?.pause();
    };
  }, []);

  function toggle() {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      audio.play().catch(() => {
        // asset likely missing until the real file is added — fail silently
      });
      setPlaying(true);
    }
  }

  return (
    <Card className={cn("relative min-h-[220px]", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element -- next/image's optimizer can stall on local assets in dev; plain img renders reliably */}
      <img
        src={media.images.soundAmbience}
        alt={soundCard.title}
        className="absolute inset-0 h-full w-full object-cover animate-kenburns"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/15" />

      <div className="relative z-10 flex h-full flex-col justify-between p-6 sm:p-7">
        <div>
          <h3 className="font-display text-xl font-black text-white">
            {soundCard.title}
          </h3>
          <p className="mt-1.5 text-sm text-white/85">{soundCard.description}</p>
        </div>

        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 font-mono text-xs text-white/85">
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                playing ? "bg-accent" : "bg-white/40"
              }`}
            />
            {playing ? "מתנגן" : "כבוי"}
          </span>
          <button
            onClick={toggle}
            aria-pressed={playing}
            aria-label={playing ? "עצירת הסאונד" : "הפעלת הסאונד"}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-foreground transition-transform hover:scale-105 active:scale-95"
          >
            {playing ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <audio ref={audioRef} src={media.audio.calmWind} loop preload="none" />
    </Card>
  );
}
