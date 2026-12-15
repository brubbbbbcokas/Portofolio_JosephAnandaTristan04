import type { Metadata, Viewport } from "next";
import { DM_Sans, Inter, Space_Grotesk } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import type { ReactNode } from "react";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/navigation/navbar";
import { AppProviders } from "@/components/providers/app-providers";
import { SITE_CONFIG } from "@/config/site";
import { PROFILE_DATA } from "@/data/profile";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#080B18",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.defaultUrl),
  title: {
    default: `${PROFILE_DATA.name} — Data Meets Quality | QA, Data Analytics & Information Systems`,
    template: `%s | ${PROFILE_DATA.name}`,
  },
  description:
    "Personal portfolio of Joseph Ananda Tristan — Information Systems student at Universitas Multimedia Nusantara specializing in Big Data Analytics, Quality Assurance (Telkomsigma Intern), Data Science, and SQL.",
  keywords: [
    "Joseph Ananda Tristan",
    "Quality Assurance Intern",
    "Telkomsigma",
    "Universitas Multimedia Nusantara",
    "Big Data Analytics",
    "Data Science",
    "Data Analytics",
    "Tableau",
    "SQL",
    "Information Systems Portfolio",
  ],
  authors: [{ name: PROFILE_DATA.name }],
  creator: PROFILE_DATA.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["id_ID"],
    url: SITE_CONFIG.defaultUrl,
    siteName: `${PROFILE_DATA.name} Portfolio`,
    title: `${PROFILE_DATA.name} — Data Meets Quality`,
    description:
      "Information Systems student specializing in Big Data Analytics, Quality Assurance, and Data Science.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE_DATA.name} — Data Meets Quality`,
    description:
      "Information Systems Student | Quality Assurance | Data Analytics | Data Science",
  },
  robots: {
    index: true,
    follow: true,
  },
};

function getPersonStructuredData() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PROFILE_DATA.name,
    url: SITE_CONFIG.defaultUrl,
    email: `mailto:${PROFILE_DATA.contact.email}`,
    jobTitle: "Information Systems Student & Quality Assurance Intern",
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: PROFILE_DATA.education.institution,
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Tangerang Selatan",
      addressRegion: "Banten",
      addressCountry: "ID",
    },
    sameAs: [
      PROFILE_DATA.contact.linkedinUrl,
      PROFILE_DATA.contact.existingPortfolioUrl,
    ],
    knowsAbout: [
      "Quality Assurance",
      "Functional Testing",
      "Regression Testing",
      "User Acceptance Testing",
      "Big Data Analytics",
      "Data Science",
      "Machine Learning",
      "SQL",
      "Tableau",
      "Python",
    ],
  };
}

export default function RootLayout({ children }: { children: ReactNode }) {
  const personJsonLd = JSON.stringify(getPersonStructuredData());

  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${dmSans.variable}`}
    >
      <body className="min-h-dvh bg-midnight text-soft-white antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: personJsonLd }}
        />
        <AppProviders>
          <Navbar />
          {children}
          <Footer />
        </AppProviders>
        <Analytics />
      </body>
    </html>
  );
}