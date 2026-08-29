import type { Metadata, Viewport } from "next";
import { Inter, Fira_Code } from "next/font/google";
import "./globals.css";
import { SoundProvider } from "@/components/SoundContext";
import { CustomCursor } from "@/components/CustomCursor";
import { ParticleBackground } from "@/components/ParticleBackground";
import { Analytics } from "@vercel/analytics/next";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const firaCode = Fira_Code({
  subsets: ["latin"],
  variable: "--font-fira-code",
});

export const metadata: Metadata = {
  title: "Zohaib Shahid | Software Engineer & Data Analytics Portfolio",
  description: "Ultra-modern Anti-Gravity portfolio website of Zohaib Shahid. Founder @ Laizo Sync, former Deloitte Data Analyst Intern, and Computer Science student at Lahore Garrison University.",
  keywords: [
    "Zohaib Shahid",
    "Data Analyst",
    "Deloitte Australia",
    "Laizo Sync",
    "Software Engineer",
    "Python Developer",
    "Power BI",
    "Tableau",
    "SQL",
    "Botpress",
    "Lahore Garrison University",
  ],
  authors: [{ name: "M Zohaib Shahid" }],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${firaCode.variable} dark scroll-smooth`}>
      <body className="bg-[#030509] text-gray-100 antialiased selection:bg-cyber-cyan selection:text-black min-h-screen relative overflow-x-hidden">
        <SoundProvider>
          <ParticleBackground />
          <CustomCursor />
          {children}
        </SoundProvider>
        <Analytics />
      </body>
    </html>
  );
}
