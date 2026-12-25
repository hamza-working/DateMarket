"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ArrowRight, ChevronDown, Volume2, VolumeX } from "lucide-react";
import { Scene } from "@/components/journey/scene";
import { createSfx, type Effect, type Sfx } from "@/components/journey/sfx";
import { cn } from "@/lib/utils/cn";
import "./world.css";
import {
  SCENE_SCROLL_VH,
  activeScene,
  sceneCoordinate,
  sceneFrame,
} from "./world-math";

export interface WorldScene {
  id: string;
  kicker: string;
  title: string;
  body?: string;
  image: { src: string; alt: string };
  /** Optional portrait picture used on phones. */
  imageMobile?: string;
  /** Optional camera clip scrubbed by scroll (muted mp4 with frequent keyframes). */
  video?: { src: string; mobileSrc?: string };
  /** CSS transform-origin: the point the camera dives toward. */
  focus?: string;
  effect?: Effect;
  label: string;
}

interface ScrollWorldProps {
  scenes: readonly WorldScene[];
  progressLabel: string;
  scrollHint: string;
  sound: { enable: string; disable: string };
  cta: { label: string; href: string };
}

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function subscribeMotion(callback: () => void) {
  const query = window.matchMedia(REDUCED_MOTION);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

/**
 * Scroll fly-through. With motion allowed it is a pinned stage whose scenes the camera dives into one after
 * another; without JavaScript or with "reduce motion" it is an ordinary stack of full-screen sections
 * carrying exactly the same content.
 */
export function ScrollWorld({
  scenes,
  progressLabel,
  scrollHint,
  sound,
  cta,
}: ScrollWorldProps) {
  const animated = useSyncExternalStore(
    subscribeMotion,
    () => !window.matchMedia(REDUCED_MOTION).matches,
    () => false,
  );

  if (!animated) {
    return (
      <div id="world">
        {scenes.map((scene, index) => (
          <Scene
            key={scene.id}
            id={scene.id}
            kicker={scene.kicker}
            title={scene.title}
            body={scene.body}
            image={{
              src: scene.image.src,
              alt: scene.image.alt,
              position: scene.focus ?? "50% 50%",
            }}
            headingLevel={index === 0 ? "h1" : "h2"}
            priority={index === 0}
          >
            {index === scenes.length - 1 && <CtaLink cta={cta} />}
          </Scene>
        ))}
      </div>
    );
  }

  return (
    <PinnedWorld
      scenes={scenes}
      progressLabel={progressLabel}
      scrollHint={scrollHint}
      sound={sound}
      cta={cta}
    />
  );
}

function CtaLink({ cta }: { cta: ScrollWorldProps["cta"] }) {
  return (
    <div className="mt-10">
      <Link
        href={cta.href}
        className="inline-flex items-center gap-2 rounded-full bg-gold-400 px-7 py-3.5 font-semibold text-brand-950 transition-colors hover:bg-gold-300"
      >
        {cta.label}
        <ArrowRight className="size-5 rtl:rotate-180" aria-hidden="true" />
      </Link>
    </div>
  );
}

function PinnedWorld({
  scenes,
  progressLabel,
  scrollHint,
  sound,
  cta,
}: ScrollWorldProps) {
  const count = scenes.length;
  const containerRef = useRef<HTMLDivElement>(null);
  const layerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const textRefs = useRef<(HTMLDivElement | null)[]>([]);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const barRef = useRef<HTMLDivElement>(null);
  const sfxRef = useRef<Sfx | null>(null);
  const [active, setActive] = useState(0);
  const [soundOn, setSoundOn] = useState(false);
  const soundOnRef = useRef(false);
  const activeRef = useRef(0);

  useEffect(() => {
    let frame = 0;

    const render = () => {
      frame = 0;
      const container = containerRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const progress = total > 0 ? -rect.top / total : 0;
      const s = sceneCoordinate(progress, count);

      for (let i = 0; i < count; i++) {
        const f = sceneFrame(s, i, count);
        const layer = layerRefs.current[i];
        if (layer) {
          layer.style.opacity = String(f.opacity);
          layer.style.transform = `scale(${f.scale.toFixed(4)})`;
          layer.style.visibility = f.opacity > 0 ? "visible" : "hidden";
        }
        const text = textRefs.current[i];
        if (text) {
          text.style.opacity = String(f.textOpacity);
          text.style.transform = `translate3d(0, ${f.textY.toFixed(1)}px, 0)`;
        }
        const video = videoRefs.current[i];
        if (
          video &&
          f.opacity > 0 &&
          Number.isFinite(video.duration) &&
          !video.seeking
        ) {
          const target = Math.min(1, Math.max(0, s - i)) * video.duration;
          if (Math.abs(video.currentTime - target) > 0.03)
            video.currentTime = target;
        }
      }

      barRef.current?.style.setProperty(
        "transform",
        `scaleX(${Math.min(1, Math.max(0, progress))})`,
      );

      const next = activeScene(s, count);
      if (next !== activeRef.current) {
        activeRef.current = next;
        setActive(next);
        const effect = scenes[next]?.effect;
        if (soundOnRef.current && effect && !document.hidden)
          sfxRef.current?.play(effect);
      }
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(render);
    };

    render();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [count, scenes]);

  useEffect(
    () => () => {
      sfxRef.current?.dispose();
      sfxRef.current = null;
    },
    [],
  );

  const toggleSound = () => {
    if (!soundOnRef.current) {
      // Audio must be unlocked inside the click handler (iOS Safari).
      sfxRef.current ??= createSfx();
      sfxRef.current.unlock();
      sfxRef.current.play("tick");
    }
    soundOnRef.current = !soundOnRef.current;
    setSoundOn(soundOnRef.current);
  };

  const goTo = (index: number) => {
    const container = containerRef.current;
    if (!container) return;
    const total = container.offsetHeight - window.innerHeight;
    const target = ((index + 0.02) / (count - 0.15)) * total;
    window.scrollTo({ top: container.offsetTop + target, behavior: "smooth" });
  };

  const SoundIcon = soundOn ? Volume2 : VolumeX;

  return (
    <div
      id="world"
      ref={containerRef}
      style={{ height: `${count * SCENE_SCROLL_VH * 100}svh` }}
      className="relative"
    >
      <div className="sticky top-0 h-svh overflow-hidden bg-brand-950">
        {scenes.map((scene, index) => (
          <div
            key={scene.id}
            ref={(el) => {
              layerRefs.current[index] = el;
            }}
            className="world-layer"
            style={{
              transformOrigin: scene.focus ?? "50% 50%",
              opacity: index === 0 ? 1 : 0,
              visibility: index === 0 ? "visible" : "hidden",
            }}
          >
            {scene.video ? (
              <video
                ref={(el) => {
                  videoRefs.current[index] = el;
                }}
                className="absolute inset-0 size-full object-cover"
                src={scene.video.src}
                poster={scene.image.src}
                muted
                playsInline
                preload="auto"
                aria-hidden="true"
              />
            ) : null}
            {scene.imageMobile && (
              <Image
                src={scene.imageMobile}
                alt={scene.image.alt}
                fill
                sizes="100vw"
                priority={index === 0}
                className="object-cover md:hidden"
              />
            )}
            <Image
              src={scene.image.src}
              alt={scene.image.alt}
              fill
              sizes="(max-width: 767px) 240vw, 100vw"
              priority={index === 0}
              className={cn(
                "object-cover",
                scene.imageMobile && "hidden md:block",
                scene.video && "invisible",
              )}
              style={{ objectPosition: scene.focus ?? "50% 50%" }}
            />
            <div className="world-veil" aria-hidden="true" />
          </div>
        ))}

        {scenes.map((scene, index) => (
          <section
            key={scene.id}
            id={scene.id}
            aria-labelledby={`${scene.id}-title`}
            aria-hidden={index !== active}
            className={cn(
              "absolute inset-0 flex items-center text-white",
              index === active ? "pointer-events-auto" : "pointer-events-none",
            )}
          >
            <div
              ref={(el) => {
                textRefs.current[index] = el;
              }}
              className="world-text mx-auto w-full max-w-6xl px-6 sm:px-10 lg:px-12"
              style={{ opacity: index === 0 ? 1 : 0 }}
            >
              <div className="max-w-2xl">
                <p className="mb-4 flex items-center gap-3 text-sm font-semibold tracking-wide text-gold-300">
                  <span className="h-px w-10 bg-gold-300" aria-hidden="true" />
                  {scene.kicker}
                </p>
                {index === 0 ? (
                  <h1
                    id={`${scene.id}-title`}
                    className="font-display text-4xl font-semibold leading-[1.1] sm:text-5xl lg:text-6xl"
                  >
                    {scene.title}
                  </h1>
                ) : (
                  <h2
                    id={`${scene.id}-title`}
                    className="font-display text-4xl font-semibold leading-[1.1] sm:text-5xl lg:text-6xl"
                  >
                    {scene.title}
                  </h2>
                )}
                {scene.body && (
                  <p className="mt-5 max-w-xl text-lg leading-relaxed opacity-90 sm:text-xl">
                    {scene.body}
                  </p>
                )}
                {index === count - 1 && <CtaLink cta={cta} />}
              </div>
            </div>
          </section>
        ))}

        <div
          className="pointer-events-none absolute inset-x-0 top-0 z-30 h-[3px]"
          aria-hidden="true"
        >
          <div
            ref={barRef}
            className="h-full w-full origin-[left_center] rtl:origin-[right_center] scale-x-0 bg-gold-400"
          />
        </div>

        <p
          className={cn(
            "pointer-events-none absolute bottom-6 start-1/2 z-20 flex -translate-x-1/2 items-center gap-2 text-sm text-ivory/80 transition-opacity rtl:translate-x-1/2",
            active === 0 ? "opacity-100" : "opacity-0",
          )}
        >
          <ChevronDown className="size-5" aria-hidden="true" />
          {scrollHint}
        </p>

        <nav
          aria-label={progressLabel}
          className="absolute end-4 top-1/2 z-30 hidden -translate-y-1/2 lg:block"
        >
          <ol className="flex flex-col gap-3">
            {scenes.map((scene, index) => (
              <li key={scene.id}>
                <button
                  type="button"
                  onClick={() => goTo(index)}
                  aria-label={scene.label}
                  aria-current={index === active ? "step" : undefined}
                  className="group flex items-center justify-end gap-3 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-400"
                >
                  <span
                    className={cn(
                      "rounded-full bg-brand-950/80 px-3 py-1 text-xs text-ivory opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100",
                      index === active && "opacity-100",
                    )}
                  >
                    {scene.label}
                  </span>
                  <span
                    className={cn(
                      "block size-2.5 rounded-full border border-gold-400 transition-colors",
                      index === active ? "bg-gold-400" : "bg-transparent",
                    )}
                  />
                </button>
              </li>
            ))}
          </ol>
        </nav>

        <button
          type="button"
          onClick={toggleSound}
          aria-pressed={soundOn}
          aria-label={soundOn ? sound.disable : sound.enable}
          title={soundOn ? sound.disable : sound.enable}
          className={cn(
            "absolute bottom-4 end-4 z-30 flex size-12 items-center justify-center rounded-full border shadow-lift backdrop-blur transition-colors",
            "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400",
            soundOn
              ? "border-gold-400 bg-gold-400 text-brand-950"
              : "border-ivory/40 bg-brand-950/70 text-ivory hover:bg-brand-950/90",
          )}
        >
          <SoundIcon className="size-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
