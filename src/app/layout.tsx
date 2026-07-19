import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Devananda R | Computer Science Engineer",
  description:
    "Personal portfolio of Devananda R — Final Year B.Tech CSE student passionate about software development, web technologies, Python, and data analytics.",
  keywords: [
    "Devananda R",
    "Portfolio",
    "Computer Science",
    "Python",
    "Web Development",
    "Data Analytics",
  ],
  authors: [{ name: "Devananda R" }],
  openGraph: {
    title: "Devananda R | Computer Science Engineer",
    description:
      "Final Year B.Tech CSE student — software development, web technologies, Python, data analytics.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`}>
      <body className="min-h-screen bg-white text-gray-900 antialiased">
        {children}
      </body>
    </html>
  );
}
