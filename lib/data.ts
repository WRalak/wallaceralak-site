// All site content lives here. Edit and push: Vercel rebuilds automatically.

export type Link = { label: string; href: string };
export type Offer = { title: string; text: string; stack: string[]; covers: string };
export type Project = {
  slug: string;
  name: string;
  /** three-letter waybill code shown on the cover */
  code: string;
  url: string;
  kind: string;
  year: string;
  engagement: string;
  role: string;
  summary: string;
  brief: string;
  did: string[];
  outcome: string[];
  stack: string[];
  links: Link[];
};
export type Row = { name: string; text: string; href?: string; meta?: string };
export type Leg = { to: string; place: string; company: string; role: string; when: string };

const gh = "https://github.com/WRalak/";

export const siteUrl = "https://www.wallaceralak.co.ke";

export const contact = {
  email: "wallaceralak@gmail.com",
  phone: "+254 718 600 199",
  whatsapp: "https://wa.me/254718600199",
  linkedin: "https://www.linkedin.com/in/wallace-ralak-bb66482b9",
  github: "https://github.com/WRalak",
  /** shown next to the form; change it if you promise something different */
  responseTime: "Available 24/7, any day of the week",
};

export const hero = {
  lines: ["Software,", "shipped like", "cargo."],
  proposition:
    "Full-stack engineer in Mombasa building web and mobile apps, payments (M-Pesa, Paystack, Flutterwave) and AI agents: checked, tracked and delivered on time.",
};

export const offers: Offer[] = [
  {
    title: "Web & Mobile Apps",
    text: "Websites, storefronts, dashboards and SaaS platforms, plus Android and iOS apps from one codebase, tested before release.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind", "Flutter", "React Native", "Expo", "Offline sync"],
    covers: "Websites & web apps · Mobile apps",
  },
  {
    title: "Payments & Backends",
    text: "APIs, databases and payment flows with M-Pesa, Paystack and Flutterwave (mobile money and cards) that reconcile, so the money and the records always agree.",
    stack: ["M-Pesa Daraja", "Paystack", "Flutterwave", "Node.js", "NestJS", "PostgreSQL", "Laravel", "Supabase"],
    covers: "Back ends & payments: M-Pesa, Paystack, Flutterwave",
  },
  {
    title: "AI & Automation",
    text: "Assistants and agents that answer from your own data, in English or Swahili, wired into the tools you already use.",
    stack: ["Claude", "OpenAI", "RAG", "MCP", "Agents"],
    covers: "AI features & agents",
  },
  {
    title: "DevOps & Support",
    text: "The same safe path from laptop to production, every time, and help when computers, email, networks or accounts stop working.",
    stack: ["Docker", "GitHub Actions", "Vercel", "Trivy", "Email & domains", "Backups"],
    covers: "DevOps & security · IT support",
  },
];

/** Everything else I do, shown as tags under the four offers. */
export const tags = [
  "Project management",
  "Sprints & roadmaps",
  "Weekly updates",
  "QA & testing",
  "IT support",
  "Email & domains",
  "Security scanning",
  "Swahili & English",
];

export const marquee = [
  "Next.js",
  "React Native",
  "Flutter",
  "M-Pesa Daraja",
  "Paystack",
  "Flutterwave",
  "Node.js",
  "PostgreSQL",
  "AI agents",
  "MCP",
  "Docker",
  "GitHub Actions",
];

export const projects: Project[] = [
  {
    slug: "ziarra",
    name: "Ziarra",
    code: "ZRA",
    url: "https://ziarra.world/",
    kind: "Group travel platform",
    year: "2026",
    engagement: "Ziara Global Ventures",
    role: "Technical project manager & full-stack developer",
    summary: "60+ merged commits across analytics, backend filtering, group booking and creator onboarding.",
    brief: "Ziarra is a group travel platform with apps for travellers, a portal for businesses and a flow for creators who host trips.",
    did: [
      "Ran the project as technical project manager while building as a full-stack developer.",
      "Shipped 60+ merged commits: analytics, backend filtering, group booking and the creator onboarding flow.",
    ],
    outcome: ["Live on Android and iPhone, with a business portal and creator onboarding on the web."],
    stack: ["Full-stack web", "Mobile apps", "Analytics"],
    links: [
      { label: "Website", href: "https://ziarra.world/" },
      { label: "Android app", href: "https://play.google.com/store/apps/details?id=com.app.ziara" },
      { label: "iPhone app", href: "https://apps.apple.com/ke/app/ziarra/id6748342447" },
      { label: "Business portal", href: "https://business.ziarra.world/" },
      { label: "Creator onboarding", href: "https://ziarra.world/creator/onboarding?redirect=/creator/dashboard" },
    ],
  },
  {
    slug: "mcpforge",
    name: "mcpforge",
    code: "MCP",
    url: "https://mcpforge.dev/",
    kind: "API-to-MCP server platform",
    year: "2026",
    engagement: "Frontend developer",
    role: "Frontend developer",
    summary: "Next.js front end for a service that turns API specs into hosted MCP servers for AI agents.",
    brief:
      "mcpforge takes an API spec (OpenAPI, Swagger, Postman and others) and turns it into a curated, hosted MCP server that AI agents such as Claude and Cursor can use.",
    did: ["Built the Next.js front end on top of a Ruby back end."],
    outcome: ["Live at mcpforge.dev, free during early access."],
    stack: ["Next.js", "TypeScript", "Ruby back end", "MCP"],
    links: [{ label: "Website", href: "https://mcpforge.dev/" }],
  },
  {
    slug: "haya",
    name: "HAYA",
    code: "HYA",
    url: "https://www.usehaya.com/",
    kind: "SaaS for tour operators",
    year: "2025",
    engagement: "Contract",
    role: "Full-stack developer",
    summary: "Full-stack features in Next.js and Supabase, including AI-generated itineraries.",
    brief: "HAYA is software for tour operators to run their trips and itineraries.",
    did: ["Built full-stack features in Next.js and Supabase, including AI-generated itineraries."],
    outcome: ["Live at usehaya.com."],
    stack: ["Next.js", "Supabase", "AI"],
    links: [{ label: "Website", href: "https://www.usehaya.com/" }],
  },
  {
    slug: "tukai",
    name: "Tukai",
    code: "TKI",
    url: "https://www.tukai.co/",
    kind: "Travel & outdoor experiences app",
    year: "2025",
    engagement: "Contract",
    role: "React Native developer",
    summary: "React Native front end with listings, categories and location-based discovery.",
    brief:
      "Tukai helps people in Kenya find hikes, road trips, camping and local communities, and join or host experiences.",
    did: ["Built the React Native front end: listings, categories and location-based discovery."],
    outcome: ["Live on Google Play and the App Store."],
    stack: ["React Native", "Location", "Mobile"],
    links: [
      { label: "Website", href: "https://www.tukai.co/" },
      { label: "Android app", href: "https://play.google.com/store/apps/details?id=com.tukaitravels.app" },
      { label: "iPhone app", href: "https://apps.apple.com/us/app/tukai/id6751051486" },
    ],
  },
  {
    slug: "kontorva",
    name: "Kontorva",
    code: "KTV",
    url: "https://www.kontorva.com/",
    kind: "Recruiter–developer matching",
    year: "2023–26",
    engagement: "Remote · Tallinn, Estonia",
    role: "Software developer",
    summary: "Features and APIs in React, Laravel and MySQL for a remote team in Estonia.",
    brief: "Kontorva matches recruiters with software developers.",
    did: ["Built features and APIs in React, Laravel and MySQL as part of a remote team based in Tallinn."],
    outcome: ["Three years shipping with a distributed team across two time zones."],
    stack: ["React", "Laravel", "MySQL"],
    links: [{ label: "Website", href: "https://www.kontorva.com/" }],
  },
  {
    slug: "solgates",
    name: "Solgates",
    code: "SGT",
    url: "https://solgates.com/",
    kind: "Fashion storefront",
    year: "2025",
    engagement: "Contract",
    role: "Front-end developer",
    summary: "Storefront rebuilt in Remix as part of a brand refresh.",
    brief: "Solgates is a fashion brand selling online.",
    did: ["Rebuilt the storefront in Remix as part of a brand refresh."],
    outcome: ["Live at solgates.com, with a Solgates Seller app on Google Play for sellers to list streetwear and handle orders."],
    stack: ["Remix", "E-commerce", "Mobile"],
    links: [
      { label: "Website", href: "https://solgates.com/" },
      { label: "New storefront (staging)", href: "https://staging.solgates.com/" },
      { label: "Seller app (Android)", href: "https://play.google.com/store/apps/details?id=com.solgates.app" },
    ],
  },
];

export const products: Row[] = [
  { name: "Mtaani", text: "Neighbourhood shopping and delivery: customer, shop and rider apps plus admin.", href: gh + "mtaa-duka" },
  { name: "ChamaHub", text: "Savings-group management with loans, payouts and M-Pesa reconciliation.", href: gh + "chama-app" },
  { name: "Pesa", text: "Mobile-first financial app in Flutter with a realtime API and admin console.", href: gh + "pesa-app" },
  { name: "WalkTogether", text: "Fitness club SaaS with offline GPS tracking and payments.", href: gh + "WalkTogether" },
  { name: "Mtindo", text: "Kenyan fashion marketplace with a 3D clothing rail.", href: gh + "3Dapp" },
  { name: "Carma", text: "Vehicle records and garage platform with a Claude-powered assistant.", href: "https://github.com/Carman-App" },
  { name: "CampusBot", text: "Swahili and English assistant answering from university documents." },
];

export const sites: Row[] = [
  { name: "Rahdo Realtors", text: "Property marketplace for land and houses across Kenya.", href: "https://land-application.vercel.app/" },
  { name: "MASQ Enterprises", text: "Members-only private car hire in Nairobi.", href: "https://masq-enterprises.vercel.app/" },
  { name: "Ziarra landing", text: "Landing page for Ziarra’s travel app.", href: "https://ziaraqr.vercel.app/" },
  { name: "PropSpace", text: "Property-search concept with sample data.", href: "https://property-platform-rho.vercel.app/" },
  { name: "SmartSeason", text: "Field-monitoring demo with admin and agent logins.", href: "https://smartseason-app.vercel.app/" },
];

/** Experience, oldest first, written as legs of one itinerary out of Mombasa. */
export const itinerary: Leg[] = [
  { to: "EE", place: "Tallinn, Estonia · remote", company: "Kontorva", role: "Software developer", when: "2023–26" },
  { to: "CM", place: "Yaoundé, Cameroon", company: "Gracify Technologies", role: "Mobile developer & QA on MyLook", when: "2025" },
  { to: "GB", place: "United Kingdom · remote", company: "Valhko", role: "AI developer, building agents", when: "2025" },
  { to: "∞", place: "Anywhere", company: "Freelance", role: "HAYA, Tukai, Solgates, Rahdo Realtors, MASQ and others", when: "2025–" },
  { to: "KE", place: "Kenya", company: "Ziara Global Ventures", role: "Technical project manager & full-stack developer", when: "2026" },
];

/** Plain facts used as proof. Add real client results and quotes here when you have them. */
export const proof = [
  { figure: "60+", label: "merged commits on Ziarra" },
  { figure: "4", label: "countries shipped for: Kenya, UK, Estonia, Cameroon" },
  { figure: "6", label: "live products I helped build, two of them in both app stores" },
  { figure: "3 yrs", label: "with a remote team in Tallinn" },
];

export const topics = [
  "A website or web app",
  "A mobile app (Flutter or React Native)",
  "Payments (M-Pesa, Paystack, Flutterwave)",
  "An AI feature or agent",
  "DevOps, hosting or security",
  "IT support",
  "Project management",
  "Something else",
];
