// Small icons. All use the current text colour.
const Icon = ({ children, ...props }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    {children}
  </svg>
);

export const Pin = () => (
  <span className="pin" aria-hidden="true">
    📍
  </span>
);

export const Hand = () => (
  <Icon viewBox="0 0 48 48" className="hand">
    <path
      d="M14.500 29 11.500 15M21 27 20 8.500M27.500 27l1.300-18M33.500 29l3.200-13.500M33 38l9-9.500"
      fill="none"
      stroke="currentColor"
      strokeWidth="5.200"
      strokeLinecap="round"
    />
    <path d="M11.900 27h24.200v6.500a12.100 12.100 0 0 1-24.200 0Z" />
  </Icon>
);

export const Arrow = () => (
  <svg viewBox="0 0 24 24" className="key key-lime project-arrow" aria-hidden="true">
    <path d="M7 17 17 7M8.5 7H17v8.5" fill="none" stroke="currentColor" strokeWidth="2.4" />
  </svg>
);

// The same arrow without the key around it, for links to other sites
export const ArrowOut = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M5 19 19 5M8 5h11v11" fill="none" stroke="currentColor" strokeWidth="3.2" />
  </svg>
);

// A cartoon of Reuben for the shrunken top bar. The head sways a little and the eyes blink.
// The lids are the skin tone behind the glasses, and cover the eyes in the picture.
export const Avatar = () => (
  <svg viewBox="0 0 700 700" className="avatar" aria-hidden="true">
    <rect width="700" height="700" fill="#deff38" />
    <g className="avatar-head">
      <image href="/images/avatar.webp" width="700" height="700" />
      <g className="avatar-lids" fill="#d5a280">
        <ellipse cx="248" cy="380" rx="63" ry="37" />
        <ellipse cx="448" cy="391" rx="63" ry="37" />
        <path
          d="M199 388q50 30 100 4M399 399q50 30 100 4"
          fill="none"
          stroke="#3d2a22"
          strokeWidth="9"
          strokeLinecap="round"
        />
      </g>
    </g>
  </svg>
);

// A quick hand-drawn arrow, curving up towards whatever is above it.
export const PointUp = () => (
  <svg viewBox="0 0 32 32" className="point-up" aria-hidden="true">
    <path
      d="M27 28C15 28 9 20 10 6M4 12l6-7 7 6"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// An envelope for the hero button; a letter rises out of it on hover
export const Envelope = () => (
  <svg viewBox="0 0 24 24" className="envelope" aria-hidden="true">
    <path className="envelope-letter" d="M6.500 9h11v9h-11ZM9 12h6" />
    <path d="M3 8.500 12 15l9-6.500V20H3Z" />
  </svg>
);

// Drawn pixel by pixel to match the arcade button.
const controllerPixels = [
  "..###...###..",
  ".###########.",
  "###.#####.###",
  "##...#####.##",
  "###.#########",
  "#############",
  "####.....####",
  ".##.......##.",
];
const controllerPath = controllerPixels
  .flatMap((row, y) => [...row].map((cell, x) => (cell === "#" ? `M${x} ${y}h1v1h-1z` : "")))
  .join("");

export const Controller = () => (
  <Icon viewBox="0 0 13 8" shapeRendering="crispEdges">
    <path d={controllerPath} />
  </Icon>
);

const Valorant = () => (
  <Icon>
    <path d="M.3 2.500 15.700 21.700H8.200L.2 11.800V2.600ZM23.700 2.500v9.300l-2.700 3.400h-7.500L23.600 2.500Z" />
  </Icon>
);

const Chess = () => (
  <Icon>
    <path
      fillRule="evenodd"
      d="M6 22v-2.300h12.500V22ZM7.300 18.500c0-3.300 1.300-5 3-6.500.7-.6 1-1.200 1-1.900-1.300 1-2.500 1.300-3.700 1.400l-1.500 1.600-2.300-1.700c.3-2.900 1.700-5.500 4.200-7.200L8.200 1.500l2.900 1.600c4.600.2 7.500 3.700 7.500 9.300 0 2.400-.4 4.300-.9 6.100ZM9.800 5.900a.95.95 0 1 0 0 1.900.95.95 0 0 0 0-1.900Z"
    />
  </Icon>
);

export const Pawn = () => (
  <Icon>
    <path d="M12 2a4.500 4.500 0 0 1 2.900 7.900h1.600v2h-2.300c.2 3 1.500 5 4.300 6.600V22h-13v-3.500c2.800-1.600 4.100-3.600 4.300-6.600H7.500v-2h1.600A4.500 4.500 0 0 1 12 2Z" />
  </Icon>
);

const Football = () => (
  <Icon fill="none" stroke="currentColor" strokeWidth="1.500" strokeLinejoin="round" strokeLinecap="round">
    <circle cx="12" cy="12" r="10.200" />
    <path d="m12 7.600 4.200 3-1.600 4.900H9.400l-1.600-4.900Z" fill="currentColor" />
    <path d="M12 7.600V4.200M16.200 10.600l3.300-1M14.600 15.500l2 2.800M9.400 15.500l-2 2.800M7.800 10.600l-3.300-1M8.900 2.500 12 4.200l3.100-1.700M21.900 10.200l-2.400-.6-1.200-3.800M18.800 19.500l-2.200-1.200-3 2.200M5.200 19.500l2.200-1.200 3 2.200M2.100 10.200l2.400-.6 1.200-3.800" />
  </Icon>
);

const LinkedIn = () => (
  <Icon>
    <circle cx="5.2" cy="5" r="2.2" />
    <path d="M3.3 9h3.8v11.500H3.300ZM9.500 9h3.600v1.600c.6-1.100 1.900-1.900 3.600-1.900 3.300 0 4.300 2.100 4.300 5.100v6.700h-3.800v-6c0-1.600-.4-2.700-1.800-2.700-1.500 0-2.100 1.100-2.100 2.700v6H9.500Z" />
  </Icon>
);

const Instagram = () => (
  <Icon fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="3" width="18" height="18" rx="5.2" />
    <circle cx="12" cy="12" r="4.2" />
    <circle cx="17.2" cy="6.800" r="1.250" fill="currentColor" stroke="none" />
  </Icon>
);

export const socialIcons = { linkedin: LinkedIn, instagram: Instagram };

export const gameIcons = { valorant: Valorant, chess: Chess, football: Football };
