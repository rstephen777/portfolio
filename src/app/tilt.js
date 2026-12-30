"use client";

import Link from "next/link";

// A card that leans towards the mouse. This only reports where the mouse is, from -1 to 1 on each
// axis; the lean itself is in globals.css. Without an href it is a plain <a> that isn't a link.
export default function Tilt({ href, children, ...props }) {
  const Card = href ? Link : "a";

  const lean = (event) => {
    if (event.pointerType !== "mouse") return;
    const card = event.currentTarget;
    const box = card.getBoundingClientRect();
    card.style.setProperty("--x", (((event.clientX - box.left) / box.width) * 2 - 1).toFixed(3));
    card.style.setProperty("--y", (((event.clientY - box.top) / box.height) * 2 - 1).toFixed(3));
  };
  const settle = (event) => {
    event.currentTarget.style.removeProperty("--x");
    event.currentTarget.style.removeProperty("--y");
  };

  return (
    <Card href={href} onPointerMove={lean} onPointerLeave={settle} {...props}>
      {children}
    </Card>
  );
}
