"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";

const enough = 75; // percent of the way; let go any earlier and the knob slides back

// The app's slider, for real: drag the knob far enough and the next step comes up.
// The knob is moved straight on the page, not through state, so it keeps up with the finger.
export default function SlideDemo({ steps, end }) {
  const [step, setStep] = useState(0);
  const slider = useRef(null);
  const knob = useRef(null);
  const label = useRef(null);
  const input = useRef(null);
  const drag = useRef(null); // while dragging: where the knob was picked up
  const finishing = useRef(null); // the timer, while the knob glides to the end
  const { icon, title, note, action } = steps[step] ?? end;

  useEffect(() => () => clearTimeout(finishing.current), []);

  const roomToMove = () => slider.current.clientWidth - knob.current.offsetWidth - 12; // 6px of space on each side
  const place = (value, room = roomToMove()) => {
    knob.current.style.transform = `translateX(${(value / 100) * room}px)`;
    label.current.style.opacity = 1 - value / 70;
    input.current.value = value;
  };
  const settle = (value) => {
    if (finishing.current) return;
    if (value < enough) return place(value);
    place(100);
    finishing.current = setTimeout(() => {
      finishing.current = null;
      place(0);
      setStep(step === steps.length ? 0 : step + 1);
    }, 240);
  };
  const draggedTo = ({ clientX }) => {
    const { from, room } = drag.current;
    return Math.min(100, Math.max(0, ((clientX - from) / room) * 100));
  };
  const letGo = (value) => {
    drag.current = null;
    slider.current.classList.remove("is-dragging");
    settle(value >= enough ? value : 0);
  };

  return (
    <div className={`demo is-${icon ?? "done"}`}>
      <div className="demo-suds" aria-hidden="true">
        {[...Array(7)].map((_, i) => (
          <b key={i} />
        ))}
      </div>
      <div className="demo-steps" aria-hidden="true">
        {steps.map(({ title }, i) => (
          <i key={title} className={i < step ? "is-done" : undefined} />
        ))}
      </div>
      <div className="demo-screen" aria-live="polite">
        {/* The key makes each step's text come in fresh */}
        <div key={step}>
          {icon && <img src={`/images/scrubber/icon-${icon}.png`} alt="" />}
          <div>
            <strong>{title}</strong>
            <p>{note}</p>
          </div>
        </div>
      </div>
      <label ref={slider} className="demo-slider">
        <span key={step} ref={label}>
          {action}
        </span>
        <input
          ref={input}
          type="range"
          min="0"
          max="100"
          step="any"
          defaultValue="0"
          aria-label={`Slide: ${action}`}
          onChange={(event) => settle(Number(event.target.value))}
          onBlur={() => settle(0)}
          onKeyDown={(event) => {
            // Each press of the right arrow is a good push; three finish the step
            if (event.key !== "ArrowRight") return;
            event.preventDefault();
            settle(Number(input.current.value) + 25);
          }}
        />
        <i
          ref={knob}
          aria-hidden="true"
          onPointerDown={(event) => {
            if (finishing.current) return;
            // It may still be gliding back, so pick it up from where it is
            const at = new DOMMatrix(getComputedStyle(knob.current).transform).m41;
            drag.current = { from: event.clientX - at, room: roomToMove() };
            slider.current.classList.add("is-dragging");
            place(draggedTo(event), drag.current.room);
            knob.current.setPointerCapture(event.pointerId);
          }}
          onPointerMove={(event) => drag.current && place(draggedTo(event), drag.current.room)}
          onPointerUp={(event) => drag.current && letGo(draggedTo(event))}
          onPointerCancel={() => drag.current && letGo(0)}
        >
          <svg viewBox="0 0 24 24">
            <path d="m4 6 6 6-6 6" />
            <path d="m9 6 6 6-6 6" />
            <path d="m14 6 6 6-6 6" />
          </svg>
        </i>
      </label>
    </div>
  );
}
