import type { Metadata, Viewport } from "next";
import { DM_Sans, Inter, Space_Grotesk } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import type { ReactNode } from "react";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/navigation/navbar";
import { AppProviders } from "@/components/providers/app-providers";
import { SITE_CONFIG } from "@/config/site";
import { PROFILE_DATA } from "@/data/profile";
import { PROJECTS_DATA } from "@/data/projects";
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
  applicationName: `${PROFILE_DATA.name} Portfolio`,
  title: {
    default: `${PROFILE_DATA.name} — Data Meets Quality | QA, Data Analytics & Information Systems`,
    template: `%s | ${PROFILE_DATA.name}`,
  },
  description:
    "Personal portfolio of Joseph Ananda Tristan — Information Systems student at Universitas Multimedia Nusantara specializing in Big Data Analytics, Quality Assurance Intern at PT Sigma Cipta Caraka (Telkomsigma), Database System Laboratory Assistant, Data Science, and Tableau Analytics.",
  keywords: [
    "Joseph Ananda Tristan",
    "Joseph Tristan Portfolio",
    "Quality Assurance Intern Indonesia",
    "Telkomsigma Quality Assurance",
    "Universitas Multimedia Nusantara",
    "Information Systems Big Data Analytics",
    "Database System Laboratory Assistant",
    "Data Analytics Tableau Power BI",
    "Machine Learning Classification Random Forest",
    "SQL MySQL PostgreSQL Portfolio",
    "Software Testing UAT Regression Functional Testing",
    "Tangerang Selatan Tech Talent",
  ],
  authors: [{ name: PROFILE_DATA.name, url: SITE_CONFIG.defaultUrl }],
  creator: PROFILE_DATA.name,
  publisher: PROFILE_DATA.name,
  category: "technology",
  classification: "Personal Technology & Engineering Portfolio",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: "/",
    languages: {
      "en-US": "/",
      "id-ID": "/",
    },
  },
  openGraph: {
    type: "profile",
    firstName: "Joseph",
    lastName: "Ananda Tristan",
    locale: "en_US",
    alternateLocale: ["id_ID"],
    url: SITE_CONFIG.defaultUrl,
    siteName: `${PROFILE_DATA.name} Portfolio`,
    title: `${PROFILE_DATA.name} — Data Meets Quality`,
    description:
      "Information Systems student specializing in Big Data Analytics, Quality Assurance (Telkomsigma Intern), Data Science, and SQL.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${PROFILE_DATA.name} — Data Meets Quality`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE_DATA.name} — Data Meets Quality`,
    description:
      "Information Systems Student | Quality Assurance | Data Analytics | Data Science",
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
};

function getPortfolioStructuredData() {
  const personId = `${SITE_CONFIG.defaultUrl}/#person`;
  const websiteId = `${SITE_CONFIG.defaultUrl}/#website`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: PROFILE_DATA.name,
        alternateName: PROFILE_DATA.shortName,
        url: SITE_CONFIG.defaultUrl,
        image: `${SITE_CONFIG.defaultUrl}${PROFILE_DATA.avatarPath}`,
        email: `mailto:${PROFILE_DATA.contact.email}`,
        jobTitle: "Information Systems Student & Quality Assurance Intern",
        description: PROFILE_DATA.summary.en,
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: PROFILE_DATA.education.institution,
        },
        hasOccupation: [
          {
            "@type": "Occupation",
            name: "Quality Assurance Intern",
            occupationLocation: {
              "@type": "City",
              name: "Tangerang Selatan",
            },
          },
          {
            "@type": "Occupation",
            name: "Database System Laboratory Assistant",
          },
        ],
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
          "MySQL",
          "PostgreSQL",
          "Tableau",
          "Power BI",
          "Python",
        ],
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: SITE_CONFIG.defaultUrl,
        name: `${PROFILE_DATA.name} — Data Meets Quality`,
        inLanguage: ["en", "id"],
        publisher: { "@id": personId },
      },
      {
        "@type": "ProfilePage",
        url: SITE_CONFIG.defaultUrl,
        name: `${PROFILE_DATA.name} Portfolio`,
        mainEntity: { "@id": personId },
        isPartOf: { "@id": websiteId },
      },
      {
        "@type": "ItemList",
        name: "Featured Projects by Joseph Ananda Tristan",
        itemListElement: PROJECTS_DATA.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "CreativeWork",
            name: project.title.en,
            description: project.shortDescription.en,
            dateCreated: project.year,
            author: { "@id": personId },
            keywords: project.tools.join(", "),
          },
        })),
      },
    ],
  };
}

export default function RootLayout({ children }: { children: ReactNode }) {
  const jsonLd = JSON.stringify(getPortfolioStructuredData());

  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${dmSans.variable}`}
    >
      <body className="min-h-dvh bg-midnight text-soft-white antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd }}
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
