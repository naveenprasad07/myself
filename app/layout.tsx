import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Naveen Prasad K — Full-Stack Developer & AI/ML Engineer",
  description:
    "Full-Stack Developer with expertise in React, Next.js, Node.js, and AI/ML. Building scalable web applications and intelligent systems.",
  keywords: [
    "Naveen Prasad",
    "Full Stack Developer",
    "AI ML Engineer",
    "React",
    "Next.js",
    "LangChain",
    "DevOps",
  ],
  authors: [{ name: "Naveen Prasad K" }],
  openGraph: {
    title: "Naveen Prasad K — Full-Stack Developer & AI/ML Engineer",
    description:
      "Full-Stack Developer with expertise in React, Next.js, Node.js, and AI/ML.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body>{children}</body>
    </html>
  );
}
