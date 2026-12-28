/* eslint-disable @next/next/no-img-element */
import { Fragment } from "react";
import { intro } from "./content";

// Plain text lights up word by word; a styled piece stays whole. An emoji never starts a line on its own.
const pieces = intro.flatMap((piece) =>
  typeof piece === "string" ? piece.split(" ").map((text) => ({ text })) : piece,
);

function Piece({ text, look, card, i }) {
  return (
    <span
      className={look ? `intro-piece intro-${look}` : "intro-piece"}
      style={{ "--i": i }}
      aria-hidden={look === "emoji" || undefined}
    >
      {card ? (
        <button type="button" className="peek" aria-describedby="peek-card">
          {text}
          <span id="peek-card" className="peek-card" role="tooltip">
            <img src={card.logo} alt="" width="40" height="40" />
            {card.name}
          </span>
        </button>
      ) : (
        text
      )}
    </span>
  );
}

export default function Intro() {
  return (
    <section className="intro" aria-label="Introduction">
      <p style={{ "--count": pieces.length }}>
        {pieces.map((piece, i) => {
          if (piece.look === "emoji") return null; // drawn with the word before it
          const next = pieces[i + 1];
          return (
            <Fragment key={i}>
              {next?.look === "emoji" ? (
                <span className="intro-pair">
                  <Piece {...piece} i={i} /> <Piece {...next} i={i + 1} />
                </span>
              ) : (
                <Piece {...piece} i={i} />
              )}{" "}
            </Fragment>
          );
        })}
      </p>
    </section>
  );
}
