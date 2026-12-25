"use client";

import { useEffect, useState } from "react";

/** True while the element with this id is on screen. Used to show the journey controls only during the journey. */
export function useElementVisible(id: string): boolean {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = document.getElementById(id);
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(el);
    return () => observer.disconnect();
  }, [id]);

  return visible;
}
