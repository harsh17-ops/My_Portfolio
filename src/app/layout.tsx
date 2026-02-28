import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTopButton from "@/../utils/ScrollToTopButton";
const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "Harshavardhan G | AI & Full Stack Engineer",
  description:
    "Portfolio of Harshavardhan G – AI & ML Engineer building intelligent applications, scalable web systems, and impactful tech communities.",
  keywords: [
    "Harshavardhan G",
    "AI Engineer",
    "Machine Learning",
    "Full Stack Engineer",
    "Software Engineer",
    "React Developer",
    "Next.js Portfolio"
  ],
  authors: [{ name: "Harshavardhan G" }],
  openGraph: {
    title: "Harshavardhan G | AI & Full Stack Engineer",
    description:
      "Portfolio of Harshavardhan G – AI & ML Engineer building intelligent applications, scalable web systems, and impactful tech communities.",
    url: "https://github.com/harsh17-ops",
    siteName: "Harshavardhan G Portfolio",
    images: [
      {
        url: "/Website-overview.png",
        width: 1200,
        height: 630,
        alt: "Harshavardhan G Portfolio Overview",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Harshavardhan G | AI & Full Stack Engineer",
    description: "Portfolio of Harshavardhan G – AI & ML Engineer building intelligent applications, scalable web systems, and impactful tech communities.",
    images: ["/Website-overview.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Navbar />
        <main className="text-white">
          <div className="container">{children}</div>
        </main>
        <ScrollToTopButton />
        <Footer />
      </body>
    </html>
  );
}
