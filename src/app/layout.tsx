import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  interactiveWidget: "resizes-content",
  themeColor: "#1A0810",
};

export const metadata: Metadata = {
  title: "Apna College — Competitive Exam Coaching in Panaji & Porvorim, Goa",
  description:
    "Focused in-person coaching in Panaji and Porvorim, Goa for IPMAT, CAT, IIM Bangalore UG, banking exams (IBPS), Goa government jobs (GSSC), and Class 7–12.",
  icons: {
    icon: "/images/apna-college-emblem.png",
  },
  openGraph: {
    title: "Apna College — Competitive Exam Coaching in Goa",
    description:
      "Concept-first teaching and small focused batches at our Patto, Panaji and Porvorim centers.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} antialiased`}
    >
      <body className="min-h-dvh flex flex-col bg-warm-cream text-on-warm-cream font-body">
        {children}
      </body>
    </html>
  );
}
