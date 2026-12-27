/**
 * Every word on the landing page, in one place.
 *
 * House style: plain sentences, no em dashes, no slogans in place of facts.
 */

/**
 * In-page sections, in scroll order. `id` is the DOM id and the URL hash;
 * `hint` is the line under the label in the mobile menu.
 */
export const SECTIONS = [
  { id: "about", label: "About", hint: "Who we are and how we work" },
  { id: "web-services", label: "Web Services", hint: "Websites, SEO and social media" },
  { id: "ai-solutions", label: "AI Solutions", hint: "Voice agents, chatbots and automation" },
  { id: "why-us", label: "Why Us", hint: "What you can hold us to" },
  { id: "approach", label: "Approach", hint: "How a project runs" },
  { id: "contact", label: "Contact", hint: "WhatsApp, phone and email" },
];

export const CONTACT = {
  email: "technospiritllc@gmail.com",
  phone: "+91 99930 43909",
  phoneHref: "tel:+919993043909",
  whatsappHref: "https://wa.me/919993043909",
  address: ["TechnoSpirit LLC", "319 Upas Ave S", "Galloway, New Jersey 08205", "USA"],
};

export const HERO = {
  words: ["Design.", "Launch.", "Grow."],
  claim: "Without Borders.",
  body: "TechnoSpirit builds websites, AI agents and marketing for businesses, wherever their customers are.",
  exampleNote: "Pictured: a sample site for a made-up bike shop.",
};

export const ABOUT = {
  title: "One team for the whole job.",
  lead: "Most businesses buy their website, design, AI and marketing from separate companies, then spend their time getting them to agree. We do all four, so the decisions get made together.",
  disciplines: [
    { word: "Technology", body: "Fast, secure code that the next developer can read and maintain." },
    { word: "Design", body: "Pages laid out around how people read, decide and act." },
    { word: "AI", body: "Automation where it saves real work. Where it won't, we leave it out." },
    { word: "Growth", body: "Content and campaigns that bring the right people to what we built." },
  ],
};

export const WEB = {
  title: "Websites that pull their weight.",
  lead: "Your site should answer questions, take bookings and show you what's working. We plan it, build it and look after it once it's live.",
  /** Shown beside the dashboard picture. */
  featured: [
    {
      name: "Website Dashboard",
      body: "One private place to see visitors and bookings, edit your content and pull reports.",
    },
    {
      name: "Custom Web Solutions",
      body: "When off-the-shelf software would force you to change how you work, we build around how you already do it.",
      items: ["online stores", "learning platforms", "CRMs", "booking systems", "SaaS products"],
    },
  ],
  entries: [
    {
      name: "Website Creation",
      body: "We settle the structure and the content first, then design and build around them.",
    },
    {
      name: "Responsive Web Design",
      body: "Phone, tablet, laptop and desktop each get a layout that suits the screen.",
    },
    {
      name: "Website Maintenance",
      body: "Security patches, updates, speed checks and support after launch.",
    },
    {
      name: "SEO",
      body: "Clean structure, fast pages and clear content, so search engines can find and rank you.",
    },
  ],
  growth: {
    title: "Digital growth",
    lead: "Building it is half the job. Being found is the other half.",
    entries: [
      {
        name: "Social Media Management",
        body: "We plan, write and schedule your posts, and keep the voice consistent on every channel.",
      },
      {
        name: "Meta Ads",
        body: "Facebook and Instagram campaigns built to bring in leads, then adjusted based on what converts.",
      },
      {
        name: "Content Creation",
        body: "Graphics, videos, captions and ad creative, made regularly instead of once.",
      },
    ],
  },
};

export const AI = {
  title: "Hand over the repeat work.",
  lead: "Calls, messages, data entry, follow-ups. An AI agent can handle the routine ones and pass the rest to a person.",
  entries: [
    {
      name: "AI Voice Calling Agents",
      body: "Agents that make and take phone calls, answer questions, book appointments and hand over to a person when needed.",
    },
    {
      name: "AI Chatbots",
      body: "One assistant for your website, WhatsApp and other messaging apps, with the same answers day and night.",
    },
    {
      name: "AI Tools Integration",
      body: "AI added to the tools your team already uses, so there's no extra place to log in.",
    },
    {
      name: "Custom AI Automation",
      body: "Sorting, routing, drafting, data entry and follow-up, done without someone doing it by hand.",
    },
  ],
  /** The example call. Fictional, and captioned as such on the page. */
  call: {
    caption: "An example call to a made-up bike shop.",
    lines: [
      { who: "Agent", text: "Tandem Street Cycles, how can I help?" },
      { who: "Caller", text: "My back brake is rubbing. Can someone look at it this week?" },
      { who: "Agent", text: "Yes. Thursday at 10:30 or Friday at 2:00?" },
      { who: "Caller", text: "Thursday works. It's Dana." },
      { who: "Agent", text: "You're booked for Thursday at 10:30, Dana. I'll text you a reminder." },
    ],
    recordTitle: "What the shop sees",
    record: [
      ["Customer", "Dana"],
      ["Job", "Rear brake check"],
      ["Booked for", "Thursday, 10:30"],
      ["Next step", "Reminder text"],
    ],
    recordNote: "Every call keeps its recording, transcript and summary.",
  },
};

export const WHY = {
  title: "What you can hold us to.",
  lead: "We'd sooner give you a list you can check than numbers you can't.",
  reasons: [
    { title: "You own everything", body: "The code, the accounts and the infrastructure are yours. No lock-in." },
    { title: "Custom means custom", body: "If a template would do the job, we'll say so and charge accordingly." },
    { title: "You'll know where things stand", body: "What stage we're in, what's blocked and what's next." },
    { title: "Speed, security and SEO from day one", body: "We build them in from the start and keep them up after launch." },
    { title: "Room to grow", body: "We build for the traffic and the team you're heading toward, so growing doesn't mean starting over." },
    { title: "No made-up proof", body: "We won't quote a number without a source, or show a client's logo without their say." },
    { title: "We stay after launch", body: "We maintain and improve what we build. You won't get a zip file and a goodbye." },
  ],
};

export const APPROACH = {
  title: "How a project runs.",
  lead: "Six stages. You always know which one we're in and what comes out of it.",
  steps: [
    { name: "Discover", body: "What the business needs, who it's for and what's in the way." },
    { name: "Design", body: "Structure and screens, agreed before we write production code." },
    { name: "Engineer", body: "Built to be fast, accessible and easy to change later." },
    { name: "Test", body: "Checked on real devices, with the awkward cases included." },
    { name: "Launch", body: "Put live and handed over with the documentation to run it." },
    { name: "Evolve", body: "Measured, maintained and extended as the business changes." },
  ],
};

export const CLOSING = {
  title: "Tell us what you need.",
  lead: "A few plain sentences is enough. We'll come back with how we'd build it, what it takes and how long it runs.",
};

export const FOOTER = {
  body: "Websites, AI and digital growth, for businesses in any time zone.",
};
