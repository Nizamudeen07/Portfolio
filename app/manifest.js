export default function manifest() {
  return {
    name: "Nizamudeen N — Full Stack Developer",
    short_name: "Nizamudeen N",
    description:
      "Portfolio of Nizamudeen N, Full Stack Developer in Dubai, UAE specializing in React.js, Next.js, Node.js, and TypeScript.",
    start_url: "/",
    display: "standalone",
    background_color: "#08090b",
    theme_color: "#08090b",
    icons: [
      {
        src: "/favicon.png",
        sizes: "64x64",
        type: "image/png",
      },
      {
        src: "/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
