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
  title: "Rahul Sahu — Data Engineer & Analyst",
  description:
    "Data Engineer & Analyst building enterprise-grade pipelines, AI agents, and BI products. Microsoft-certified. Author of WorkFast & AI Support Agent at MAQ Software.",
  keywords: [
    "Rahul Sahu",
    "Data Engineer",
    "Data Analyst",
    "Azure",
    "Microsoft Fabric",
    "Power BI",
    "Python",
    "SQL",
    "AI Agents",
    "MAQ Software",
  ],
  authors: [{ name: "Rahul Sahu" }],
  openGraph: {
    title: "Rahul Sahu — Data Engineer & Analyst",
    description:
      "Building enterprise-grade data pipelines, AI agents, and BI products.",
    type: "website",
    images: [
      {
        url: "/Rahul_Sahu_Profile_Image.jpg",
        alt: "Rahul Sahu",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rahul Sahu — Data Engineer & Analyst",
    description:
      "Building enterprise-grade data pipelines, AI agents, and BI products.",
    images: ["/Rahul_Sahu_Profile_Image.jpg"],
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-slate-950 text-slate-200">
        {children}
      </body>
    </html>
  );
}
