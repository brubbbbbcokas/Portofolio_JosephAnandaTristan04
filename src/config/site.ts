import type { NavItem } from "@/types/portfolio";

export const SITE_CONFIG = {
  siteName: "Joseph Ananda Tristan",
  brandTagline: "DATA MEETS QUALITY.",
  defaultUrl:
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
    "https://joseph-tristan-portfolio.vercel.app",
  cvPath: "/assets/Joseph_Ananda_Tristan_CV.pdf",
  cvFilename: "Joseph_Ananda_Tristan_CV.pdf",
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: "home", href: "#home", label: { en: "Home", id: "Beranda" } },
  { id: "about", href: "#about", label: { en: "About", id: "Tentang" } },
  { id: "experience", href: "#experience", label: { en: "Experience", id: "Pengalaman" } },
  { id: "skills", href: "#skills", label: { en: "Skills", id: "Keahlian" } },
  { id: "projects", href: "#projects", label: { en: "Projects", id: "Proyek" } },
  { id: "resume", href: "#resume", label: { en: "CV", id: "CV" } },
  { id: "contact", href: "#contact", label: { en: "Contact", id: "Kontak" } },
];