export const profile = {
  name: "Frankie Tsoi",
  role: "Technical Creative Producer",
  location: "Sydney, Australia",
  email: "frankie.tsoi.yh@gmail.com",
  linkedin: "https://www.linkedin.com/in/frankie-tsoi/",
  github: "https://github.com/nkie009",
  intro:
    "I build digital ads at SeenThis. I started as a graphic designer, spent years doing 3D retail design in SketchUp, then learned to code. Now I use all of it, plus AI, every day.",
  about: [
    "I'm a Technical Creative Producer at SeenThis. I build rich media and video ads for clients in Australia and New Zealand, help our sales team with demos, and sort out tag issues with publishers.",
    "Before SeenThis I worked in graphic design for over ten years. I did packaging, POS, catalogues and a lot of 3D store design in SketchUp, including brand pop-ups at Sydney Airport. I looked after jobs from the first concept all the way to print and install.",
    "In 2021 I did the Software Engineering Immersive at General Assembly because I wanted to code what I designed. These days I use AI to handle the repetitive parts of production, so I can spend more time on the builds that need real thinking.",
  ],
};

export const stats = [
  { value: "14+", label: "years in design & production" },
  { value: "4+", label: "years in ad tech at SeenThis" },
  { value: "AU · NZ", label: "clients I build for, and I cover the Singapore team" },
];

export const studioFlow = [
  { step: "Brief", body: "I give Claude the brief, the sizes and the brand's website. It's connected to SeenThis Studio through the Studio MCP, so it works right inside the platform." },
  { step: "Brand pull", body: "It grabs the fonts, logo, colours and button style from the brand's site, so I don't have to go looking for assets." },
  { step: "Build", body: "It builds all the sizes at once (970×250, 300×600, 300×250, 320×50, 728×90, 160×600) as normal Studio layers, so I can still edit everything." },
  { step: "Check", body: "I check every size, fix the animation and copy, and test the click trackers before they go on. I never change trackers the client gives us." },
  { step: "Share", body: "I send the client a preview link. Their comments come back to me, I fix them and close them off." },
];

export const studioWins = [
  { title: "Less time resizing", body: "I used to rebuild the same ad six times for six sizes. Now one brief gives me all six and I just review them." },
  { title: "Quick weekly updates", body: "Weekly offer changes and always-on updates now take a prompt instead of an afternoon." },
  { title: "Templates for clients", body: "I set up Studio templates so clients can copy and change their own ads, like the chapter times in a video carousel." },
  { title: "More time for the hard stuff", body: "Creative ideas, tricky interactive builds and talking with clients. The parts AI can't do for me." },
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
  title: "THE ICONIC: Got You Looking, live",
  body: "THE ICONIC had real customers model their outfits live inside banner ads. The idea came from Dentsu Creative and Love Media, and I built the live banner ads at SeenThis.",
  source: "AdNews",
  url: "https://www.adnews.com.au/campaigns/the-iconic-livestreams-customer-looks-via-dentsu-creative",
};

export const previews = [
  { title: "CUPRA Formentor - multi-video click", tag: "MCP build", meta: "Video chapter carousel · 300×600, 371×660", url: "https://studio.seenthis.co/preview/cmx6zng8e00ra1abt7fw2rvin.2:a52b951f4202a22d69beb3a85da25f0cbee405f44dd9980d1cd7102a702a9f5a" },
  { title: "Stake DK - live odds", tag: "MCP build", meta: "Live data feed · 6 animated sizes", url: "https://studio.seenthis.co/preview/cmx590eeq00e81bd6so8r5zbv.0:0375d8be98425902000a4d66402f2621f759d2d2fc691c875d5a31015b02479a" },
  { title: "SBS - Australian Wars", tag: "After Effects", meta: "Narrative video · full IAB size set", url: "https://ad-previews.seenthis.co/play/Dbsbk_LTF.0:c22451c8d5fef60cf71e45f581967713d7cf3e3598ec82d976f26e577a0c4444" },
  { title: "Adobe CPG India Q4'25 - swatch hover", tag: "Interactive", meta: "Hover-to-reveal swatches · 970×250, 728×90, 300×600, 300×250", url: "https://ad-previews.seenthis.co/play/EBR3liHCv.0:aef3111ac7dd5e1764aac332c8470c972f347922144c3b4077db38b45595b9e9" },
];

export const airport = [
  { src: "assets/airport/shiseido-future-proof.jpg", title: "Shiseido - The Future-Proof", note: "Ginza crossing pop-up with lit counter and hero column" },
  { src: "assets/airport/bvlgari-christmas.jpg", title: "Bvlgari & Calvin Klein - Christmas", note: "Festive islands with suspended light frames" },
  { src: "assets/airport/bombay-sapphire-pavilion.jpg", title: "Bombay Sapphire - Stir Creativity", note: "Curved glass pavilion and cocktail bar" },
  { src: "assets/airport/miss-dior-blooming.jpg", title: "Miss Dior - Blooming Bouquet", note: "Floral wrapped counter and plinth" },
  { src: "assets/airport/patron-tequila-bar.jpg", title: "Patrón - Tequila bar", note: "Tasting bar with screen tower" },
  { src: "assets/airport/fragrance-light-plinths.jpg", title: "Fragrance pop-up", note: "Fluted light plinths on a coloured floor" },
  { src: "assets/airport/spirits-value-plinth.jpg", title: "Duty Free - 43% more value", note: "Spirits value plinth" },
  { src: "assets/airport/shiseido-future-proof-2.jpg", title: "Shiseido - second angle", note: "Counter wrap and floor graphic" },
];

export const threeD = {
  compare: [
    {
      title: "Marc Jacobs fragrance pop-up",
      where: "Sydney International Airport",
      render: "assets/3d/marc-jacobs-render.jpg",
      built: "assets/3d/marc-jacobs-built.jpg",
      note: "The client wanted a garden theme with a green wall and big flowers. I modelled the whole space in SketchUp so they could see how it would look before it was built.",
    },
    {
      title: "Under Armour shop-in-shop",
      where: "Amart Sports, Wetherill Park",
      render: "assets/3d/under-armour-render.jpg",
      built: "assets/3d/under-armour-built.jpg",
      note: "I planned the wall, bulkhead graphics and fixtures in SketchUp, then did the elevations and specs in InDesign for the builders.",
    },
  ],
  projects: [
    { src: "assets/3d/rivers-tex-render-wide.jpg", title: "Rivers-Tex outerwear pop-up", note: "Fixture layout, hanging and banners modelled in SketchUp" },
    { src: "assets/3d/rivers-baldivis-render.jpg", title: "Rivers Baldivis store concept", note: "Full store layout with fixtures and posters" },
    { src: "assets/3d/rivers-sip-splash-render.jpg", title: "Rivers Sip & Splash", note: "3D merchandising mock-up to plan the in-store display" },
    { src: "assets/3d/marc-jacobs-render-2.jpg", title: "Marc Jacobs - alternate view", note: "Hanging floral canopy and fragrance tower" },
    { src: "assets/3d/rivers-baldivis-front.jpg", title: "Rivers Baldivis - shopfront", note: "Window and entry elevation render" },
    { src: "assets/3d/rivers-tex-render.jpg", title: "Rivers-Tex - plan view", note: "Customer flow through the fixtures" },
    { src: "assets/3d/under-armour-built-2.jpg", title: "Under Armour - as built", note: "The finished shop-in-shop on the floor" },
    { src: "assets/3d/appelles-packaging.jpg", title: "Appelles packaging", note: "Packaging design, die-line and 3D mock-up" },
  ],
};

export const experience = [
  {
    company: "SeenThis",
    role: "Technical Creative Producer (Ad Ops), ANZ",
    dates: "May 2022 - Present",
    points: [
      "The only technical producer in Australia. I build rich media and video ads in HTML, CSS and JavaScript, and in SeenThis Studio using AI and the Studio MCP.",
      "Built the live-streamed banner ads for THE ICONIC's 'Got You Looking' campaign with Dentsu Creative and Love Media.",
      "Run Studio demos for clients and help the sales team scope jobs and give creative ideas.",
      "Look after publisher relationships and fix tag and tracking issues.",
      "Edit video in After Effects and Premiere Pro, and cover the Singapore team when they need help.",
    ],
  },
  {
    company: "Art & Soul Creative Engineers",
    role: "Design Coordinator (Team Leader)",
    dates: "May 2019 - Dec 2021",
    points: [
      "Got promoted to team leader. I gave out jobs to the design team and made sure everything went out on time.",
      "Looked after every stage of production, from layout to organising print, for brand pop-ups at Sydney International Airport.",
      "Checked final layouts and suggested changes before they went to the client.",
    ],
  },
  {
    company: "Art & Soul Creative Engineers",
    role: "Graphic Designer / Finished Artist",
    dates: "Nov 2018 - May 2019",
    points: [
      "Made design layouts and concepts using 3D SketchUp renders, illustration and photos.",
      "Prepared finished art for brand displays and pop-ups.",
    ],
  },
  {
    company: "Rivers (Specialty Fashion Group, now Noni B Group)",
    role: "Packaging Designer / 3D SketchUp Designer",
    dates: "May 2016 - Oct 2018",
    points: [
      "Designed 3D concept stores in SketchUp so the leadership team could see the layout before fit-out, like the Baldivis store.",
      "Made packaging die-lines and looked after the brand labelling manuals.",
      "Worked on the Sip & Splash campaign, doing the packaging die-lines and a 3D mock-up of how the products would look in store.",
      "Designed catalogues, POS and big window posters.",
    ],
  },
  {
    company: "Under Armour",
    role: "Graphic Designer, Retail Marketing",
    dates: "May 2015 - May 2016",
    points: [
      "Designed floorplans, graphics and POS for Under Armour shop-in-shops in Rebel Sport and Amart Sports.",
      "Made 3D SketchUp mock-ups for stores, events, POS and the Rebel conference.",
      "Organised suppliers and installs.",
    ],
  },
  {
    company: "Vanity Group",
    role: "Brand Designer",
    dates: "May 2014 - Mar 2015",
    points: [
      "Designed labels and packaging, including Appelles, and made packaging mock-ups for presentations.",
      "Designed website layouts so clients could see what their site would look like.",
    ],
  },
  {
    company: "OSS Digital",
    role: "Graphic Designer",
    dates: "Mar 2013 - May 2014",
    points: [
      "Got files ready for print and did finished art.",
      "Made 3D concepts and renders so clients could see their space before it was built.",
    ],
  },
  {
    company: "Print Station",
    role: "Graphic Designer & Large-Format Operator",
    dates: "Apr 2012 - Mar 2013",
    points: ["Designed posters, business cards and flyers for all kinds of clients, and ran the large-format printers."],
  },
  {
    company: "The One Magazine",
    role: "Layout Designer",
    dates: "Dec 2009 - Apr 2011",
    points: ["Laid out the magazine and retouched the cover shoots in Photoshop."],
  },
];

export const projects = [
  { title: "A-Z Learning", tags: "React · Rails API", body: "An educational site for children aged 2-5, with an A-Z dictionary, a random-pick button and a mini-game.", img: "assets/a-zproject.png", link: "https://a-z-learning.netlify.app/", linkLabel: "Live site" },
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
  { school: "General Assembly", detail: "Software Engineering Immersive", dates: "2021 - 2022" },
  { school: "UNSW (College of Fine Arts)", detail: "Master of Design, Graphic Design", dates: "2010 - 2012" },
  { school: "Western Sydney University", detail: "Bachelor of Design and Technology, Industrial Graphics: product design, 3D modelling, exhibition design", dates: "2006 - 2009" },
  { school: "TAFE NSW", detail: "Diploma, Product Design and Development", dates: "2003 - 2005" },
];

export const languages = "English · Cantonese";
