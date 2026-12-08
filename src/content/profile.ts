/** One run of the hero line; `accent` lifts it out of the sentence. */
export type HookSegment = { text: string; accent?: boolean };

export const profile = {
  name: "Hardi Shah",
  firstName: "Hardi",
  lastName: "Shah",
  initials: "HS",
  /** The hero line, as it reads on the page. */
  title: "Freelance | Full-Stack Engineer",
  /** Same role without the separator — for <title> and OG, where a pipe
   *  next to the em dash in `Name — Role` reads as broken punctuation. */
  titleShort: "Freelance Full-Stack Engineer",
  location: "Ahmedabad, Gujarat, India",
  locationShort: "Ahmedabad, India",
  // Address and profile URL are identifiers, not the display name — they
  // stay as they are until the accounts behind them change.
  email: "hardi.mht45@gmail.com",
  phone: "+91 74350 84418",
  linkedin: "https://www.linkedin.com/in/hardi-mehta-a60947146",
  /** Left empty until the real profile exists — the hero hides the icon
   *  rather than linking somewhere invented. */
  github: "",
  resumePath: "/HardiShah_Resume.pdf",
  yearsExperience: "5+",

  /**
   * The hero line. Two sentences, because nobody reads a third one standing
   * up — it has to land the claim and the proof before the scroll starts.
   *
   * Segments rather than a string so the component can accent the words that
   * matter without any markup living in content, and without the fragile
   * find-and-replace that highlighting a plain string would need.
   */
  hook: [
    { text: "I build " },
    { text: "AI and automation", accent: true },
    { text: " for clients across the UAE, US, UK and India — and " },
    { text: "web applications", accent: true },
    {
      text: " end to end, from the interface to the infrastructure underneath. ",
    },
    { text: "More than five years", accent: true },
    { text: " of professional experience in web design and development." },
  ] as HookSegment[],

  /** One line under the About heading — and it has to stay one line. */
  baseline: "Building web applications that hold up in production.",

  /** The career-vision card. Segments, same as `hook`. */
  careerVision: [
    {
      text: "Building practical systems that solve real problems has always pulled me in — and curiosity kept pulling me deeper into how ",
    },
    { text: "software, AI and everyday business workflows", accent: true },
    {
      text: " come together. Five years of building products and leading technical work taught me that the best solutions aren’t the most elaborate ones: they start with understanding how the work really happens, and build only what helps. So I turn slow manual routines, messy processes and clunky software into ",
    },
    { text: "systems that save time and move the needle", accent: true },
    {
      text: " — workflow automation, AI assistants, document processing and the custom tools a business actually runs on. The stack underneath is React, Node.js and the MERN stack, on AWS.",
    },
  ] as HookSegment[],

  /**
   * "Quick facts" — how I work, not what my phone number is. Contact details
   * live in the contact card and the footer; repeating them here would make
   * this a second business card instead of a reason to keep reading.
   */
  quickFacts: [
    { icon: "code", text: "Clean, maintainable code the next person can change safely" },
    { icon: "layers", text: "Comfortable across the stack — React through Node to AWS" },
    { icon: "users", text: "Mentored junior engineers and ran technical interviews" },
    { icon: "compass", text: "Start with how the work really happens, then build only what helps" },
    { icon: "sparkles", text: "Untangle bottlenecks — automation, AI assistants, document processing" },
    { icon: "handshake", text: "Freelance, agency and full-time work all welcome" },
  ] as const,

  /** The three beats of the About arc — headings are what the page shows. */
  aboutPanels: [
    {
      label: "01 / FOUNDATION",
      heading: "Five years of shipping the web.",
      body: "React, Node.js and the MERN stack, from an e-commerce platform handling 5M+ product records to a multi-tenant SaaS built from the ground up. Hands-on with AWS and application deployment throughout.",
    },
    {
      label: "02 / FOCUS",
      heading: "Full stack: interface to infrastructure.",
      body: "I redesigned Clara, AppVentory's in-product AI assistant, from a rigid fixed pipeline into an agentic tool-calling system on a ReAct architecture — LLM function-calling, RAG over Qdrant, Node.js and Redis.",
    },
    {
      label: "03 / PRACTICE",
      heading: "Discovery first, then build.",
      body: "I start where the work actually happens — watching the routine, finding the bottleneck — then build only what moves it forward. Inside a team that meant driving architecture, reviewing pull requests and mentoring junior engineers; for clients it means scoping the problem before writing a line of the system. Domains: SaaS, FinOps, and e-commerce.",
    },
  ],
} as const;

export type Profile = typeof profile;
