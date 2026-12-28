/* eslint-disable @next/next/no-img-element */
import { Fragment } from "react";

function Piece({ text, look, card, i }) {
  return (
    <span
      className={look ? `piece piece-${look}` : "piece"}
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

// Big text that lights up piece by piece on scroll; content.js explains how to write it.
// Plain text lights up word by word; a styled piece stays whole. An emoji never starts a line on its own.
export default function Statement({ text }) {
  const pieces = text.flatMap((piece) =>
    typeof piece === "string" ? piece.split(" ").map((word) => ({ text: word })) : piece,
  );

  return (
    <p className="statement" style={{ "--count": pieces.length }}>
      {pieces.map((piece, i) => {
        if (piece.look === "emoji") return null; // drawn with the word before it
        const next = pieces[i + 1];
        return (
          <Fragment key={i}>
            {next?.look === "emoji" ? (
              <span className="piece-pair">
                <Piece {...piece} i={i} /> <Piece {...next} i={i + 1} />
              </span>
            ) : (
              <Piece {...piece} i={i} />
            )}{" "}
          </Fragment>
        );
      })}
    </p>
  );
}
