"use client";

import { useEffect, useState } from "react";
import { name } from "./content";
import { Avatar } from "./icons";

// Wide screens: a full-width bar that shrinks to a centred pill once you scroll,
// where an animated cartoon face takes the place of the name.
// Phones: the links sit in a bar fixed to the bottom of the screen.
export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 40);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header className={scrolled ? "bar is-pill" : "bar"}>
      <a href="#top" className="bar-name">
        <span>{name}</span>
        <Avatar />
      </a>
      <nav aria-label="Main">
        <a href="#work">Work</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  );
}
