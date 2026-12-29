"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useId, useRef } from "react";
import { ArrowOut, gameIcons, Pawn } from "./icons";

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

// Opens in a window of its own, beside this page. Phones have no such windows, so there it stays a new tab;
// so does a click with a modifier key.
function openWindow(event) {
  const { ctrlKey, metaKey, shiftKey, currentTarget } = event;
  if (ctrlKey || metaKey || shiftKey || !window.matchMedia("(hover: hover)").matches) return;
  event.preventDefault();
  const width = Math.min(1200, screen.availWidth);
  const height = Math.min(820, screen.availHeight);
  const left = Math.round((screen.availWidth - width) / 2);
  const top = Math.round((screen.availHeight - height) / 2);
  window.open(
    currentTarget.href,
    "_blank",
    `popup,noopener,noreferrer,width=${width},height=${height},left=${left},top=${top}`,
  );
}

const CardLink = ({ href, children, ownWindow }) => (
  <a
    className="key key-small"
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    onClick={ownWindow ? openWindow : undefined}
  >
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

// Two small player cards, one overlapping the other, each dressed like its own game
function Games({ valorant, chess }) {
  const Logo = gameIcons.valorant;
  return (
    <span className="players">
      <span className="valorant">
        <span className="valorant-face">
          <strong>
            {valorant.name} <span>{valorant.tag}</span>
          </strong>
          <small>{valorant.note}</small>
          <span className="valorant-logo" role="img" aria-label={valorant.game}>
            <Logo />
          </span>
        </span>
      </span>
      <span className="chess">
        <span className="chess-player">
          <span className="chess-avatar" aria-hidden="true">
            <Pawn />
          </span>
          <span>
            <strong>{chess.name}</strong>
            <small>{chess.game}</small>
          </span>
        </span>
        <CardLink href={chess.href} ownWindow>
          {chess.link}
        </CardLink>
      </span>
    </span>
  );
}

const kinds = { company: Company, ticket: Ticket, bib: Bib, games: Games };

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

// A word that opens a small card. A mouse opens it by pointing and the keyboard by focus; a finger taps
// to open it, and taps the word again or anywhere else to close it.
export default function Peek({ text, card: { kind, ...card } }) {
  const id = useId();
  const peek = useRef(null);
  const Card = kinds[kind];

  useEffect(() => {
    const word = peek.current;
    const zone = word.closest(".piece-pair") ?? word; // the emoji beside the word opens the card too
    const isOpen = () => word.classList.contains("is-open");
    const open = () => {
      keepOnScreen(word);
      word.classList.add("is-open");
    };
    const close = () => word.classList.remove("is-open");
    let byFinger = false;

    const abort = new AbortController();
    const on = (target, type, run) => target.addEventListener(type, run, { signal: abort.signal });

    on(zone, "pointerenter", ({ pointerType }) => pointerType === "mouse" && open());
    on(zone, "pointerleave", ({ pointerType }) => pointerType === "mouse" && close());
    on(document, "pointerdown", ({ target, pointerType }) => {
      byFinger = pointerType !== "mouse";
      if (!zone.contains(target)) close();
    });
    on(zone, "click", ({ target }) => {
      if (!byFinger || target.closest(".peek-card")) return;
      if (isOpen()) close();
      else open();
    });
    on(zone, "focusin", ({ target }) => target.matches(":focus-visible") && open());
    on(zone, "focusout", ({ relatedTarget }) => {
      if (!zone.contains(relatedTarget) && !zone.matches(":hover")) close();
    });
    on(document, "keydown", ({ key }) => key === "Escape" && close());
    on(window, "resize", () => keepOnScreen(word)); // turning the phone moves the word
    keepOnScreen(word);
    return () => abort.abort();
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
