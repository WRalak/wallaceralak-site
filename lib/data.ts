export type Service = { title: string; text: string; stack: string };
export type LiveProject = {
  name: string;
  url: string;
  role: string;
  text: string;
  links: { label: string; href: string }[];
};
export type Row = { name: string; text: string; href?: string; meta?: string };

const gh = "https://github.com/WRalak/";

export const contact = {
  email: "wallaceralak@gmail.com",
  phone: "+254 718 600 199",
  whatsapp: "https://wa.me/254718600199",
  linkedin: "https://www.linkedin.com/in/wallace-ralak-bb66482b9",
  github: "https://github.com/WRalak",
};

export const taglines = [
  "Full-stack software engineer in Mombasa",
  "Websites, apps, payments and AI",
  "Built in Kenya, shipped anywhere",
];

export const services: Service[] = [
  { title: "Websites & web apps", text: "Sites, storefronts, dashboards and SaaS platforms.", stack: "Next.js · React · TypeScript · Tailwind" },
  { title: "Mobile apps", text: "Android and iOS from one codebase, tested before release.", stack: "Flutter · React Native · Expo · offline sync" },
  { title: "Back ends & M-Pesa", text: "APIs, databases and payments that reconcile.", stack: "Node.js · NestJS · PostgreSQL · Daraja" },
  { title: "AI features & agents", text: "Assistants that answer from your own data, in English or Swahili.", stack: "Claude · OpenAI · RAG · MCP" },
  { title: "DevOps & security", text: "The same safe path from laptop to production, every time.", stack: "Docker · GitHub Actions · Vercel · Trivy" },
  { title: "IT support", text: "Help when computers, email, networks or accounts stop working.", stack: "Setup · troubleshooting · email & domains · backups" },
  { title: "Project management", text: "Scope, people and deadlines kept in step.", stack: "Sprints · roadmaps · weekly updates" },
];

export const live: LiveProject[] = [
  {
    name: "Ziarra",
    url: "https://ziarra.world/",
    role: "Group travel platform · Ziara Global Ventures, 2026",
    text: "Technical project manager and full-stack developer. 60+ merged commits: analytics, backend filtering, group booking and the creator onboarding flow.",
    links: [
      { label: "Android app", href: "https://play.google.com/store/apps/details?id=com.app.ziara" },
      { label: "iPhone app", href: "https://apps.apple.com/ke/app/ziarra/id6748342447" },
      { label: "Business portal", href: "https://business.ziarra.world/" },
      { label: "Creator onboarding", href: "https://ziarra.world/creator/onboarding?redirect=/creator/dashboard" },
    ],
  },
  { name: "mcpforge", url: "https://mcpforge.dev/", role: "API-to-MCP server platform · 2026", text: "Frontend developer. Built the Next.js front end for a service that turns OpenAPI and Postman specs into hosted MCP servers for AI agents, on a Ruby back end.", links: [] },
  { name: "HAYA", url: "https://www.usehaya.com/", role: "SaaS for tour operators · contract, 2025", text: "Full-stack features in Next.js and Supabase, including AI-generated itineraries.", links: [] },
  {
    name: "Tukai",
    url: "https://www.tukai.co/",
    role: "Travel & outdoor experiences app · contract, 2025",
    text: "React Native front end with listings, categories and location-based discovery for hikes, road trips and local communities. Live on Android and iPhone.",
    links: [
      { label: "Android app", href: "https://play.google.com/store/apps/details?id=com.tukaitravels.app" },
      { label: "iPhone app", href: "https://apps.apple.com/us/app/tukai/id6751051486" },
    ],
  },
  { name: "Kontorva", url: "https://www.kontorva.com/", role: "Recruiter–developer matching · Tallinn, 2023–2026", text: "Features and APIs in React, Laravel and MySQL for a remote team in Estonia.", links: [] },
  { name: "Solgates", url: "https://solgates.com/", role: "Fashion storefront · contract, 2025", text: "Storefront rebuilt in Remix as part of a brand refresh.", links: [] },
];

export const products: Row[] = [
  { name: "Mtaani", text: "Neighbourhood shopping and delivery: customer, shop and rider apps plus admin.", href: gh + "mtaa-duka" },
  { name: "ChamaHub", text: "Savings-group management with loans, payouts and M-Pesa reconciliation.", href: gh + "chama-app" },
  { name: "Pesa", text: "Mobile-first financial app in Flutter with a realtime API and admin console.", href: gh + "pesa-app" },
  { name: "WalkTogether", text: "Fitness club SaaS with offline GPS tracking and payments.", href: gh + "WalkTogether" },
  { name: "Mtindo", text: "Kenyan fashion marketplace with a 3D clothing rail.", href: gh + "3Dapp" },
  { name: "Carma", text: "Vehicle records and garage platform with a Claude-powered assistant." },
  { name: "CampusBot", text: "Swahili and English assistant answering from university documents." },
];

export const sites: Row[] = [
  { name: "Rahdo Realtors", text: "Property marketplace for land and houses across Kenya.", href: "https://land-application.vercel.app/" },
  { name: "MASQ Enterprises", text: "Members-only private car hire in Nairobi.", href: "https://masq-enterprises.vercel.app/" },
  { name: "Ziarra landing", text: "Landing page for Ziarra’s travel app.", href: "https://ziaraqr.vercel.app/" },
  { name: "PropSpace", text: "Property-search concept with sample data.", href: "https://property-platform-rho.vercel.app/" },
  { name: "SmartSeason", text: "Field-monitoring demo with admin and agent logins.", href: "https://smartseason-app.vercel.app/" },
];

export const experience: Row[] = [
  { name: "Ziara Global Ventures", text: "Technical project manager & full-stack developer · Kenya", meta: "2026" },
  { name: "Kontorva", text: "Software developer · remote, Tallinn, Estonia", meta: "2023–26" },
  { name: "Valhko", text: "AI developer, building agents · remote, UK", meta: "2025" },
  { name: "Gracify Technologies", text: "Mobile developer & QA on MyLook · Yaoundé, Cameroon", meta: "2025" },
  { name: "Freelance", text: "HAYA, Tukai, Solgates, Rahdo Realtors, MASQ and others", meta: "2025–" },
];

export const topics = [
  "A website or web app",
  "A mobile app (Flutter or React Native)",
  "M-Pesa or payments",
  "An AI feature or agent",
  "DevOps, hosting or security",
  "IT support",
  "Project management",
  "Something else",
];
