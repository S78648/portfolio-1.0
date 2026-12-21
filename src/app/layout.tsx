import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { PortfolioProvider } from "@/components/PortfolioContext";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sumit Sirohi | Backend Engineer (Java & Spring Boot)",
  description:
    "Java Backend Engineer with ~3 years of enterprise experience specializing in Spring Boot, REST APIs, SQL optimization, real-time communication, authentication, database design, and scalable backend architecture.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      className={`dark scroll-smooth ${inter.variable} ${jetbrainsMono.variable}`}
      lang="en"
    >
      <head>
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-background text-on-surface font-body-md antialiased selection:bg-primary selection:text-on-primary min-h-screen relative custom-grid-pattern">
        <PortfolioProvider>{children}</PortfolioProvider>
      </body>
    </html>
  );
}
