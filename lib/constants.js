export const PROFILE = {
  name: "Nizamudeen N",
  role: "Full Stack AI Developer",
  roleSub: "React.js · Next.js · Node.js · TypeScript · AI Engineering",
  tagline: "Engineering fast, scalable web apps & AI-accelerated digital products.",
  location: "Dubai, United Arab Emirates",
  email: "workfornizam@gmail.com",
  phone: "+971509062245",
  phoneDisplay: "+971 50 906 2245",
  whatsapp: "https://wa.me/971509062245",
  whatsappDisplay: "+971 50 906 2245",
  linkedin: "https://www.linkedin.com/in/nizamudeen-n-46574b218",
  github: "https://github.com/Nizamudeen07",
  resumeUrl: "/resume.pdf",
};

export const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export const ABOUT_STATS = [
  { num: "~3 yrs", label: "Production experience" },
  { num: "15+", label: "Reusable UI components" },
  { num: "35%", label: "Faster feature delivery" },
  { num: "30%", label: "Bundle size reduction" },
];

export const EXPERIENCE = [
  {
    role: "Software Engineer – Frontend & Full Stack",
    company: "Solwyz Technologies",
    companyUrl: "https://www.solwyz.com/",
    meta: "Jun 2024 – Aug 2026 · Trivandrum, India",
    stack: ["React.js", "Next.js", "TypeScript", "Node.js", "Tailwind CSS", "CI/CD"],
    bullets: [
      "Engineered 15+ reusable React.js components with TypeScript, cutting feature development time by 35%.",
      "Built SEO-optimized Next.js apps with SSR, SSG, and ISR, improving Lighthouse scores and Core Web Vitals.",
      "Reduced bundle size by 30% via code splitting, lazy loading, and dynamic imports.",
      "Delivered live enterprise products including Solwyz HRMS, the Solwyz corporate platform, and client portfolios.",
      "Integrated REST APIs, role-based auth, payment gateways, and analytics; deployed on Vercel & Netlify with CI/CD.",
      "Leveraged AI engineering workflows with Claude, ChatGPT, Copilot, Cursor, and Antigravity to ship reliable code faster.",
    ],
  },
  {
    role: "Junior Full Stack Developer",
    company: "DX Global Software Solutions",
    meta: "Nov 2023 – May 2024 · Kochi, India",
    stack: ["React.js", "JavaScript", "REST APIs", "State Management", "Figma"],
    bullets: [
      "Delivered pixel-perfect, responsive React.js interfaces from Figma across desktop and mobile viewports.",
      "Integrated REST APIs with structured state management, error handling, and async data flows.",
      "Collaborated in Agile sprints — participating in code reviews, sprint planning, and production releases.",
    ],
  },
];

export const FEATURED_PROJECT = {
  title: "Solwyz HRMS — Workforce & Attendance Platform",
  category: "Live SaaS Product",
  url: "https://solwyz-hrms.netlify.app/",
  domain: "solwyz-hrms.netlify.app",
  challenge: "Unify employee check-ins, attendance tracking, leave approvals, and HR operations in one responsive portal",
  description:
    "Designed and built an end-to-end Human Resource Management System featuring secure role-based authentication, real-time employee check-in/check-out workflows, leave & shift tracking, and an intuitive admin control center.",
  highlights: [
    "Secure admin & employee authentication flow",
    "Daily check-in / check-out & attendance tracking",
    "Employee directory, leave requests & approvals",
    "Clean, responsive dashboard built for everyday HR teams",
  ],
  credentials: {
    label: "Demo Admin Check-in Credentials",
    email: "admin@solwyz.com",
    password: "admin@123",
  },
  tech: ["React.js", "Next.js", "Tailwind CSS", "REST APIs", "RBAC Auth", "Netlify"],
};

export const PROJECTS = [
  {
    title: "Solwyz Technologies — Official Corporate Platform",
    category: "Live Website",
    url: "https://www.solwyz.com/",
    domain: "www.solwyz.com",
    challenge: "Present enterprise ERP, custom software, and digital services with high-converting UX and strong SEO",
    description:
      "Built the flagship digital presence for Solwyz Technologies — showcasing custom web & mobile engineering, industry-specific ERP/CRM platforms (pharma, healthcare, retail), and digital growth services in a sleek, responsive architecture.",
    tech: ["Next.js", "React.js", "Tailwind CSS", "Technical SEO", "Responsive UI"],
    stats: [
      { value: "Live", label: "production corporate site" },
      { value: "ERP & Web", label: "enterprise service showcase" },
    ],
  },
  {
    title: "Hazeena Chemicals — Brand & Product Portfolio",
    category: "Client Portfolio",
    url: "https://hazeenachemicals.netlify.app/",
    domain: "hazeenachemicals.netlify.app",
    challenge: "Modernize a chemical manufacturer's catalog and B2B/B2C presence for clarity and fast mobile browsing",
    description:
      "Crafted a clean, product-focused company portfolio website for Hazeena Chemicals, spotlighting household and industrial cleaning formulations, quality standards, and direct business inquiry pathways.",
    tech: ["React.js", "Tailwind CSS", "Responsive Design", "Product Catalog", "Netlify"],
    stats: [
      { value: "Live", label: "client portfolio site" },
      { value: "B2B / B2C", label: "product & inquiry flow" },
    ],
  },
  {
    title: "Admin Analytics Dashboard",
    category: "Engineering Case Study",
    challenge: "Surface real-time analytics over 10,000+ records without sacrificing rendering speed",
    description:
      "Built a production-ready admin dashboard with real-time KPI widgets, interactive charts, and dynamic data tables — engineered with lazy loading, memoization, and list virtualization to remain smooth at scale.",
    tech: ["React.js", "JavaScript", "Tailwind CSS", "REST APIs", "Recharts", "Context API"],
    stats: [
      { value: "10,000+", label: "records handled" },
      { value: "<2s", label: "initial load time" },
      { value: "RBAC", label: "role-based access" },
    ],
  },
  {
    title: "SEO-Optimized Business Website",
    category: "Performance Architecture",
    challenge: "Maximize organic search visibility and page speed for a content-driven business platform",
    description:
      "Engineered a high-performance Next.js App Router website combining SSR, SSG, and ISR with technical SEO best practices — dynamic routing, automated metadata, XML sitemaps, and semantic markup.",
    tech: ["Next.js", "App Router", "SSR", "SSG", "ISR", "Tailwind CSS"],
    stats: [
      { value: "95+", label: "Lighthouse SEO" },
      { value: "<1s", label: "TTFB" },
    ],
  },
];

export const SKILL_FLOW = [
  { tier: "01 · Frontend UI", items: "React.js · Next.js · TypeScript · JavaScript · Angular · Tailwind CSS" },
  { tier: "02 · State & Data", items: "Redux Toolkit · React Query · Context API · Optimistic UI" },
  { tier: "03 · Backend & APIs", items: "Node.js · Express.js · REST APIs · Auth & RBAC" },
  { tier: "04 · AI & Automation", items: "LLM APIs · Prompt Engineering · Claude · Cursor · Copilot · Antigravity" },
  { tier: "05 · Data & Cloud", items: "MongoDB · PostgreSQL · Vercel · Netlify · GitHub Actions CI/CD" },
];

export const SKILL_GROUPS = [
  { name: "Frontend Engineering", items: ["React.js", "Next.js (App Router)", "TypeScript", "JavaScript (ES2023+)", "Angular", "HTML5 / CSS3"] },
  { name: "AI & Intelligent Apps", items: ["AI API Integrations", "Prompt Engineering", "AI-Assisted Architecture", "Claude & ChatGPT", "Cursor & Copilot", "Antigravity"] },
  { name: "Backend & APIs", items: ["Node.js", "Express.js", "RESTful APIs", "JWT / RBAC Auth", "Payment Gateways"] },
  { name: "State & Performance", items: ["Redux Toolkit", "React Query", "Context API", "SSR / SSG / ISR", "Code Splitting & Core Web Vitals"] },
  { name: "UI Systems & Styling", items: ["Tailwind CSS", "Framer Motion", "Material UI", "Bootstrap", "Figma to Code"] },
  { name: "Databases & DevOps", items: ["MongoDB", "PostgreSQL", "Vercel & Netlify", "Git / GitHub", "GitHub Actions CI/CD"] },
];

export const BUILD_STEPS = [
  "Product discovery & architecture",
  "Figma-to-code UI precision",
  "AI-accelerated prototyping",
  "React.js / Next.js engineering",
  "Node.js, DB & LLM API wiring",
  "Core Web Vitals optimization",
  "Automated CI/CD pipelines",
  "Production launch on Vercel / Netlify",
];

export const AI_TOOLS = ["Claude", "ChatGPT", "Cursor", "GitHub Copilot", "Antigravity", "LLM APIs"];

export const EDUCATION = [
  { program: "MERN Stack Development", school: "Luminar Technolab", meta: "Apr 2023 – Nov 2023" },
  { program: "B.Sc. Botany", school: "Catholicate College, Pathanamthitta", meta: "Jan 2018 – Jan 2021" },
];
