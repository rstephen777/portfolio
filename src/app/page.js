/* eslint-disable @next/next/no-img-element */
import { name, role, hero, projects, about, contact } from "./content";

function Polaroid({ src, note, className = "" }) {
  return (
    <figure className={`polaroid ${className}`}>
      <img src={src} alt="" />
      <figcaption>{note}</figcaption>
    </figure>
  );
}

export default function Home() {
  return (
    <>
      <header className="bar">
        <a href="#top" className="bar-name">{name}</a>
        <nav aria-label="Main">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <div className="floats">
            {hero.pictures.map((picture, i) => (
              <Polaroid key={picture.src} {...picture} className={`float float-${i + 1}`} />
            ))}
          </div>
          <div className="hero-copy">
            <h1>
              {hero.heading[0]}
              <em>{hero.heading[1]}</em>
              {hero.heading[2]}
            </h1>
            <div className="hero-lines">
              {hero.lines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </div>
        </section>

        <section id="work" className="work">
          <h2>Selected work</h2>
          {projects.map((project) => (
            <a key={project.title} href={project.href} className="project">
              <img src={project.image} alt="" />
              <span className="project-text">
                <span className="project-title">{project.title}</span>
                <span className="project-summary">{project.summary}</span>
                <span className="project-meta">{role}, {project.year}</span>
              </span>
            </a>
          ))}
        </section>

        <section id="about" className="about">
          <div className="about-copy">
            <h2>{about.heading}</h2>
            <p>{about.text}</p>
          </div>
          <div className="reel">
            <div className="reel-track">
              {[0, 1].map((copy) => (
                <div className="reel-set" key={copy} aria-hidden={copy === 1}>
                  {about.reel.map((picture) => (
                    <Polaroid key={picture.src} {...picture} />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer id="contact" className="credits">
        <h2>{contact.heading}</h2>
        <ul>
          {contact.links.map((link) => (
            <li key={link.label}>
              <span>{link.label}</span>
              <a href={link.href}>{link.value}</a>
            </li>
          ))}
        </ul>
      </footer>
    </>
  );
}
