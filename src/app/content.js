// All the words and pictures on the site live here.
// To swap a picture, add your file to public/images and change its path below.

export const name = "Reuben Stephen";
export const role = "Product designer";

export const hero = {
  heading: ["A problem solver with", "an", "aesthetic", "sense."], // the third part is the italic word
  intro:
    "I’m Reuben, and I design customer experiences. I also ask too many questions, so your users don’t have to.",
  // The things you can drag around
  portrait: {
    src: "/images/portrait.jpg",
    note: "yep, that’s me",
    alt: "Reuben smiling on a stone bench under a tree",
  },
  // On the back of the photo
  facts: [
    { emoji: "🎂", label: "Age", value: "24 years" },
    { emoji: "💻", label: "Work", value: "NoScrubs, Bangalore" },
    { emoji: "📍", label: "From", value: "Moradabad, Uttar Pradesh" },
  ],
  badge: { word: "hi!", ring: "PRODUCT DESIGNER" },
  note: { title: "How I work", lines: ["I observe deeply.", "I design quietly.", "I overthink regularly."] },
  blackhole: {
    src: "/images/gargantua.png",
    note: "inside gargantua",
    back: ["My fav movie", "Guessed it?"],
  },
  hint: "psst, drag or flip these",
  gameNights: {
    lines: ["Available for", "game nights"],
    games: [
      { name: "Valorant", icon: "valorant" },
      { name: "Chess", icon: "chess" },
      { name: "FIFA", icon: "football" },
    ],
  },
};

// The lines after the hero, which light up piece by piece on scroll. The About text works the same way.
// Plain text is a string; a styled piece is { text, look }, where look is
// "marker" (highlighter), "heavy" (headline font), "accent" (lime italic) or "emoji".
// A piece with a card opens it on hover, tap or keyboard focus. The kinds are "company", "ticket" and "bib".
export const intro = [
  { text: "Self-taught", look: "marker" },
  "product designer.",
  { text: "2+ years", look: "heavy" },
  "in, right now working at a",
  {
    text: "startup,",
    look: "accent",
    card: {
      kind: "company",
      name: "NoScrubs",
      logo: "/images/noscrubs.svg",
      role: "Product designer",
      // Newest first
      timeline: [
        { stage: "Full-time", dates: "July 2025 – Present" },
        { stage: "Intern", dates: "July 2024 – July 2025" },
      ],
    },
  },
  "designing stuff",
  { text: "🎨", look: "emoji" },
  "and",
  { text: "solving", look: "heavy" },
  "problems!",
];

// Logos live in public/images/stack
export const stack = {
  heading: "My toolkit",
  tools: [
    { name: "Figma", logo: "/images/stack/figma.svg" },
    { name: "Framer", logo: "/images/stack/framer.svg" },
    { name: "Notion", logo: "/images/stack/notion.svg" },
    { name: "Claude", logo: "/images/stack/claude.svg" },
    { name: "Codex", logo: "/images/stack/codex.svg" },
    { name: "GitHub", logo: "/images/stack/github.svg" },
  ],
};

// Placeholder projects. Replace with real ones; set href to each case study.
export const projects = [
  {
    title: "Project one",
    summary: "The problem, your role and what changed, in one line.",
    year: "Year",
    image: "/images/work-1.svg",
    href: "#majdoori",
  },
  {
    title: "Project two",
    summary: "The problem, your role and what changed, in one line.",
    year: "Year",
    image: "/images/work-2.svg",
    href: "#majdoori",
  },
  {
    title: "Project three",
    summary: "The problem, your role and what changed, in one line.",
    year: "Year",
    image: "/images/work-3.svg",
    href: "#majdoori",
  },
  {
    title: "Project four",
    summary: "The problem, your role and what changed, in one line.",
    year: "Year",
    image: "/images/work-4.svg",
    href: "#majdoori",
  },
];

export const about = {
  heading: "More about me",
  text: [
    { text: "Full-time", look: "heavy" },
    "product designer.",
    { text: "Part-time", look: "marker" },
    "pianist",
    { text: "🎹", look: "emoji" },
    {
      text: "cinephile",
      card: {
        kind: "ticket",
        label: "All-time favourite",
        film: "Interstellar",
        link: "More on my Letterboxd",
        href: "https://letterboxd.com/__enigma__/",
      },
    },
    { text: "🍿", look: "emoji" },
    "wannabe",
    {
      text: "hybrid athlete",
      look: "accent",
      card: {
        kind: "bib",
        label: "Mid ahh pace",
        number: "777",
        link: "Proof on Strava",
        href: "https://www.strava.com/athletes/193510433",
      },
    },
    { text: "🏃", look: "emoji" },
    "trekker",
    { text: "⛰️", look: "emoji" },
    "and",
    { text: "5 other things", look: "heavy" },
    "at the same time.",
  ],
  note: "That’s the short version. The photos can tell you the rest.",
  reel: [
    {
      src: "/images/reel-1.jpg",
      note: "Climbed it. Mentioned it ever since.",
      alt: "Reuben at the Kumaraparvatha summit cairn",
    },
    {
      src: "/images/reel-fog.jpg",
      note: "Could hear the ambience from the pic.",
      alt: "A bench and a lit street lamp in evening fog",
    },
    {
      src: "/images/reel-2.jpg",
      note: "Unpaid cricket expert.",
      alt: "Selfie with a friend in a packed cricket stadium",
    },
    {
      src: "/images/reel-9.jpg",
      note: "Those rare Bangalore sunsets.",
      alt: "Pink and orange sunset over a lake",
    },
    {
      src: "/images/reel-window.jpg",
      note: "Totally didn't know about the camera.",
      alt: "Reuben in profile by a window overlooking a palace courtyard",
    },
    {
      src: "/images/reel-piano.jpg",
      note: "Still on page one of Cornfield Chase.",
      alt: "A Yamaha piano seen from the player's seat",
    },
    {
      src: "/images/reel-5.jpg",
      note: "Client approved the head pats.",
      alt: "Reuben petting a dog on a hilltop beside a bicycle",
    },
    {
      src: "/images/reel-4.jpg",
      note: "Ran 21.1 km for a piece of metal.",
      alt: "HRX half marathon finisher medal",
    },
    {
      src: "/images/reel-kayak.jpg",
      note: "Paddling away from meetings.",
      alt: "Reuben smiling while kayaking at sunset",
    },
    {
      src: "/images/reel-valley.jpg",
      note: "Felt like in Minecraft.",
      alt: "A green valley and winding river seen from a hilltop",
    },
    {
      src: "/images/reel-3.jpg",
      note: "A meeting with zero action items.",
      alt: "Dogs resting together on a park lawn",
    },
  ],
};

// Where the footer buttons go.
export const contact = {
  question: "Want to talk about any of that? Or anything at all?",
  shout: ["Let’s", "talk"], // the giant words; keep them short
  button: "Write to me",
  note: "Or just hit me up on",
  email: "reubenstephen777@gmail.com",
  links: [
    { label: "LinkedIn", icon: "linkedin", href: "https://www.linkedin.com/in/reubenstephen777" },
    { label: "Instagram", icon: "instagram", href: "https://www.instagram.com/_enigma.jpeg_/" },
  ],
};
