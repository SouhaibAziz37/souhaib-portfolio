import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Souhaib Aziz | AI & Web Developer",
  description:
    "Portfolio of Souhaib Aziz, a BSCS (AI) student and AI & Web Developer building practical machine learning, computer vision, generative AI, and full-stack web applications with Python, Next.js, TypeScript, and FastAPI.",
  keywords: [
    "Souhaib Aziz",
    "AI & Web Developer",
    "Artificial Intelligence",
    "Machine Learning",
    "Computer Vision",
    "Generative AI",
    "Next.js",
    "TypeScript",
    "Python",
    "FastAPI",
    "Batting Craft",
  ],
  authors: [
    {
      name: "Souhaib Aziz",
      url: "https://github.com/SouhaibAziz37",
    },
  ],
  creator: "Souhaib Aziz",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Souhaib Aziz | AI & Web Developer",
    description:
      "AI & Web Developer specializing in artificial intelligence, computer vision, generative AI, and modern full-stack web applications.",
    siteName: "Souhaib Aziz Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Souhaib Aziz | AI & Web Developer",
    description:
      "AI & Web Developer building intelligent systems with Python, Machine Learning, Computer Vision, Next.js, TypeScript, and FastAPI.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[#05070c] text-slate-100 selection:bg-emerald-400/20 selection:text-emerald-200">
        {children}
      </body>
    </html>
  );
}
