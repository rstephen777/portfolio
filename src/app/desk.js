/* eslint-disable @next/next/no-img-element */
"use client";

import { useEffect, useRef } from "react";
import { hero, name } from "./content";
import { Controller, Hand, Pin, PointUp, gameIcons } from "./icons";
import Polaroid from "./polaroid";

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

// The things beside the headline. Each one can be picked up and moved around the hero.
export default function Desk() {
  const desk = useRef(null);
  const drag = useRef(null);
  const top = useRef(1);
  const hint = useRef(null);

  // Put everything back when the layout changes, so nothing is left off screen.
  useEffect(() => {
    let width = window.innerWidth;
    const reset = () => {
      if (window.innerWidth === width) return;
      width = window.innerWidth;
      for (const item of desk.current.children) item.style.translate = "";
    };
    window.addEventListener("resize", reset);
    return () => window.removeEventListener("resize", reset);
  }, []);

  const hideHint = () => hint.current.classList.add("is-done");

  const pickUp = (event) => {
    const item = event.target.closest(".item");
    if (!item || event.button !== 0) return;
    const [x = 0, y = 0] = item.style.translate.split(" ").map((v) => parseFloat(v) || 0);
    const box = item.getBoundingClientRect();
    const room = desk.current.closest(".hero").getBoundingClientRect();
    drag.current = {
      item,
      x,
      y,
      startX: event.clientX,
      startY: event.clientY,
      minX: room.left - box.left,
      maxX: room.right - box.right,
      minY: room.top - box.top,
      maxY: room.bottom - box.bottom,
    };
    item.style.zIndex = ++top.current;
    item.classList.add("is-held");
    item.setPointerCapture(event.pointerId);
  };

  const move = (event) => {
    const d = drag.current;
    if (!d) return;
    const dx = clamp(event.clientX - d.startX, d.minX, d.maxX);
    const dy = clamp(event.clientY - d.startY, d.minY, d.maxY);
    d.item.style.translate = `${d.x + dx}px ${d.y + dy}px`;
  };

  // There is no hover on a touch screen, so a tap flips a card or shows the games.
  const letGo = (event) => {
    const d = drag.current;
    if (d) hideHint(); // not on a cancelled touch, which is only the page scrolling past
    const moved = d && Math.hypot(event.clientX - d.startX, event.clientY - d.startY) > 6;
    if (d && !moved && event.pointerType !== "mouse") d.item.classList.toggle("is-open");
    drop();
  };

  // Keyboard: Enter or Space turns over the focused card.
  const press = (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    const item = event.target.closest(".item");
    if (!item) return;
    event.preventDefault();
    item.classList.toggle("is-open");
    hideHint();
  };

  const drop = () => {
    drag.current?.item.classList.remove("is-held");
    drag.current = null;
  };

  return (
    <div className="desk-area">
      <div
        className="desk"
        ref={desk}
        onPointerDown={pickUp}
        onPointerMove={move}
        onPointerUp={letGo}
        onPointerCancel={drop}
        onKeyDown={press}
      >
        <div
          className="item item-portrait"
          tabIndex={0}
          role="group"
          aria-label="Photo of me, press Enter to flip"
        >
          <div className="flip">
            <Polaroid
              {...hero.portrait}
              note={
                <>
                  <PointUp />
                  {hero.portrait.note}
                </>
              }
            />
            <div className="flip-back">
              <div>
                <strong>{name}</strong>
                <dl>
                  {hero.facts.map(({ emoji, label, value }) => (
                    <div key={label}>
                      <dt>
                        <span role="img" aria-label={label}>
                          {emoji}
                        </span>
                      </dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="item item-badge">
          <svg className="badge-ring" viewBox="0 0 200 200" aria-hidden="true">
            <path id="badge-ring" d="M100 100m-74 0a74 74 0 1 1 148 0a74 74 0 1 1-148 0" fill="none" />
            <text>
              <textPath
                href="#badge-ring"
                textLength="456"
              >{`${hero.badge.ring} ✦ ${hero.badge.ring} ✦ `}</textPath>
            </text>
          </svg>
          <span>{hero.badge.word}</span>
          <Hand />
        </div>

        <div className="item item-note">
          <i className="push-pin" aria-hidden="true" />
          <p>{hero.note.title}</p>
          <ul>
            {hero.note.lines.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>

        <div
          className="item item-hole"
          tabIndex={0}
          role="group"
          aria-label="Black hole card, press Enter to flip"
        >
          <div className="flip">
            <figure>
              <img src={hero.blackhole.src} alt="Pixel art of a glowing black hole" draggable={false} />
              <figcaption>
                <Pin />
                {hero.blackhole.note}
              </figcaption>
            </figure>
            <div className="hole-back">
              <img src="/images/astronaut.png" alt="" draggable={false} />
              <p>{hero.blackhole.back[0]}</p>
              <p>{hero.blackhole.back[1]}</p>
            </div>
          </div>
        </div>

        <div
          className="item item-tag"
          tabIndex={0}
          role="group"
          aria-label="Game nights, press Enter to show the games"
        >
          <span className="arcade">
            <span className="arcade-face">
              <Controller />
              <span>
                {hero.gameNights.lines[0]} <br />
                {hero.gameNights.lines[1]}
              </span>
            </span>
          </span>
          <ul className="games">
            {hero.gameNights.games.map(({ name, icon }) => {
              const GameIcon = gameIcons[icon];
              return (
                <li key={name} className={`game game-${icon}`}>
                  <span role="img" aria-label={name}>
                    <GameIcon />
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
      <p className="desk-hint" ref={hint}>
        <PointUp />
        {hero.hint}
      </p>
    </div>
  );
}
