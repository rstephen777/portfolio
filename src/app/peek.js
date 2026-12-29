"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useId, useRef } from "react";
import { ArrowOut } from "./icons";

function Company({ logo, name, role, timeline }) {
  return (
    <span className="company">
      <img src={logo} alt="" width="48" height="48" />
      <span>
        <strong>{name}</strong>
        <span>{role}</span>
        <span className="company-timeline">
          {timeline.map(({ stage, dates }) => (
            <span key={stage}>
              {stage} <small>{dates}</small>
            </span>
          ))}
        </span>
      </span>
    </span>
  );
}

const CardLink = ({ href, children }) => (
  <a className="key key-small" href={href} target="_blank" rel="noopener noreferrer">
    {children}
    <ArrowOut />
  </a>
);

function Ticket({ label, film, link, href }) {
  return (
    <span className="ticket">
      <span className="ticket-body">
        <small>{label}</small>
        <strong>{film}</strong>
        <CardLink href={href}>{link}</CardLink>
      </span>
      <span className="ticket-stub" aria-hidden="true">
        Admit one
      </span>
    </span>
  );
}

function Bib({ label, number, link, href }) {
  return (
    <span className="bib">
      <small>{label}</small>
      <strong>{number}</strong>
      <CardLink href={href}>{link}</CardLink>
    </span>
  );
}

const kinds = { company: Company, ticket: Ticket, bib: Bib };

// Keeps the card inside the screen: slides it left at the edge, and opens it downwards
// when there is no room above the word
function keepOnScreen(peek) {
  const card = peek.querySelector(".peek-card");
  const gap = 18;
  const { left, top } = peek.getBoundingClientRect();
  const room = document.documentElement.clientWidth - gap - card.offsetWidth;
  card.style.left = `${Math.max(gap, Math.min(left, room)) - left}px`;
  card.classList.toggle("peek-below", top < card.offsetHeight + 64);
}

// A word that opens a small card on hover, tap or keyboard focus
export default function Peek({ text, card: { kind, ...card } }) {
  const id = useId();
  const peek = useRef(null);
  const Card = kinds[kind];

  useEffect(() => {
    // The emoji beside the word opens the card too
    const zone = peek.current.closest(".piece-pair") ?? peek.current;
    const place = () => keepOnScreen(peek.current);
    zone.addEventListener("pointerenter", place);
    zone.addEventListener("focusin", place);
    window.addEventListener("resize", place); // turning the phone moves the word
    return () => {
      zone.removeEventListener("pointerenter", place);
      zone.removeEventListener("focusin", place);
      window.removeEventListener("resize", place);
    };
  }, []);

  return (
    <span ref={peek} className="peek">
      <button type="button" className="peek-word" aria-describedby={id}>
        {text}
      </button>
      <span id={id} className="peek-card">
        <Card {...card} />
      </span>
    </span>
  );
}
