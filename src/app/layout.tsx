import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { PortfolioProvider } from "@/components/PortfolioContext";
import { SceneProvider } from "@/components/SceneContext";
import { PROFILE, SITE_URL } from "@/data/portfolio";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title:
    "Sumit Sirohi | Backend Engineer (Java & Spring Boot) · Full-Stack AI Engineer",
  description:
    "Portfolio of Sumit Sirohi — Backend Engineer specializing in Java, Spring Boot, REST APIs, PostgreSQL, Redis Pub/Sub, WebSocket, and Full-Stack AI engineering with Next.js & Prisma. GATE 2022 Qualified.",
  keywords: [
    "Sumit Sirohi",
    "Backend Engineer",
    "Java Developer",
    "Spring Boot",
    "Full-Stack AI Engineer",
    "Next.js",
    "Prisma",
    "PostgreSQL",
    "Redis",
    "WebSocket",
    "SQL Server",
    "REST API",
  ],
  authors: [{ name: "Sumit Sirohi" }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "Sumit Sirohi — Portfolio",
    title:
      "Sumit Sirohi | Backend Engineer (Java & Spring Boot) · Full-Stack AI",
    description:
      "~3 years of experience building scalable REST APIs, real-time messaging systems, SQL-backed enterprise modules, and AI-powered full-stack platforms.",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Sumit Sirohi | Backend Engineer (Java & Spring Boot) · Full-Stack AI",
    description:
      "Java, Spring Boot, PostgreSQL, Redis Pub/Sub, WebSocket, Next.js & Prisma. GATE 2022 Qualified.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PROFILE.name,
  jobTitle: "Backend Engineer & Technical Lead",
  url: SITE_URL,
  email: `mailto:${PROFILE.email}`,
  address: {
    "@type": "PostalAddress",
    addressCountry: "IN",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "S.C.R.I.E.T, CCS University",
  },
  sameAs: [PROFILE.github, PROFILE.linkedin, PROFILE.hackerrank],
  knowsAbout: [
    "Java",
    "Spring Boot",
    "Spring Security",
    "Spring Data JPA",
    "Hibernate",
    "PostgreSQL",
    "Microsoft SQL Server",
    "Redis Pub/Sub",
    "WebSocket",
    "Socket.IO",
    "Next.js",
    "Prisma ORM",
    "Docker",
    "AWS S3",
    "REST APIs",
    "VB.NET",
    "ASP.NET Web Forms",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      className={`dark ${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
      lang="en"
      suppressHydrationWarning
    >
      <head>
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body
        className="bg-black text-white font-body-md antialiased selection:bg-white selection:text-black min-h-screen relative"
        suppressHydrationWarning
      >
        <PortfolioProvider>
          <SceneProvider>{children}</SceneProvider>
        </PortfolioProvider>
      </body>
    </html>
  );
}
