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

// A project with a slug gets its own page at /projects/<slug>, filled from "page".
// The ones without a slug are still to come: their card only shows a message and opens nothing.
export const projects = [
  {
    title: "Scrubber app",
    slug: "scrubber-app",
    // Swing tags in the left and right corner of the card
    tags: [
      ["✏️", "UX Design"],
      ["🏢", "NoScrubs"],
    ],
    headline: "A guided app for laundry pros", // what the card says, as the name alone explains little
    image: "/images/scrubber/laundry-table.webp",
    page: {
      lead: "Laundry sounds easy, until it’s four bags, three washers and one phone in a wet hand.",
      facts: [
        ["Role", "End-to-end UX design"],
        ["For", "NoScrubs laundry pros, aka", "Scrubbers"], // the third part is highlighted,
        ["Cycle", "Pickup to payday"],
      ],
      // Going round in the drum: outer, middle and inner ring
      drumLines: [
        ["One last change, devs", "Okay, one more", "Fine, this is the last"],
        ["Tap less", "Swipe less", "Think less"],
        ["Where’s the other sock?"],
      ],
      drumNote: "No phones were washed in the making of this app.",
      plot: [
        "Scrubbers pick up, wash, dry, fold and deliver",
        { text: "other people’s clothes.", look: "accent" },
        "Many of them don’t love apps. So this one got a",
        { text: "single rule:", look: "marker" },
        "nobody should ever stand in a laundromat wondering",
        { text: "what to tap next.", look: "heavy" },
      ],
      flow: {
        heading: "One order’s very long day",
        screens: [
          {
            step: "Pick up",
            text: "The address, the gate, and whether the dog is real. (It isn’t.)",
            src: "/images/scrubber/pickup.webp",
            alt: "Confirm Pickup screen with the time slot, address and access notes",
          },
          {
            step: "Scan",
            text: "Every bag gets a tag, so nobody’s socks go on an adventure.",
            src: "/images/scrubber/scan.webp",
            alt: "Scan Bag Tags screen with the camera on a QR code",
          },
          {
            step: "Weigh",
            text: "Take a photo of the scale. The app does the reading.",
            src: "/images/scrubber/weigh.webp",
            alt: "Scan and weigh bags screen with the weight filled in from a photo",
          },
          {
            step: "Wash",
            text: "Three washers, three timers, zero mental maths.",
            src: "/images/scrubber/wash.webp",
            alt: "Washing in progress screen listing three washers",
          },
          {
            step: "Dry",
            text: "The wash screen, but warmer. Boring on purpose.",
            src: "/images/scrubber/dry.webp",
            alt: "Drying in progress screen listing three dryers",
          },
          {
            step: "Fold",
            text: "A photo of what “neatly” means, to end the debate.",
            src: "/images/scrubber/fold.webp",
            alt: "Add Bag screen with a photo of neatly folded clothes in a clear bag",
          },
          {
            step: "Deliver",
            text: "Four bags, one door, one group photo.",
            src: "/images/scrubber/deliver.webp",
            alt: "Delivery photos screen with four purple bags at a door",
          },
          {
            step: "Get paid",
            text: "Confetti first, then money. Priorities.",
            src: "/images/scrubber/done.webp",
            alt: "Order complete screen showing 30 dollars earned",
          },
        ],
      },
      demo: {
        heading: "Go on, do some laundry",
        text: "One clear step at a time, from pickup to payday. Run a whole order right here, no detergent needed.",
        steps: [
          {
            icon: "pickup",
            title: "Confirm Pickup",
            note: "121 Main St. Ignore the dog sign.",
            action: "I’m On My Way",
          },
          {
            icon: "wash",
            title: "Washing in progress",
            note: "Three washers. One is very loud.",
            action: "Finish Washing",
          },
          {
            icon: "dry",
            title: "Drying in progress",
            note: "Same thing, but warmer.",
            action: "Finish Drying",
          },
          {
            icon: "fold",
            title: "Fold and pack",
            note: "Fitted sheets: good luck.",
            action: "Finish Folding",
          },
          {
            icon: "deliver",
            title: "Delivery photos",
            note: "Four bags, one door. Say cheese.",
            action: "Drop Off",
          },
        ],
        end: {
          title: "Nice job! 🎉",
          note: "That was a whole order, and nobody needed a manual. Payment: one imaginary dollar.",
          action: "Wash it all again",
        },
      },
      care: {
        heading: "Care instructions",
        rules: [
          { icon: "tub", text: "One step per screen. Do not overload." },
          { icon: "noBleach", text: "Do not make anyone remember things." },
          { icon: "iron", text: "Iron out extra taps and swipes." },
          { icon: "noDry", text: "Do not make people type what a camera can read." },
        ],
        made: "Made of 60% patience, 30% Figma, 10% laundry puns",
      },
      feedback: {
        heading: "Then came the spin cycle",
        text: "Design, test, get told it’s confusing, fix it, repeat. Quick rounds, lots of opinions, all of them sorted like laundry.",
        baskets: [
          {
            label: "Straight in the wash",
            notes: ["Too many taps!", "Why so much swiping?", "Wait, what do I do now?"],
          },
          {
            label: "Lovingly ignored",
            notes: ["Let’s add 5 more instructions", "Can it pop more?", "Just one more popup?"],
          },
        ],
        receipt: {
          shop: "Dev Patience Co.",
          rows: [
            ["One tiny change", "a sigh"],
            ["One “last” change", "a long sigh"],
            ["Move it 2px left", "silence"],
            ["Actually, move it back", "camera off"],
          ],
          total: ["Total", "a better app"],
          note: "Sorry, devs. No refunds.",
        },
      },
      closing: [
        "The role was end-to-end UX design. The real job was making laundry day",
        { text: "so clear", look: "accent" },
        "that the app never needs",
        { text: "explaining.", look: "marker" },
      ],
    },
  },
  {
    title: "Project two",
    tags: [["🚧", "Under construction"]],
    headline: "Coming soon. Designers always say that.",
    image: "/images/work-2.svg",
  },
  {
    title: "Project three",
    tags: [["📐", "Coming soon-ish"]],
    headline: "Still moving things 2px left.",
    image: "/images/work-3.svg",
  },
  {
    title: "Project four",
    tags: [["🤞", "Coming soon, promise"]],
    headline: "Final_final_v7 is almost ready.",
    image: "/images/work-4.svg",
  },
];

export const about = {
  heading: "More about me",
  text: [
    { text: "Full-time", look: "heavy" },
    "product designer.",
    { text: "Part-time", look: "marker" },
    {
      text: "gamer",
      card: {
        kind: "games",
        valorant: { game: "Valorant", name: "SHINIGAMI", tag: "#papa", note: "Body shots only" },
        chess: {
          game: "Chess.com",
          name: "daddyOP007",
          link: "Let’s play chess",
          href: "https://www.chess.com/member/daddyOP007",
        },
      },
    },
    { text: "🎮", look: "emoji" },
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
