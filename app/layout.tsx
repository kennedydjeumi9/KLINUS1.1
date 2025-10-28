import type { Metadata } from "next";
import { Geist, Geist_Mono, Baloo_2, Shrikhand } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Rounded, thick display for the wordmark (KLINUS)
const logoFont = Baloo_2({
  variable: "--font-logo",
  subsets: ["latin"],
  weight: ["600", "700", "800"] as unknown as undefined,
});

// Bulbous serif-like for the standalone K mark
const kMarkFont = Shrikhand({
  variable: "--font-kmark",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "KLINUS – Law Firm IT & Cybersecurity",
  description:
    "Secure Tech, Confident Cases. Managed IT, cybersecurity, backups, and disaster recovery tailored for law firms.",
  applicationName: "KLINUS",
  keywords: [
    "law firm IT",
    "legal IT",
    "managed services",
    "MSP",
    "cybersecurity",
    "backups",
    "disaster recovery",
  ],
  icons: {
    icon: "/klinus-k.svg",
    shortcut: "/klinus-k.svg",
    apple: "/klinus-k.svg",
  },
  openGraph: {
    title: "KLINUS – Law Firm IT & Cybersecurity",
    description:
      "Enterprise-grade IT security and support for law firms. Proactive monitoring, airtight security, and rapid response.",
    url: "https://klinus.org",
    siteName: "KLINUS",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "KLINUS – Law Firm IT & Cybersecurity",
    description:
      "Managed IT and cybersecurity for law firms. Stop losing billable hours to tech problems.",
  },
  metadataBase: new URL("https://klinus.org"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${geistSans.variable} ${geistMono.variable} ${logoFont.variable} ${kMarkFont.variable} antialiased bg-white text-black selection:bg-black selection:text-white`}>
        {children}
      </body>
    </html>
  );
}
