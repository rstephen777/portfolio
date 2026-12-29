"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { name } from "./content";
import { Avatar } from "./icons";

const sections = [
  { id: "majdoori", label: "Work" },
  { id: "larping", label: "About" },
  { id: "sampark", label: "Contact" },
];

// Wide screens: a full-width bar that shrinks to a centred pill once you scroll,
// where an animated cartoon face takes the place of the name.
// Phones: always the small pill, fixed to the bottom of the screen.
// Project pages have a breadcrumb here instead (crumbs.js).
// A small highlight slides behind the link of the section you are in. A tapped link gets it at once
// and keeps it while the page travels there, instead of it stopping at every section on the way.
export default function Nav() {
  const nav = useRef(null);
  const goTo = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  // A layout effect, so on the way to another page it stops listening before the links are gone.
  useLayoutEffect(() => {
    let tapped = null;
    let timer;

    const update = () => {
      setScrolled(window.scrollY > 40);

      // You are in the last section whose top has passed the middle of the screen.
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const inView = atEnd
        ? sections.at(-1).id
        : sections.findLast(
            ({ id }) => document.getElementById(id)?.getBoundingClientRect().top <= window.innerHeight / 2,
          )?.id;
      const current = tapped ?? inView;
      setActive(current ?? "");

      // Above the first section the highlight waits, hidden, behind the first link.
      const link = nav.current.querySelector(`a[href$="#${current ?? sections[0].id}"]`);
      nav.current.style.setProperty("--x", `${link.offsetLeft}px`);
      nav.current.style.setProperty("--w", `${link.offsetWidth}px`);
    };
    // The tap counts until the page comes to rest, or until you scroll yourself
    const release = () => {
      clearTimeout(timer);
      if (!tapped) return;
      tapped = null;
      update();
    };
    const releaseSoon = () => {
      clearTimeout(timer);
      timer = setTimeout(release, 250);
    };
    const onScroll = () => {
      if (tapped) releaseSoon();
      update();
    };
    goTo.current = (id) => {
      tapped = id;
      releaseSoon();
      update();
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", update);
    window.addEventListener("wheel", release, { passive: true });
    window.addEventListener("touchmove", release, { passive: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", update);
      window.removeEventListener("wheel", release);
      window.removeEventListener("touchmove", release);
    };
  }, []);

  return (
    <header className={scrolled ? "bar is-pill" : "bar"}>
      <Link href="#wassup" className="bar-name">
        <span>{name}</span>
        <Avatar />
      </Link>
      <nav aria-label="Main" ref={nav} className={active ? "has-active" : undefined}>
        {sections.map(({ id, label }) => (
          <Link
            key={id}
            href={`#${id}`}
            aria-current={active === id ? "location" : undefined}
            onClick={() => goTo.current(id)}
          >
            {label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
