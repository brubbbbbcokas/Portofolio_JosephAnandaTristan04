export type Locale = "en" | "id";

export interface LocalizedText {
  en: string;
  id: string;
}

export interface LocalizedList {
  en: string[];
  id: string[];
}

export interface NavItem {
  id: string;
  href: string;
  label: LocalizedText;
}

export interface AvailabilityStatus {
  isAvailable: boolean;
  label: LocalizedText;
}

export interface EducationEntry {
  institution: string;
  degree: LocalizedText;
  specialization: LocalizedText;
  /**
   * Editable period.
   * Note: Newer CV lists "Aug 2025 - Aug 2027 (Perkiraan)", whereas older CV lists "Aug 2023 - Aug 2027 (Expected)" (Angkatan 2023).
   * Using 2023 - 2027 to stay consistent with 2024 organizational & Feb 2025 lab assistant roles; edit here if needed.
   */
  period: LocalizedText;
  location: string;
  relevantAreas: LocalizedList;
  optionalGpaNote?: string;
}

export interface JourneyStep {
  year: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
}

export interface ProfileData {
  name: string;
  shortName: string;
  positioning: LocalizedText;
  headlineLines: string[];
  heroSubheadline: LocalizedText;
  summary: LocalizedText;
  philosophyTitle: LocalizedText;
  philosophyBody: LocalizedText;
  avatarPath: string;
  location: string;
  availability: AvailabilityStatus;
  education: EducationEntry;
  journey: JourneyStep[];
  contact: {
    email: string;
    whatsappNumber: string;
    whatsappDisplay: string;
    whatsappUrl: string;
    linkedinUrl: string;
    existingPortfolioUrl: string;
  };
  cv: {
    filePath: string;
    downloadFilename: string;
    lastUpdatedLabel: LocalizedText;
  };
}

export type ExperienceKind = "work" | "organization";

export interface ExperienceItem {
  id: string;
  kind: ExperienceKind;
  organization: string;
  role: LocalizedText;
  period: LocalizedText;
  location: string;
  context: LocalizedText;
  description: LocalizedText;
  responsibilities: LocalizedList;
  skills: string[];
  highlight?: boolean;
  sourceNote?: string;
}

export interface SkillCategory {
  id: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  accent: "blue" | "violet";
  skills: {
    name: string;
    context: LocalizedText;
  }[];
}

export type ProjectCategory =
  | "Data Science"
  | "Data Analytics"
  | "UI/UX"
  | "Web Development"
  | "IoT";

export interface ProjectItem {
  id: string;
  slug: string;
  title: LocalizedText;
  category: ProjectCategory;
  year: string;
  shortDescription: LocalizedText;
  problemStatement: LocalizedText;
  objectives: LocalizedList;
  methodology: LocalizedList;
  tools: string[];
  outcomes: LocalizedList;
  disclaimer?: LocalizedText;
  repoUrl?: string;
  demoUrl?: string;
  screenshotPath?: string;
  visualVariant: "iot" | "ml" | "tableau" | "uiux" | "ecommerce";
  featuredTag: LocalizedText;
}

export interface ContactSubmissionResult {
  ok: boolean;
  mode: "resend" | "mailto-fallback";
  message: string;
  mailtoUrl?: string;
  fieldErrors?: Partial<Record<"name" | "email" | "subject" | "message", string>>;
}
