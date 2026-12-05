export const profile = {
  name: "Frankie Tsoi",
  role: "Technical Creative Producer",
  location: "Sydney, Australia",
  email: "frankie.tsoi.yh@gmail.com",
  linkedin: "https://www.linkedin.com/in/frankie-tsoi/",
  github: "https://github.com/nkie009",
  intro:
    "I build high-performance digital ads where design, code and AI meet. Ten years of graphic design, a software engineering bootcamp, and four-plus years producing rich media at SeenThis.",
  about: [
    "I'm a Technical Creative Producer at SeenThis, where I bring design, tech and digital production together to craft high-performance streaming ads for Australia and New Zealand.",
    "Before that I spent more than ten years in graphic design: print, packaging and retail environments, including brand pop-ups at Sydney International Airport. I managed projects from concept through to install.",
    "To broaden my skills I completed General Assembly's Software Engineering Immersive. Today I combine that design eye with code and AI tooling to build faster, automate the repetitive parts and spend more time on the creative work that matters.",
  ],
};

export const stats = [
  { value: "14+", label: "years in design & production" },
  { value: "4+", label: "years in ad tech at SeenThis" },
  { value: "AU · NZ", label: "markets I produce for, plus cover for the Singapore team" },
];

export const studioFlow = [
  { step: "Brief", body: "I hand Claude the brief, the sizes and the brand's website. It's connected to SeenThis Studio through the Studio MCP, so it can work directly in the platform." },
  { step: "Brand pull", body: "It gathers the brand's fonts, logo, colours and CTA button style straight from their site, so I'm not hunting for assets." },
  { step: "Build", body: "It builds the whole size set in one go — 970×250, 300×600, 300×250, 320×50, 728×90, 160×600 — as native Studio layers and animations that stay editable." },
  { step: "Check", body: "I review the render, refine the motion and copy, and verify click trackers fire before they're applied. Supplied trackers are never altered." },
  { step: "Share", body: "A preview link goes to the client. Their comments come back into the same conversation, get fixed and resolved." },
];

export const studioWins = [
  { title: "Resizing is no longer the job", body: "One brief produces every format. What used to be rebuilding the same idea six times is now reviewing six builds." },
  { title: "Routine updates on autopilot", body: "Weekly offer refreshes and always-on swaps are a prompt, not an afternoon." },
  { title: "Templates clients can own", body: "Reusable Studio templates let clients clone and tweak creatives, like chapter times in a video carousel, without a new ticket." },
  { title: "Time goes to the hard parts", body: "Creative advice, complex interactive builds and client conversations — the work AI can't do on its own." },
];

export const prompts = [
  {
    label: "Build hybrids",
    text: "Build hybrids for the Summer Sale. Pull fonts, logo, colours and the CTA button style from the brand's website. Headline: \"Summer starts here\". Use the supplied 15s video and end on the logo with Shop now. Check the click tracker works before applying it, and don't modify it.",
    log: ["Reading brief", "Fetching brand fonts, logo and colours", "Creating 6 sizes from 970×250 to 160×600", "Adding video, headline and end frame", "Testing click tracker: fires ✓", "Preview ready for review"],
  },
  {
    label: "Animate from reference",
    text: "Here's a reference video. Recreate the motion as a 1080×1080 and a 300×250: gold shimmer across the headline, staggered entrance for the three stats, loop twice, then hold on the end frame.",
    log: ["Analysing reference timing", "Building shimmer as a native animation", "Staggering stat entrances by 150ms", "Setting 2 loops + end-frame hold", "Rendering both sizes", "Preview ready for review"],
  },
  {
    label: "Client template",
    text: "Turn this 371×660 video carousel into a Studio template the client can clone. Keep the chapter times in one obvious place so they can change them without touching anything else.",
    log: ["Inspecting carousel structure", "Moving chapter times into one config", "Locking layout, exposing editable fields", "Saving as Studio template", "Cloning once to test", "Template ready to share"],
  },
  {
    label: "Tracker QA",
    text: "Open the preview, capture every network request when the ad is clicked, and list which trackers fire. Flag anything that doesn't, but don't change it.",
    log: ["Loading preview in a headless browser", "Recording network traffic", "Clicking each creative", "3 of 3 trackers fired ✓", "No issues to flag", "QA report ready"],
  },
];

export const previews = [
  { title: "ARB — Christmas & Prado", meta: "36 video creatives · Billboard, Half page, MREC", url: "https://studio.seenthis.co/preview/cmhtyr9ge3n3kpj1xt0tqqrj7.0:8fab716a2e04aee899d703bc7326d14cd807aa31a482b186a82d6afaf5337bbb" },
  { title: "Mitsubishi — Outlander", meta: "6 video creatives · 970×250, 300×600, 300×250", url: "https://studio.seenthis.co/preview/cmvhdlm08001d11dkv5l4f54h.0:0335563dab45f298673e9477b14e18c3048f8f6340498d9bfab7028f2a488c69" },
  { title: "Volkswagen — Amarok", meta: "Video · MREC & Half page", url: "https://studio.seenthis.co/preview/cmm00996clxbmqz1w3ev3jook.0:5a18a7a887d151e6c9b97b6769ed8651e91175e70777eb04a6a34bd671b36ebc" },
  { title: "Chevrolet — Silverado", meta: "Video · 300×250", url: "https://studio.seenthis.co/preview/cmmlcvq2wvqm9pg1z4oxr3tvn.0:dc9c48c5db3c76a623fd36cde7b8acc0d792b8f08c04e19244bb2706f6986ed0" },
];

export const airport = [
  { src: "assets/airport/shiseido-future-proof.jpg", title: "Shiseido — The Future-Proof", note: "Ginza crossing pop-up with lit counter and hero column" },
  { src: "assets/airport/bvlgari-christmas.jpg", title: "Bvlgari & Calvin Klein — Christmas", note: "Festive islands with suspended light frames" },
  { src: "assets/airport/bombay-sapphire-pavilion.jpg", title: "Bombay Sapphire — Stir Creativity", note: "Curved glass pavilion and cocktail bar" },
  { src: "assets/airport/miss-dior-blooming.jpg", title: "Miss Dior — Blooming Bouquet", note: "Floral wrapped counter and plinth" },
  { src: "assets/airport/patron-tequila-bar.jpg", title: "Patrón — Tequila bar", note: "Tasting bar with screen tower" },
  { src: "assets/airport/fragrance-light-plinths.jpg", title: "Fragrance pop-up", note: "Fluted light plinths on a coloured floor" },
  { src: "assets/airport/spirits-value-plinth.jpg", title: "Duty Free — 43% more value", note: "Spirits value plinth" },
  { src: "assets/airport/shiseido-future-proof-2.jpg", title: "Shiseido — second angle", note: "Counter wrap and floor graphic" },
];

export const experience = [
  {
    company: "SeenThis",
    role: "Technical Creative Producer (Ad Ops), ANZ",
    dates: "May 2022 – Present",
    points: [
      "Sole technical producer for Australia, building rich media and streaming ad formats in HTML, CSS and JavaScript, and in SeenThis Studio via AI and the Studio MCP.",
      "Supports the sales team with Studio platform demos, scoping and creative advice.",
      "Manages publisher relationships and troubleshoots tag and tracking issues.",
      "Creates and edits video in After Effects and Premiere Pro; covers the Singapore team when needed.",
    ],
  },
  {
    company: "Art & Soul Creations",
    role: "Design Coordinator",
    dates: "May 2019 – Dec 2021",
    points: [
      "Led and allocated projects across the design team so every job met its deadline.",
      "Supervised all production stages, including print, for luxury brand pop-ups at Sydney International Airport.",
      "Reviewed final layouts and guided improvements.",
    ],
  },
  {
    company: "Art & Soul Creations",
    role: "Graphic Designer / Finished Artist",
    dates: "Nov 2018 – May 2019",
    points: ["Design concepts, finished art and 3D SketchUp visuals in InDesign, Illustrator and Photoshop."],
  },
  {
    company: "Noni B Group",
    role: "Packaging Designer, Rivers",
    dates: "May 2016 – Oct 2018",
    points: [
      "Packaging die-lines and brand labelling manuals.",
      "Catalogues, POS and large-format window posters.",
      "3D concept stores in SketchUp for leadership review.",
    ],
  },
  {
    company: "Under Armour",
    role: "Graphic Designer",
    dates: "May 2015 – May 2016",
    points: ["Floorplans, graphics and POS for shop-in-shop stores in Rebel Sport and Amart Sports, plus 3D mock-ups for events."],
  },
  { company: "Vanity Group", role: "Brand Designer", dates: "May 2014 – Mar 2015", points: ["Label and packaging design, presentation mock-ups and website layouts."] },
  { company: "OSS Digital", role: "Graphic Designer", dates: "Mar 2013 – May 2014", points: ["Print-ready artwork, finished art, and 3D concept design and rendering."] },
  { company: "Print Station", role: "Graphic Designer", dates: "Apr 2012 – Mar 2013", points: ["Flyers, business cards and posters; ran large-format printers."] },
];

export const projects = [
  { title: "A–Z Learning", tags: "React · Rails API", body: "An educational site for children aged 2–5, with an A–Z dictionary, a random-pick button and a mini-game.", img: "assets/a-zproject.png", link: "https://a-z-learning.netlify.app/", linkLabel: "Live site" },
  { title: "Love Phoebe", tags: "Ruby on Rails", body: "An e-commerce store built in one week, with sign-up and login, encrypted passwords and a cart.", img: "assets/lovephoebe.png", link: "https://github.com/nkie009/love-phoebe", linkLabel: "Code" },
  { title: "Tic Tac Toe", tags: "JavaScript", body: "A two-player browser game with player names and sound effects.", img: "assets/tictactoe.png", link: "https://nkie009.github.io/tic-tac-toe/", linkLabel: "Play" },
];

export const skills = [
  { group: "Ad tech & production", items: ["Rich media ads", "SeenThis Studio", "Tag & tracker QA", "Platform demos", "Publisher relations", "Project management"] },
  { group: "Code & AI", items: ["HTML5", "CSS / SCSS", "JavaScript", "React", "Vue", "Ruby on Rails", "Git", "Playwright", "Claude + MCP", "Prompt design"] },
  { group: "Design & motion", items: ["After Effects", "Premiere Pro", "Photoshop", "Illustrator", "InDesign", "SketchUp", "Rhino", "V-Ray"] },
];

export const education = [
  { school: "General Assembly", detail: "Software Engineering Immersive", dates: "2021 – 2022" },
  { school: "UNSW", detail: "Master of Design, Graphic Design", dates: "2010 – 2012" },
  { school: "Western Sydney University", detail: "Bachelor of Design and Technology", dates: "2006 – 2009" },
  { school: "TAFE NSW", detail: "Diploma, Product Design and Development", dates: "2003 – 2005" },
];

export const languages = "English · Cantonese";
