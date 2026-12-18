import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://nizamudeen.dev"),
  title: "Nizamudeen N | Full Stack AI Developer — React.js, Next.js, Node.js",
  description:
    "Full Stack AI Developer based in Dubai, UAE, specializing in React.js, Next.js, Node.js, TypeScript, and AI-powered web applications — nearly 3 years building high-performance, production-ready products.",
  openGraph: {
    title: "Nizamudeen N | Full Stack AI Developer",
    description:
      "Full Stack AI Developer — React.js, Next.js, Node.js, TypeScript & AI-native workflows. Based in Dubai, UAE.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Nizamudeen N | Full Stack AI Developer",
  },
  icons: {
    icon: "/favicon.png",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${jetbrainsMono.variable}`}>
      <body className="bg-bg text-fg font-display antialiased">{children}</body>
    </html>
  );
}
