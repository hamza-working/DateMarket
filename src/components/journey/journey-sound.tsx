"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { createSfx, type Effect, type Sfx } from "./sfx";
import { useElementVisible } from "./use-element-visible";

/** Which sound plays when a scene becomes the current one. */
const SCENE_EFFECTS: Record<string, Effect> = {
  oasis: "wind",
  heritage: "wind",
  harvest: "rustle",
  varieties: "chime",
  world: "chimeHigh",
  quality: "tick",
  table: "warm",
};

const MIN_GAP_MS = 700;

interface JourneySoundProps {
  containerId: string;
  enableLabel: string;
  disableLabel: string;
}

/**
 * Opt-in sound effects for the journey. Off by default, never persisted, and silent
 * until the visitor presses the button.
 */
export function JourneySound({
  containerId,
  enableLabel,
  disableLabel,
}: JourneySoundProps) {
  const [enabled, setEnabled] = useState(false);
  const sfxRef = useRef<Sfx | null>(null);
  const visible = useElementVisible(containerId);

  useEffect(() => {
    if (!enabled) return;
    let current = "";
    let lastPlayed = 0;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting || entry.target.id === current) continue;
          current = entry.target.id;
          const effect = SCENE_EFFECTS[current];
          const now = performance.now();
          if (effect && now - lastPlayed > MIN_GAP_MS && !document.hidden) {
            lastPlayed = now;
            sfxRef.current?.play(effect);
          }
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    for (const id of Object.keys(SCENE_EFFECTS)) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [enabled]);

  useEffect(() => {
    return () => {
      sfxRef.current?.dispose();
      sfxRef.current = null;
    };
  }, []);

  const toggle = () => {
    if (!enabled) {
      // Audio must be unlocked inside the click handler (required by iOS Safari).
      sfxRef.current ??= createSfx();
      sfxRef.current.unlock();
      sfxRef.current.play("tick");
    }
    setEnabled((value) => !value);
  };

  if (!visible) return null;

  const Icon = enabled ? Volume2 : VolumeX;

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={enabled}
      aria-label={enabled ? disableLabel : enableLabel}
      title={enabled ? disableLabel : enableLabel}
      className={cn(
        "fixed bottom-4 end-4 z-40 flex size-12 items-center justify-center rounded-full border shadow-lift backdrop-blur transition-colors",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400",
        enabled
          ? "border-gold-400 bg-gold-400 text-brand-950"
          : "border-ivory/40 bg-brand-950/70 text-ivory hover:bg-brand-950/90",
      )}
    >
      <Icon className="size-5" aria-hidden="true" />
    </button>
  );
}
