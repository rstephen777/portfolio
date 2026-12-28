"use client";

import { useEffect, useRef } from "react";
import Polaroid from "./polaroid";

const COPIES = [0, 1, 2, 3, 4];

// The row drifts by itself (CSS) inside a normal scroll area, so a swipe or trackpad moves it at
// full speed with momentum. The drift waits while someone is scrolling. Between swipes we jump by
// exactly one copy, which looks identical, so there is always more row in both directions.
export default function Reel({ pictures, label }) {
  const reel = useRef(null);

  useEffect(() => {
    const box = reel.current;
    const setWidth = () => box.querySelector(".reel-set").getBoundingClientRect().width;
    let touching = false;
    let timer;
    let jumpedTo = null;

    const recentre = () => {
      const width = setWidth();
      const target = width + (box.scrollLeft % width);
      if (Math.abs(target - box.scrollLeft) < 1) return;
      box.scrollLeft = target;
      jumpedTo = box.scrollLeft;
    };
    const rest = () => {
      if (touching) return;
      recentre();
      box.classList.remove("is-paused");
    };
    const wait = () => {
      box.classList.add("is-paused");
      clearTimeout(timer);
      timer = setTimeout(rest, 900);
    };
    const onScroll = () => {
      const ours = jumpedTo !== null && Math.abs(box.scrollLeft - jumpedTo) < 1;
      jumpedTo = null;
      if (!ours) wait();
    };
    const onTouchStart = () => {
      touching = true;
      wait();
    };
    const onTouchEnd = () => {
      touching = false;
      wait();
    };

    recentre();
    box.addEventListener("scroll", onScroll, { passive: true });
    box.addEventListener("touchstart", onTouchStart, { passive: true });
    box.addEventListener("touchend", onTouchEnd);
    box.addEventListener("touchcancel", onTouchEnd);
    return () => {
      clearTimeout(timer);
      box.removeEventListener("scroll", onScroll);
      box.removeEventListener("touchstart", onTouchStart);
      box.removeEventListener("touchend", onTouchEnd);
      box.removeEventListener("touchcancel", onTouchEnd);
    };
  }, []);

  return (
    <div className="reel" ref={reel} tabIndex={0} role="region" aria-label={label}>
      <div className="reel-track">
        {COPIES.map((copy) => (
          <div className="reel-set" key={copy} aria-hidden={copy > 0}>
            {pictures.map((picture) => (
              <Polaroid key={picture.src} {...picture} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
