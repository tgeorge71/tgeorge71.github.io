/* ============================================================
   PROJECTS — the cards on the home page and each project's own page.

   Add a project: copy one { ... } block and give it a new `slug`
   (lowercase, dashes, no spaces). Its page is project.html?id=<slug>.

   status: "shipped" | "building" | "soon"
   Upcoming projects use status "soon" and are counted under "Upcoming".
   They only need slug, title, status and category; add the rest when ready.

   ---- Writing about a project ----
   `sections` is the write-up on the project's page. Each section has:
     heading  — the section title
     text     — your writing. Leave a blank line between paragraphs.
     image    — optional, path to a picture (see below)
     caption  — optional, a line under the picture

   ---- Adding pictures ----
   1. Put the picture in the images folder, e.g. images/ai-chatbot/flow.png
   2. Use that path as a section's `image`, or as the project's `cover`
      (a large picture at the top of the project page).
   ============================================================ */

const PROJECTS = [
  {
    slug: "ai-chatbot",
    title: "AI Chatbot",
    tagline: "Agentforce, from 0 to 1.",
    status: "shipped",
    category: "AI",
    role: "Product Manager",
    problem: "Agents spent their time answering routine product and order-lifecycle chats. I launched an Agentforce AI chatbot from 0 to 1 to handle them.",
    impact: "70% of chats automated · 10K chats deflected · $35K saved a year",
    tags: ["Agentforce", "Salesforce", "AI"],
    // cover: "images/ai-chatbot/cover.png",
    sections: [
      // {
      //   heading: "How it works",
      //   text: `First paragraph.
      //
      //   Second paragraph.`,
      //   image: "images/ai-chatbot/flow.png",
      //   caption: "The conversation flow",
      // },
    ],
  },
  {
    slug: "order-status-self-service",
    title: "Order Status Self-Service",
    tagline: "Answers without the phone call.",
    status: "shipped",
    category: "CX",
    role: "Product Manager",
    problem: "Order status was a top reason customers called in. I led AWS self-service for it, from discovery to launch.",
    impact: "40K fewer calls · $50K saved a year",
    tags: ["AWS", "Self-service"],
    sections: [],
  },
  {
    slug: "contact-center-migration",
    title: "Contact Center Migration",
    tagline: "A $10M move to AWS Connect and Salesforce Voice.",
    status: "building",
    category: "Platform",
    role: "Product Manager",
    problem: "Telephony costs were too high for a $200M-revenue business. I'm leading the migration from business case and platform selection through phased cutover.",
    impact: "$120K a year in projected savings",
    tags: ["AWS Connect", "Salesforce Voice"],
    sections: [],
  },
  {
    slug: "employee-sick-line",
    title: "Automated Employee Sick Line",
    tagline: "Calling in sick, automated.",
    status: "shipped",
    category: "Automation",
    role: "Product Manager",
    problem: "Every sick call from plant workers was answered by hand, adding up to about 2K hours a year. I launched an automated sick line that handles those calls on its own.",
    impact: "Serves 5K+ employees · Saves ~2K hours a year",
    tags: [],
    sections: [],
  },
  {
    slug: "incident-monitoring",
    title: "Real-Time Incident Monitoring",
    tagline: "See the impact, fix it faster.",
    status: "shipped",
    category: "Platform",
    role: "Product Manager",
    problem: "When P1 incidents hit, the team couldn't see their impact in real time. I led the end-to-end rollout of New Relic monitoring to surface it.",
    impact: "60% faster P1 resolution (MTTR)",
    tags: ["New Relic", "Observability"],
    sections: [],
  },
  {
    slug: "kpi-dashboards",
    title: "Leadership KPI Dashboards",
    tagline: "One trusted source for monthly reviews.",
    status: "shipped",
    category: "Data",
    role: "Data Analyst",
    problem: "Leadership needed reliable KPIs for monthly operational reviews, drawn from Oracle customer data under strict privacy controls. I built SQL and Tableau dashboards and produced the Monthly Operational Reports (MOR) on key business KPIs.",
    impact: "Dashboards became leadership's KPI source · Helped retire tech debt",
    tags: ["SQL", "Tableau", "Alteryx", "Oracle"],
    sections: [],
  },
  {
    slug: "ai-voice-agent",
    title: "AI Voice Agent",
    tagline: "A phone agent that answers product questions, tracks shipments and takes orders.",
    status: "soon",
    category: "AI",
    role: "Product Manager",
    tags: [],
    sections: [],
  },
  {
    slug: "sms-sick-line",
    title: "SMS Sick Line",
    tagline: "Call in sick with a single text.",
    status: "soon",
    category: "Automation",
    role: "Product Manager",
    tags: [],
    sections: [],
  },
];

const STATUS_LABEL = { shipped: "Shipped", building: "In progress", soon: "Coming soon" };
