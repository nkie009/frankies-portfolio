export const profile = {
  name: "Frankie Tsoi",
  role: "Technical Creative Producer",
  location: "Sydney, Australia",
  email: "frankie.tsoi.yh@gmail.com",
  linkedin: "https://www.linkedin.com/in/frankie-tsoi/",
  github: "https://github.com/nkie009",
  intro:
    "I build high-performance digital ads where design, code and AI meet. Ten years of graphic and 3D retail design, a software engineering bootcamp, and four-plus years producing rich media at SeenThis.",
  about: [
    "I'm a Technical Creative Producer at SeenThis, where I bring design, tech and digital production together to craft high-performance streaming ads for Australia and New Zealand.",
    "Before that I spent more than ten years in graphic and 3D design: packaging, POS and retail environments. I modelled stores and brand pop-ups in SketchUp, including luxury activations at Sydney International Airport, and managed them from concept through to install.",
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
    log: ["Reading brief", "Fetching brand fonts, logo and colours", "Creating 6 sizes from 970×250 to 160×600", "Adding video, headline and end frame", "Testing click tracker: fires", "Preview ready for review"],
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
    label: "Studio feed",
    text: "Connect the live odds feed to this banner set as a Studio data source. Show home, draw and away odds for the next match, refresh every few minutes, and fall back to the animated end frame if the feed is empty.",
    log: ["Creating data source from the feed", "Mapping home, draw and away fields", "Binding odds to text layers in every size", "Setting refresh interval and fallback", "Previewing with live data", "Ready for review"],
  },
  {
    label: "Tracker QA",
    text: "Open the preview, capture every network request when the ad is clicked, and list which trackers fire. Flag anything that doesn't, but don't change it.",
    log: ["Opening the preview", "Recording network traffic", "Clicking each creative", "3 of 3 trackers fired", "No issues to flag", "QA report ready"],
  },
];

export const featured = {
  title: "THE ICONIC — Got You Looking, live",
  body: "Live-streamed shoppable banner ads where THE ICONIC's customers modelled their looks in real time, created by Dentsu Creative and Love Media. At SeenThis, I built the live banner ads that streamed the looks.",
  source: "AdNews",
  url: "https://www.adnews.com.au/campaigns/the-iconic-livestreams-customer-looks-via-dentsu-creative",
};

export const previews = [
  { title: "CUPRA Formentor — multi-video click", tag: "MCP build", meta: "Video chapter carousel · 300×600, 371×660", url: "https://studio.seenthis.co/preview/cmx6zng8e00ra1abt7fw2rvin.2:a52b951f4202a22d69beb3a85da25f0cbee405f44dd9980d1cd7102a702a9f5a" },
  { title: "Stake DK — live odds", tag: "MCP build", meta: "Live data feed · 6 animated sizes", url: "https://studio.seenthis.co/preview/cmx590eeq00e81bd6so8r5zbv.0:0375d8be98425902000a4d66402f2621f759d2d2fc691c875d5a31015b02479a" },
  { title: "SBS — Australian Wars", tag: "After Effects", meta: "Narrative video · full IAB size set", url: "https://ad-previews.seenthis.co/play/Dbsbk_LTF.0:c22451c8d5fef60cf71e45f581967713d7cf3e3598ec82d976f26e577a0c4444" },
  { title: "Adobe CPG India Q4'25 — swatch hover", tag: "Interactive", meta: "Hover-to-reveal swatches · 970×250, 728×90, 300×600, 300×250", url: "https://ad-previews.seenthis.co/play/EBR3liHCv.0:aef3111ac7dd5e1764aac332c8470c972f347922144c3b4077db38b45595b9e9" },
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

export const threeD = {
  compare: [
    {
      title: "Marc Jacobs fragrance pop-up",
      where: "Sydney International Airport",
      render: "assets/3d/marc-jacobs-render.jpg",
      built: "assets/3d/marc-jacobs-built.jpg",
      note: "A garden theme with a vertical green wall and oversized flowers. I modelled the full space in SketchUp so the client could see it in place before anything was built.",
    },
    {
      title: "Under Armour shop-in-shop",
      where: "Amart Sports, Wetherill Park",
      render: "assets/3d/under-armour-render.jpg",
      built: "assets/3d/under-armour-built.jpg",
      note: "Wall bay, bulkhead graphics and fixtures planned in SketchUp, with InDesign elevations and specs for the fit-out team.",
    },
  ],
  projects: [
    { src: "assets/3d/rivers-tex-render-wide.jpg", title: "Rivers-Tex outerwear pop-up", note: "Fixture layout, hanging and banners modelled in SketchUp" },
    { src: "assets/3d/rivers-baldivis-render.jpg", title: "Rivers Baldivis store concept", note: "Full store layout with fixtures and posters" },
    { src: "assets/3d/rivers-sip-splash-render.jpg", title: "Rivers Sip & Splash", note: "3D merchandising mock-up to plan the in-store display" },
    { src: "assets/3d/marc-jacobs-render-2.jpg", title: "Marc Jacobs — alternate view", note: "Hanging floral canopy and fragrance tower" },
    { src: "assets/3d/rivers-baldivis-front.jpg", title: "Rivers Baldivis — shopfront", note: "Window and entry elevation render" },
    { src: "assets/3d/rivers-tex-render.jpg", title: "Rivers-Tex — plan view", note: "Customer flow through the fixtures" },
    { src: "assets/3d/under-armour-built-2.jpg", title: "Under Armour — as built", note: "The finished shop-in-shop on the floor" },
    { src: "assets/3d/appelles-packaging.jpg", title: "Appelles packaging", note: "Packaging design, die-line and 3D mock-up" },
  ],
};

export const experience = [
  {
    company: "SeenThis",
    role: "Technical Creative Producer (Ad Ops), ANZ",
    dates: "May 2022 – Present",
    points: [
      "Sole technical producer for Australia, building rich media and streaming ad formats in HTML, CSS and JavaScript, and in SeenThis Studio with AI and the Studio MCP.",
      "Built the live-streamed banner ads for THE ICONIC's 'Got You Looking' campaign (Dentsu Creative, Love Media).",
      "Supports the sales team with Studio platform demos, scoping and creative advice.",
      "Manages publisher relationships and troubleshoots tag and tracking issues.",
      "Creates and edits video in After Effects and Premiere Pro; covers the Singapore team when needed.",
    ],
  },
  {
    company: "Art & Soul Creative Engineers",
    role: "Design Coordinator (Team Leader)",
    dates: "May 2019 – Dec 2021",
    points: [
      "Promoted to team leader: led the design team and allocated projects so every job met its deadline.",
      "Supervised every production stage, from layout to arranging and overseeing print, for luxury brand pop-ups at Sydney International Airport.",
      "Reviewed final layouts and guided improvements before sign-off.",
    ],
  },
  {
    company: "Art & Soul Creative Engineers",
    role: "Graphic Designer / Finished Artist",
    dates: "Nov 2018 – May 2019",
    points: [
      "Created design layouts, concepts and sample visuals using 3D SketchUp renders, illustration and photography.",
      "Prepared finished art for retail activations and brand displays.",
    ],
  },
  {
    company: "Rivers (Specialty Fashion Group, now Noni B Group)",
    role: "Packaging Designer / 3D SketchUp Designer",
    dates: "May 2016 – Oct 2018",
    points: [
      "Designed 3D concept stores in SketchUp so leadership could review layouts before fit-out, including the Baldivis store.",
      "Created packaging die-lines and developed and managed brand labelling manuals.",
      "Designed and developed the Sip & Splash campaign: packaging die-lines plus a 3D mock-up of how products would merchandise in store.",
      "Designed catalogues, POS and large-format window posters.",
    ],
  },
  {
    company: "Under Armour",
    role: "Graphic Designer, Retail Marketing",
    dates: "May 2015 – May 2016",
    points: [
      "Designed floorplans, graphics and POS for shop-in-shop stores in Rebel Sport and Amart Sports.",
      "Built 3D SketchUp mock-ups for stores, events, POS and the Rebel conference.",
      "Coordinated vendors and the install process.",
    ],
  },
  {
    company: "Vanity Group",
    role: "Brand Designer",
    dates: "May 2014 – Mar 2015",
    points: [
      "Designed label and packaging layouts, including Appelles packaging, and built packaging mock-ups for presentations.",
      "Designed website interface layouts so clients could visualise their sites.",
    ],
  },
  {
    company: "OSS Digital",
    role: "Graphic Designer",
    dates: "Mar 2013 – May 2014",
    points: [
      "Prepared print-ready files and finished art.",
      "Created 3D concept designs and renders so clients could visualise their spaces.",
    ],
  },
  {
    company: "Print Station",
    role: "Graphic Designer & Large-Format Operator",
    dates: "Apr 2012 – Mar 2013",
    points: ["Designed posters, business cards and flyers for a wide range of clients, and ran the large-format printers."],
  },
  {
    company: "The One Magazine",
    role: "Layout Designer",
    dates: "Dec 2009 – Apr 2011",
    points: ["Designed magazine layouts and retouched cover shoots in Photoshop."],
  },
];

export const projects = [
  { title: "A–Z Learning", tags: "React · Rails API", body: "An educational site for children aged 2–5, with an A–Z dictionary, a random-pick button and a mini-game.", img: "assets/a-zproject.png", link: "https://a-z-learning.netlify.app/", linkLabel: "Live site" },
  { title: "Love Phoebe", tags: "Ruby on Rails", body: "An e-commerce store built in one week, with sign-up and login, encrypted passwords and a cart.", img: "assets/lovephoebe.png", link: "https://github.com/nkie009/love-phoebe", linkLabel: "Code" },
  { title: "Tic Tac Toe", tags: "JavaScript", body: "A two-player browser game with player names and sound effects.", img: "assets/tictactoe.png", link: "https://nkie009.github.io/tic-tac-toe/", linkLabel: "Play" },
];

export const skills = [
  { group: "Ad tech & production", items: ["Rich media ads", "SeenThis Studio", "Tag & tracker QA", "Platform demos", "Publisher relations", "Project management"] },
  { group: "Code & AI", items: ["HTML5", "CSS / SCSS", "JavaScript", "React", "Vue", "Ruby on Rails", "Git", "Claude + MCP", "Prompt design"] },
  { group: "3D & spatial", items: ["SketchUp", "3D rendering", "V-Ray", "Rhino", "Store & pop-up design", "Fixture & POS design", "Floorplans & elevations"] },
  { group: "Design & motion", items: ["Photoshop", "Illustrator", "InDesign", "After Effects", "Premiere Pro", "Packaging & die-lines", "Finished art"] },
];

export const education = [
  { school: "General Assembly", detail: "Software Engineering Immersive", dates: "2021 – 2022" },
  { school: "UNSW (College of Fine Arts)", detail: "Master of Design, Graphic Design", dates: "2010 – 2012" },
  { school: "Western Sydney University", detail: "Bachelor of Design and Technology, Industrial Graphics: product design, 3D modelling, exhibition design", dates: "2006 – 2009" },
  { school: "TAFE NSW", detail: "Diploma, Product Design and Development", dates: "2003 – 2005" },
];

export const languages = "English · Cantonese";
