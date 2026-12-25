"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils/cn";
import { useElementVisible } from "./use-element-visible";

interface JourneyProgressProps {
  /** Id of the element that wraps all the scenes: progress is measured inside it. */
  containerId: string;
  label: string;
  scenes: readonly { id: string; label: string }[];
}

/**
 * Journey progress: a thin bar across the top (all screens) and a vertical
 * list of scene links on large screens. Pure navigation aid — the page content
 * does not depend on it.
 */
export function JourneyProgress({
  containerId,
  label,
  scenes,
}: JourneyProgressProps) {
  const [active, setActive] = useState(scenes[0]?.id ?? "");
  const barRef = useRef<HTMLDivElement>(null);
  const visible = useElementVisible(containerId);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const container = document.getElementById(containerId);
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const ratio = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0;
      barRef.current?.style.setProperty("transform", `scaleX(${ratio})`);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [containerId]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    for (const scene of scenes) {
      const el = document.getElementById(scene.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [scenes]);

  if (!visible) return null;

  return (
    <>
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px] bg-transparent"
        aria-hidden="true"
      >
        <div
          ref={barRef}
          className="h-full w-full origin-[left_center] rtl:origin-[right_center] scale-x-0 bg-gold-400"
        />
      </div>
      <nav
        aria-label={label}
        className="fixed end-4 top-1/2 z-40 hidden -translate-y-1/2 lg:block"
      >
        <ol className="flex flex-col gap-3">
          {scenes.map((scene) => {
            const isActive = scene.id === active;
            return (
              <li key={scene.id}>
                <a
                  href={`#${scene.id}`}
                  aria-current={isActive ? "step" : undefined}
                  className="group flex items-center justify-end gap-3 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-400"
                >
                  <span
                    className={cn(
                      "rounded-full bg-brand-950/80 px-3 py-1 text-xs text-ivory opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100",
                      isActive && "opacity-100",
                    )}
                  >
                    {scene.label}
                  </span>
                  <span
                    className={cn(
                      "block size-2.5 rounded-full border border-gold-400 transition-colors",
                      isActive ? "bg-gold-400" : "bg-transparent",
                    )}
                  />
                </a>
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
