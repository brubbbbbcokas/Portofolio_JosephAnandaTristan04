export type Locale = "en" | "id";

export type SectionId =
  | "home"
  | "about"
  | "experience"
  | "skills"
  | "projects"
  | "resume"
  | "contact";

export interface LocalizedText {
  readonly en: string;
  readonly id: string;
}

export interface LocalizedList {
  readonly en: readonly string[];
  readonly id: readonly string[];
}

export interface NavItem {
  readonly id: SectionId;
  readonly href: `#${SectionId}`;
  readonly label: LocalizedText;
}

export interface AvailabilityStatus {
  readonly isAvailable: boolean;
  readonly label: LocalizedText;
}

export interface EducationEntry {
  readonly institution: string;
  readonly degree: LocalizedText;
  readonly specialization: LocalizedText;
  /**
   * Editable period.
   * Note: Newer CV lists "Aug 2025 - Aug 2027 (Perkiraan)", whereas older CV lists "Aug 2023 - Aug 2027 (Expected)" (Angkatan 2023).
   * Using 2023 - 2027 to stay consistent with 2024 organizational & Feb 2025 lab assistant roles; edit here if needed.
   */
  readonly period: LocalizedText;
  readonly location: string;
  readonly relevantAreas: LocalizedList;
  readonly optionalGpaNote?: string;
}

export interface JourneyStep {
  readonly year: string;
  readonly title: LocalizedText;
  readonly subtitle: LocalizedText;
  readonly description: LocalizedText;
}

export interface ProfileData {
  readonly name: string;
  readonly shortName: string;
  readonly positioning: LocalizedText;
  readonly headlineLines: readonly [string, string, string];
  readonly heroSubheadline: LocalizedText;
  readonly summary: LocalizedText;
  readonly philosophyTitle: LocalizedText;
  readonly philosophyBody: LocalizedText;
  readonly avatarPath: string;
  readonly location: string;
  readonly availability: AvailabilityStatus;
  readonly education: EducationEntry;
  readonly journey: readonly JourneyStep[];
  readonly contact: {
    readonly email: string;
    readonly whatsappNumber: string;
    readonly whatsappDisplay: string;
    readonly whatsappUrl: string;
    readonly linkedinUrl: string;
    readonly existingPortfolioUrl: string;
  };
  readonly cv: {
    readonly filePath: string;
    readonly downloadFilename: string;
    readonly lastUpdatedLabel: LocalizedText;
  };
}

export type ExperienceKind = "work" | "organization";

export interface ExperienceItem {
  readonly id: string;
  readonly kind: ExperienceKind;
  readonly organization: string;
  readonly role: LocalizedText;
  readonly period: LocalizedText;
  readonly location: string;
  readonly context: LocalizedText;
  readonly description: LocalizedText;
  readonly responsibilities: LocalizedList;
  readonly skills: readonly string[];
  readonly highlight?: boolean;
  readonly sourceNote?: string;
}

export type SkillCategoryId =
  | "quality-assurance"
  | "data-analytics"
  | "data-science"
  | "database-development"
  | "professional-skills";

export interface SkillItem {
  readonly name: string;
  readonly badge: string;
  readonly context: LocalizedText;
}

export interface SkillCategory {
  readonly id: SkillCategoryId;
  readonly title: LocalizedText;
  readonly subtitle: LocalizedText;
  readonly accent: "blue" | "violet";
  readonly skills: readonly SkillItem[];
}

export type ProjectCategory =
  | "Data Science"
  | "Data Analytics"
  | "UI/UX"
  | "Web Development"
  | "IoT";

export type ProjectVisualVariant = "iot" | "ml" | "tableau" | "uiux" | "ecommerce";

export interface ProjectItem {
  readonly id: string;
  readonly slug: string;
  readonly title: LocalizedText;
  readonly category: ProjectCategory;
  readonly year: string;
  readonly shortDescription: LocalizedText;
  readonly problemStatement: LocalizedText;
  readonly objectives: LocalizedList;
  readonly methodology: LocalizedList;
  readonly tools: readonly string[];
  readonly outcomes: LocalizedList;
  readonly disclaimer?: LocalizedText;
  readonly repoUrl?: string;
  readonly demoUrl?: string;
  readonly screenshotPath?: string;
  readonly visualVariant: ProjectVisualVariant;
  readonly featuredTag: LocalizedText;
}

export type ContactField = "name" | "email" | "subject" | "message";

export type ContactErrorCode =
  | "VALIDATION_ERROR"
  | "RATE_LIMITED"
  | "PAYLOAD_TOO_LARGE"
  | "BAD_REQUEST"
  | "FORBIDDEN_ORIGIN";

export type ContactSubmissionResult =
  | {
      readonly ok: true;
      readonly mode: "resend";
      readonly message: string;
      readonly mailtoUrl?: undefined;
    }
  | {
      readonly ok: true;
      readonly mode: "mailto-fallback";
      readonly message: string;
      readonly mailtoUrl: string;
    }
  | {
      readonly ok: false;
      readonly code?: ContactErrorCode;
      readonly mode: "mailto-fallback";
      readonly message: string;
      readonly mailtoUrl?: undefined;
      readonly fieldErrors?: Partial<Record<ContactField, string>>;
    };

export function assertNever(value: never): never {
  throw new Error(`Unexpected value: ${String(value)}`);
}
