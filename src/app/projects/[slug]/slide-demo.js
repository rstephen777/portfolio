"use client";
import { useRef, useState } from "react";

// The app's slider, for real: slide it all the way and the next step comes up.
export default function SlideDemo({ steps, end }) {
  const [step, setStep] = useState(0);
  const [slid, setSlid] = useState(0);
  const finished = useRef(false); // so one long drag can't race through several steps
  const { title, note, action } = steps[step] ?? end;

  const slide = (value) => {
    if (finished.current) return;
    if (value < 96) return setSlid(value);
    finished.current = true;
    setSlid(0);
    setStep(step === steps.length ? 0 : step + 1);
  };
  const letGo = () => {
    finished.current = false;
    setSlid(0);
  };

  return (
    <div className="demo">
      <div className="demo-steps" aria-hidden="true">
        {steps.map(({ title }, i) => (
          <i key={title} className={i < step ? "is-done" : undefined} />
        ))}
      </div>
      <div className="demo-screen" aria-live="polite">
        {/* The key makes each step's text come in fresh */}
        <div key={step}>
          <strong>{title}</strong>
          <p>{note}</p>
        </div>
      </div>
      <label className={slid ? "demo-slider is-moving" : "demo-slider"} style={{ "--slid": slid / 100 }}>
        <span key={step} style={{ opacity: 1 - slid / 70 }}>
          {action}
        </span>
        <input
          type="range"
          min="0"
          max="100"
          step="any"
          value={slid}
          aria-label={`Slide: ${action}`}
          onChange={(event) => slide(Number(event.target.value))}
          onPointerUp={letGo}
          onPointerCancel={letGo}
          onBlur={letGo}
          onKeyDown={(event) => {
            // Each press of the right arrow is a good push; four finish the step
            if (event.key !== "ArrowRight") return;
            event.preventDefault();
            finished.current = false;
            slide(slid + 25);
          }}
        />
        <i aria-hidden="true">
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
