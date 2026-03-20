import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import ChatBot from "@/components/ChatBot";
import { resumeData } from "@/lib/resume-data";

const url = "https://manal-jaber.github.io/";

export const metadata: Metadata = {
  metadataBase: new URL(url),
  title: {
    default: "Manal Jaber-Shehayeb — Software Engineer",
    template: "%s | Manal Jaber-Shehayeb",
  },
  description: resumeData.summary,
  authors: [{ name: resumeData.name }],
  creator: resumeData.name,
  publisher: resumeData.name,
  keywords: [
    "Software Engineer",
    "Frontend Developer",
    "React",
    "Next.js",
    "TypeScript",
    "Portfolio",
    "Resume",
  ],
  openGraph: {
    title: "Manal Jaber-Shehayeb — Software Engineer",
    description: resumeData.summary,
    url,
    siteName: resumeData.name,
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Manal Jaber-Shehayeb — Software Engineer",
    description: resumeData.summary,
  },
  other: {
    "site-context": JSON.stringify({
      name: resumeData.name,
      title: resumeData.title,
      contact: resumeData.contact,
      pages: resumeData.navItems,
    }),
  },
};

const headerImage = {
  src: "/avatars/manal.webp",
  srcStatic: "/avatars/manal-static.webp",
  alt: "Manal",
  width: 60,
  height: 60,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <body className="min-h-full flex flex-col bg-background text-white font-preahvihear">
        <Header
          name={resumeData.name}
          image={headerImage}
          navItems={resumeData.navItems}
        />
        {children}
        <ChatBot />
      </body>
    </html>
  );
}
