import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import { FEATURED_PROJECT, PROFILE, PROJECTS } from "@/lib/constants";
import "lenis/dist/lenis.css";
import "./globals.css";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://nizamudeen.dev";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport = {
  themeColor: "#08090b",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Nizamudeen N | Full Stack Developer — React.js, Next.js, Node.js",
    template: "%s | Nizamudeen N",
  },
  description:
    "Full Stack Developer based in Dubai, UAE, specializing in React.js, Next.js, Node.js, and TypeScript — nearly 3 years building high-performance SaaS dashboards, HRMS platforms, and SEO-optimized web applications.",
  keywords: [
    "Nizamudeen N",
    "Full Stack Developer Dubai",
    "Frontend Developer UAE",
    "React.js Developer",
    "Next.js Developer",
    "Node.js Developer",
    "TypeScript Developer",
    "MERN Stack Developer",
    "Software Engineer Dubai",
    "Solwyz HRMS",
  ],
  authors: [{ name: PROFILE.name, url: SITE_URL }],
  creator: PROFILE.name,
  publisher: PROFILE.name,
  category: "technology",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Nizamudeen N | Full Stack Developer",
    description:
      "Full Stack Developer in Dubai, UAE — React.js, Next.js, Node.js & TypeScript. Explore live products including Solwyz HRMS, Solwyz Technologies, and Hazeena Chemicals.",
    url: SITE_URL,
    siteName: "Nizamudeen N Portfolio",
    locale: "en_AE",
    type: "profile",
    firstName: "Nizamudeen",
    lastName: "N",
    username: "Nizamudeen07",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nizamudeen N | Full Stack Developer",
    description:
      "Full Stack Developer in Dubai, UAE — React.js, Next.js, Node.js & TypeScript.",
  },
  icons: {
    icon: "/favicon.png",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/manifest.webmanifest",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Nizamudeen N — Full Stack Developer Portfolio",
      description: metadata.description,
      inLanguage: "en",
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profilepage`,
      url: SITE_URL,
      name: "Nizamudeen N | Full Stack Developer",
      mainEntity: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: PROFILE.name,
      jobTitle: PROFILE.role,
      description: metadata.description,
      url: SITE_URL,
      image: `${SITE_URL}/images/profile.jpg`,
      email: `mailto:${PROFILE.email}`,
      telephone: PROFILE.phone,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Dubai",
        addressCountry: "AE",
      },
      sameAs: [PROFILE.linkedin, PROFILE.github],
      alumniOf: [
        { "@type": "EducationalOrganization", name: "Luminar Technolab" },
        { "@type": "CollegeOrUniversity", name: "Catholicate College, Pathanamthitta" },
      ],
      knowsAbout: [
        "React.js",
        "Next.js",
        "TypeScript",
        "JavaScript",
        "Node.js",
        "Express.js",
        "MongoDB",
        "PostgreSQL",
        "REST APIs",
        "Tailwind CSS",
        "Technical SEO",
        "Core Web Vitals",
      ],
    },
    {
      "@type": "ItemList",
      "@id": `${SITE_URL}/#projects`,
      name: "Selected Projects by Nizamudeen N",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          item: {
            "@type": "SoftwareApplication",
            name: FEATURED_PROJECT.title,
            url: FEATURED_PROJECT.url,
            applicationCategory: "BusinessApplication",
            operatingSystem: "Web",
            description: FEATURED_PROJECT.description,
            creator: { "@id": `${SITE_URL}/#person` },
          },
        },
        ...PROJECTS.filter((p) => p.url).map((p, idx) => ({
          "@type": "ListItem",
          position: idx + 2,
          item: {
            "@type": "WebSite",
            name: p.title,
            url: p.url,
            description: p.description,
            creator: { "@id": `${SITE_URL}/#person` },
          },
        })),
      ],
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-bg text-fg font-sans antialiased selection:bg-accent selection:text-[#111]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
