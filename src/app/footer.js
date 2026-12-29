import { name, contact } from "./content";
import { socialIcons } from "./icons";

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" className="key key-lime" aria-hidden="true">
      <path d="M4 12h15M13 5.5 19.5 12 13 18.5" fill="none" stroke="currentColor" strokeWidth="2.2" />
    </svg>
  );
}

export default function Footer() {
  const mail = `mailto:${contact.email}`;

  return (
    <footer id="sampark" className="footer">
      <div className="ruler" aria-hidden="true" />

      <div className="shout">
        <p className="shout-lead">{contact.question}</p>
        <h2 aria-label={contact.shout.join(" ")}>
          {contact.shout.map((word) => (
            <span className="shout-word" key={word} aria-hidden="true">
              {[...word].map((letter, i) => (
                <span className="shout-letter" key={i}>
                  {letter}
                </span>
              ))}
            </span>
          ))}
        </h2>
        <a href={mail} className="shout-button">
          <span className="key">{contact.button}</span>
          <Arrow />
        </a>
      </div>

      <div className="footer-row">
        <p className="footer-note">{contact.note}</p>
        <ul className="footer-links">
          {contact.links.map(({ label, icon, href }) => {
            const SocialIcon = socialIcons[icon];
            return (
              <li key={label}>
                <a className="key" href={href} aria-label={label} title={label}>
                  <SocialIcon />
                </a>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="footer-base">
        <span className="footer-name">{name}</span>
        <a href="#wassup" className="key key-small">
          Back to top
        </a>
      </div>
    </footer>
  );
}
