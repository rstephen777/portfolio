"use client";

import { useEffect } from "react";
import Lenis from "lenis";

// Takes the edge off mouse wheel steps. Kept light, so the page never feels slow to respond.
// Touch screens keep their own scrolling, and it stays off for people who prefer less motion.
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({
      autoRaf: true,
      anchors: true,
      lerp: 0.14,
      // Sideways swipes belong to the photo reel.
      virtualScroll: ({ deltaX, deltaY }) => Math.abs(deltaY) >= Math.abs(deltaX),
    });
    // Arriving on a link to a section: taking over the scrolling stops the browser's own jump to it.
    if (location.hash) lenis.scrollTo(location.hash, { immediate: true });
    return () => lenis.destroy();
  }, []);

  return null;
}
