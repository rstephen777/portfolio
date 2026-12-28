/* eslint-disable @next/next/no-img-element */
import { Fragment } from "react";
import Desk from "./desk";
import Footer from "./footer";
import Nav from "./nav";
import Reel from "./reel";
import SmoothScroll from "./smooth-scroll";
import Statement from "./statement";
import { role, hero, intro, stack, projects, about } from "./content";

// The headline arrives word by word when the page loads.
const Words = ({ text, from = 0 }) =>
  text.split(" ").map((word, i) => (
    <Fragment key={i}>
      <span className="word" style={{ "--i": from + i }}>
        {word}
      </span>{" "}
    </Fragment>
  ));

export default function Home() {
  return (
    <>
      <div className="side-ruler" aria-hidden="true" />
      <div className="side-marker" aria-hidden="true" />
      <SmoothScroll />
      <Nav />

      <main id="top">
        <section className="hero">
          <div className="hero-copy">
            <h1>
              <Words text={hero.heading[0]} />
              <span className="keep">
                <Words text={hero.heading[1]} from={4} />
                <em className="word" style={{ "--i": 5 }}>
                  {hero.heading[2]}
                </em>
              </span>{" "}
              <Words text={hero.heading[3]} from={6} />
            </h1>
            <p>{hero.intro}</p>
            <div className="hero-actions">
              <a href="#work" className="button button-solid">
                See my work
              </a>
              <a href="#contact" className="button">
                Get in touch
              </a>
            </div>
          </div>
          <Desk />
        </section>

        <div className="ruler" aria-hidden="true" />

        <section className="intro" aria-label="Introduction">
          <Statement text={intro} />
        </section>

        <section id="work" className="work">
          <h2>Selected work</h2>
          {projects.map((project) => (
            <a key={project.title} href={project.href} className="project">
              <img src={project.image} alt="" />
              <span className="project-text">
                <span className="project-title">{project.title}</span>
                <span className="project-summary">{project.summary}</span>
                <span className="project-meta">
                  {role}, {project.year}
                </span>
              </span>
            </a>
          ))}
        </section>

        <section className="stack">
          <h2>{stack.heading}</h2>
          <ul>
            {stack.tools.map(({ name, logo }) => (
              <li key={name}>
                <img src={logo} alt="" />
                {name}
              </li>
            ))}
          </ul>
        </section>

        <section id="about" className="about">
          <div className="about-copy">
            <h2>{about.heading}</h2>
            <Statement text={about.text} />
            <p className="about-note">{about.note}</p>
          </div>
          <Reel pictures={about.reel} label="Photos from my life" />
        </section>
      </main>

      <Footer />
    </>
  );
}
