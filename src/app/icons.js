// Small icons for the hero. All use the current text colour.
const Icon = ({ children, ...props }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>{children}</svg>
);

export const Pin = () => <span className="pin" aria-hidden="true">📍</span>;

export const Hand = () => (
  <Icon viewBox="0 0 48 48" className="hand">
    <path d="M14.500 29 11.500 15M21 27 20 8.500M27.500 27l1.300-18M33.500 29l3.200-13.500M33 38l9-9.500" fill="none" stroke="currentColor" strokeWidth="5.200" strokeLinecap="round" />
    <path d="M11.900 27h24.200v6.500a12.100 12.100 0 0 1-24.200 0Z" />
  </Icon>
);

// A cartoon of Reuben for the shrunken top bar. The head sways and the eyes blink.
export const Avatar = () => (
  <svg viewBox="0 0 72 72" className="avatar" aria-hidden="true">
    <rect width="72" height="72" fill="#deff38" />
    <path d="M6 74C8 61 20 57 36 57s28 4 30 17z" fill="#1c1c22" />
    <path d="M28 48h16v10c-2 5-14 5-16 0z" fill="#a8683f" />
    <path d="M26 57l10 9 10-9 3 2-9 15h-8L23 59z" fill="#34343d" />
    <g className="avatar-head">
      <circle cx="17.500" cy="36.500" r="4" fill="#b97a4e" />
      <circle cx="54.500" cy="36.500" r="4" fill="#b97a4e" />
      <path d="M18 27c0-9 8-14 18-14s18 5 18 14v10c0 11-8 19-18 19S18 48 18 37z" fill="#cd8f61" />
      <path d="M18 36c2 4 4 7 8 7 3 0 5-1.500 10-1.500S43 43 46 43c4 0 6-3 8-7v1c0 11-8 19-18 19S18 48 18 37z" fill="#5a3826" opacity="0.42" />
      <path d="M16.500 31C13 18 19 8 32 7c5-.5 9 .5 12 2 1-3 3-5 6-6-1 3 0 5 1 7 5 4 7 12 4.500 21-1-5-3-8-6-10-7 1-17 1-24-1-5 2-7 6-9 11z" fill="#17151a" />
      <g fill="#fff" fillOpacity="0.16" stroke="#17151a" strokeWidth="2">
        <rect x="20.500" y="30" width="13.500" height="10.500" rx="3.500" />
        <rect x="38" y="30" width="13.500" height="10.500" rx="3.500" />
      </g>
      <g className="avatar-eyes" fill="#17151a">
        <ellipse cx="27.500" cy="35.200" rx="2.200" ry="2.700" />
        <ellipse cx="44.500" cy="35.200" rx="2.200" ry="2.700" />
      </g>
      <g fill="none" stroke="#17151a" strokeWidth="2.200" strokeLinecap="round">
        <path className="avatar-brows" d="M22.500 28.200q5-2.600 9.500-.6M40 27.600q4.500-2 9.500.6" />
        <path d="M34 33.500q2-1.500 4 0" />
        <path d="M30.500 47q5.500 4.500 11 0" stroke="#3a1d14" />
      </g>
    </g>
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
    <path fillRule="evenodd" d="M6 22v-2.300h12.500V22ZM7.300 18.500c0-3.300 1.300-5 3-6.500.7-.6 1-1.200 1-1.900-1.300 1-2.500 1.300-3.700 1.400l-1.500 1.600-2.300-1.700c.3-2.900 1.700-5.500 4.200-7.200L8.200 1.500l2.900 1.600c4.600.2 7.500 3.700 7.500 9.300 0 2.400-.4 4.300-.9 6.100ZM9.800 5.900a.95.95 0 1 0 0 1.900.95.95 0 0 0 0-1.900Z" />
  </Icon>
);

const Football = () => (
  <Icon fill="none" stroke="currentColor" strokeWidth="1.500" strokeLinejoin="round" strokeLinecap="round">
    <circle cx="12" cy="12" r="10.200" />
    <path d="m12 7.600 4.200 3-1.600 4.900H9.400l-1.600-4.900Z" fill="currentColor" />
    <path d="M12 7.600V4.200M16.200 10.600l3.300-1M14.600 15.500l2 2.800M9.400 15.500l-2 2.800M7.800 10.600l-3.300-1M8.900 2.500 12 4.200l3.100-1.700M21.900 10.200l-2.400-.6-1.200-3.800M18.800 19.500l-2.200-1.200-3 2.200M5.200 19.500l2.200-1.200 3 2.200M2.100 10.200l2.400-.6 1.200-3.800" />
  </Icon>
);

export const gameIcons = { valorant: Valorant, chess: Chess, football: Football };
