import { name, contact } from "./content";

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 12h15M13 5.5 19.5 12 13 18.5" fill="none" stroke="currentColor" strokeWidth="2.2" />
    </svg>
  );
}

export default function Footer() {
  const mail = `mailto:${contact.email}`;

  return (
    <footer id="contact" className="footer">
      <div className="ruler" aria-hidden="true" />

      <div className="shout">
        <p className="shout-lead">{contact.question}</p>
        <h2 aria-label={contact.shout.join(" ")}>
          {contact.shout.map((word) => (
            <span className="shout-word" key={word} aria-hidden="true">
              {[...word].map((letter, i) => (
                <span className="shout-letter" key={i}>{letter}</span>
              ))}
            </span>
          ))}
        </h2>
        <a href={mail} className="shout-button">
          <span>{contact.button}</span>
          <Arrow />
        </a>
      </div>

      <div className="footer-row">
        <p className="footer-note">{contact.note}</p>
        <a href={mail} className="ticker" aria-label={`Email ${contact.email}`}>
          <span className="ticker-track" aria-hidden="true">
            {Array.from({ length: 8 }, (_, i) => (
              <span key={i}>{contact.email}</span>
            ))}
          </span>
        </a>
      </div>

      <div className="footer-base">
        <span className="footer-name">{name}</span>
        <ul>
          {contact.links.map((link) => (
            <li key={link.label}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
        <a href="#top" className="footer-top">Back to top</a>
      </div>
    </footer>
  );
}
