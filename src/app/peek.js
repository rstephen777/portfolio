"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef } from "react";

// Slides the card left when it would run past the edge of the screen
function keepOnScreen(button) {
  const card = button.querySelector(".peek-card");
  const gap = 18;
  const room = document.documentElement.clientWidth - gap - card.offsetWidth;
  const left = button.getBoundingClientRect().left;
  card.style.left = `${Math.max(gap, Math.min(left, room)) - left}px`;
}

// A word that opens a small company card on hover, tap or keyboard focus
export default function Peek({ text, card }) {
  const button = useRef(null);
  const place = () => keepOnScreen(button.current);

  // Turning the phone moves the word, so an open card has to move too
  useEffect(() => {
    const onResize = () => keepOnScreen(button.current);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <button
      ref={button}
      type="button"
      className="peek"
      aria-describedby="peek-card"
      onPointerEnter={place}
      onFocus={place}
    >
      {text}
      <span id="peek-card" className="peek-card" role="tooltip">
        <img src={card.logo} alt="" width="48" height="48" />
        <span>
          <strong>{card.name}</strong>
          <span>{card.role}</span>
          <span className="peek-timeline">
            {card.timeline.map(({ stage, dates }) => (
              <span key={stage}>
                {stage} <small>{dates}</small>
              </span>
            ))}
          </span>
        </span>
      </span>
    </button>
  );
}
