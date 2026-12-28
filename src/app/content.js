// All the words and pictures on the site live here.
// To swap a picture, add your file to public/images and change its path below.

export const name = "Reuben Stephen";
export const role = "Product designer";

export const hero = {
  heading: ["A problem solver with an ", "aesthetic", " sense."], // the middle word is highlighted
  lines: ["I observe deeply.", "I design quietly.", "I overthink regularly."],
  pictures: [
    { src: "/images/float-1.svg", note: "Your note here" },
    { src: "/images/float-2.svg", note: "Your note here" },
    { src: "/images/float-3.svg", note: "Your note here" },
    { src: "/images/float-4.svg", note: "Your note here" },
    { src: "/images/float-5.svg", note: "Your note here" },
  ],
};

// Placeholder projects. Replace with real ones; set href to each case study.
export const projects = [
  { title: "Project one", summary: "The problem, your role and what changed, in one line.", year: "Year", image: "/images/work-1.svg", href: "#work" },
  { title: "Project two", summary: "The problem, your role and what changed, in one line.", year: "Year", image: "/images/work-2.svg", href: "#work" },
  { title: "Project three", summary: "The problem, your role and what changed, in one line.", year: "Year", image: "/images/work-3.svg", href: "#work" },
];

export const about = {
  heading: "More about me",
  text: "I like to watch how people actually use things before I change them. Then I keep what helps and cut what doesn’t.",
  reel: [
    { src: "/images/reel-1.svg", note: "Your note here" },
    { src: "/images/reel-2.svg", note: "Your note here" },
    { src: "/images/reel-3.svg", note: "Your note here" },
    { src: "/images/reel-4.svg", note: "Your note here" },
    { src: "/images/reel-5.svg", note: "Your note here" },
    { src: "/images/reel-6.svg", note: "Your note here" },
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
