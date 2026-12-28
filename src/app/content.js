// All the words and pictures on the site live here.
// To swap a picture, add your file to public/images and change its path below.

export const name = "Reuben Stephen";
export const role = "Product designer";

export const hero = {
  heading: ["A problem solver with ", "an ", "aesthetic", " sense."], // the third part is the italic word
  intro: "I’m Reuben, a product designer who watches closely and designs quietly.",
  // The things you can drag around
  portrait: { src: "/images/portrait.jpg", note: "Reuben Stephen", alt: "Reuben smiling on a stone bench under a tree" },
  // On the back of the photo
  bio: {
    name: "Reuben Stephen",
    facts: [
      { emoji: "🎂", label: "Age", value: "24 years" },
      { emoji: "💻", label: "Work", value: "NoScrubs, Bangalore" },
      { emoji: "📍", label: "From", value: "Moradabad, Uttar Pradesh" },
    ],
  },
  badge: { word: "hi!", ring: "PRODUCT DESIGNER" },
  note: { title: "How I work", lines: ["I observe deeply.", "I design quietly.", "I overthink regularly."] },
  blackhole: { src: "/images/gargantua.png", note: "inside gargantua", back: ["My fav movie", "Guessed it?"] },
  gameNights: {
    lines: ["Available for", "game nights"],
    games: [
      { name: "Valorant", icon: "valorant" },
      { name: "Chess", icon: "chess" },
      { name: "FIFA", icon: "football" },
    ],
  },
};

// Logos live in public/images/stack
export const stack = {
  heading: "My tech stack",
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
  { title: "Project one", summary: "The problem, your role and what changed, in one line.", year: "Year", image: "/images/work-1.svg", href: "#work" },
  { title: "Project two", summary: "The problem, your role and what changed, in one line.", year: "Year", image: "/images/work-2.svg", href: "#work" },
  { title: "Project three", summary: "The problem, your role and what changed, in one line.", year: "Year", image: "/images/work-3.svg", href: "#work" },
  { title: "Project four", summary: "The problem, your role and what changed, in one line.", year: "Year", image: "/images/work-4.svg", href: "#work" },
];

export const about = {
  heading: "More about me",
  text: "I like to watch how people actually use things before I change them. Then I keep what helps and cut what doesn’t.",
  reel: [
    { src: "/images/reel-1.jpg", note: "Climbed it. Mentioned it ever since.", alt: "Reuben at the Kumaraparvatha summit cairn" },
    { src: "/images/reel-2.jpg", note: "Unpaid cricket expert.", alt: "Selfie with a friend in a packed cricket stadium" },
    { src: "/images/reel-3.jpg", note: "A meeting with zero action items.", alt: "Dogs resting together on a park lawn" },
    { src: "/images/reel-4.jpg", note: "Ran 21.1 km for a piece of metal.", alt: "HRX half marathon finisher medal" },
    { src: "/images/reel-5.jpg", note: "Client approved the head pats.", alt: "Reuben petting a dog on a hilltop beside a bicycle" },
    { src: "/images/reel-9.jpg", note: "Yes, I stopped to take this. Obviously.", alt: "Pink and orange sunset over a lake" },
    { src: "/images/reel-fog.jpg", note: "Waiting for feedback. Still.", alt: "A bench and a lit street lamp in evening fog" },
    { src: "/images/reel-valley.jpg", note: "Great view. Zero notifications.", alt: "A green valley and winding river seen from a hilltop" },
    { src: "/images/reel-kayak.jpg", note: "Paddling away from meetings.", alt: "Reuben smiling while kayaking at sunset" },
    { src: "/images/reel-window.jpg", note: "Totally didn't know about the camera.", alt: "Reuben in profile by a window overlooking a palace courtyard" },
    { src: "/images/reel-piano.jpg", note: "Still on page one.", alt: "A Yamaha piano seen from the player's seat" },
  ],
};

// Replace the placeholder email and links with your own.
export const contact = {
  question: "Got a problem worth overthinking?",
  shout: ["Let’s", "talk"], // the giant words; keep them short
  button: "Write to me",
  note: "Tell me what you’re making, or what’s getting in the way. I’ll bring the questions.",
  email: "you@example.com",
  links: [
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
    { label: "GitHub", href: "https://github.com/rstephen777" },
    { label: "Resume", href: "#contact" },
  ],
};
