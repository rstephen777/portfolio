/* eslint-disable @next/next/no-img-element */
import Statement from "../../statement";
import SlideDemo from "./slide-demo";

const Sock = ({ color, className }) => (
  <svg viewBox="0 0 100 124" className={className} aria-hidden="true">
    <path
      d="M18 4h40v54c0 8 5 13 14 18 17 9 24 17 22 28-3 15-19 19-34 12L30 101c-9-5-12-12-12-22Z"
      fill={color}
    />
    <path d="M18 4h40v14H18Zm0 21h40v6H18Z" fill="#fff" opacity="0.75" />
  </svg>
);

// The laundry symbols from clothing labels
const careIcons = {
  tub: "M4 14l5 26h30l5-26M4 14c5 5 8 5 13 0s9-5 14 0 8 5 13 0",
  noBleach: "M24 7 43 41H5ZM8 8l32 34M40 8 8 42",
  iron: "M5 38c2-13 9-18 20-18h12l5 18ZM13 11h21c3 0 4 3 3 9M20 30h.1M28 30h.1",
  noDry: "M6 7h36v34H6ZM24 13a11 11 0 1 0 .1 0M6 7l36 34M42 7 6 41",
};
const CareIcon = ({ icon }) => (
  <svg viewBox="0 0 48 48" aria-hidden="true">
    <path
      d={careIcons[icon]}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default function ScrubberStory({ title, page }) {
  const { lead, facts, drumNote, plot, flow, demo, care, feedback, closing } = page;
  const { receipt } = feedback;

  return (
    <>
      <header className="washer">
        <div className="washer-panel" aria-hidden="true">
          <span className="washer-knob" />
          <span className="washer-display">26:00</span>
          <span className="washer-lights">
            <i />
            <i />
            <i />
          </span>
        </div>
        <div className="washer-copy">
          <h1>{title}</h1>
          <p>{lead}</p>
          <dl>
            {facts.map(([label, value, highlight]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>
                  {value} {highlight && <mark>{highlight}</mark>}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <figure>
          <div className="washer-door" aria-hidden="true">
            <div className="washer-drum">
              <div className="washer-load">
                <img src="/images/scrubber/scan.webp" alt="" />
                <Sock color="#deff38" />
                <img src="/images/scrubber/wash.webp" alt="" />
                <Sock color="#ff8a5c" />
                <img src="/images/scrubber/deliver.webp" alt="" />
                <Sock color="#8fd3ff" />
              </div>
            </div>
          </div>
          <figcaption>{drumNote}</figcaption>
        </figure>
      </header>

      <section className="case-plot" aria-label="The problem">
        <Statement text={plot} />
      </section>

      <section className="case-flow">
        <h2 id="flow">{flow.heading}</h2>
        {/* Two washing lines on wide screens; one long line to swipe along on smaller ones */}
        <div className="line" role="region" aria-labelledby="flow" tabIndex={0}>
          <ol>
            {flow.screens.map(({ step, text, src, alt }) => (
              <li key={step}>
                <div className="hung">
                  <img src={src} alt={alt} width="740" height="1630" loading="lazy" />
                </div>
                <h3>{step}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="case-try">
        <div>
          <h2>{demo.heading}</h2>
          <p className="case-text">{demo.text}</p>
          <SlideDemo steps={demo.steps} end={demo.end} />
        </div>
        <div className="care">
          <h2>{care.heading}</h2>
          <ul>
            {care.rules.map(({ icon, text }) => (
              <li key={icon}>
                <CareIcon icon={icon} />
                {text}
              </li>
            ))}
          </ul>
          <p>{care.made}</p>
        </div>
      </section>

      <section className="case-spin">
        <h2>{feedback.heading}</h2>
        <p className="case-text">{feedback.text}</p>
        <div className="sorting">
          {feedback.baskets.map(({ label, notes }) => (
            <div className="basket" key={label}>
              <ul>
                {notes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
              <h3>
                <span>{label}</span>
              </h3>
            </div>
          ))}
          <div className="receipt">
            <h3>{receipt.shop}</h3>
            <dl>
              {[...receipt.rows, receipt.total].map(([item, price]) => (
                <div key={item}>
                  <dt>{item}</dt>
                  <dd>{price}</dd>
                </div>
              ))}
            </dl>
            <p>{receipt.note}</p>
          </div>
        </div>
      </section>

      <section className="case-plot" aria-label="In short">
        <Statement text={closing} />
      </section>
    </>
  );
}
