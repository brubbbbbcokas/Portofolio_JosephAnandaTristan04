import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { EXPERIENCE_DATA } from "@/data/experience";
import { PROFILE_DATA } from "@/data/profile";
import { PROJECTS_DATA } from "@/data/projects";
import { SKILLS_DATA } from "@/data/skills";

describe("CV-grounded data integrity", () => {
  it("keeps the CV PDF file present and non-empty in public/assets", () => {
    const cvFullPath = path.join(
      process.cwd(),
      "public",
      "assets",
      PROFILE_DATA.cv.downloadFilename
    );
    expect(fs.existsSync(cvFullPath)).toBe(true);
    const stat = fs.statSync(cvFullPath);
    expect(stat.size).toBeGreaterThan(10_000);
  });

  it("keeps the profile portrait image present in public/assets/profile", () => {
    const imgFullPath = path.join(process.cwd(), "public", PROFILE_DATA.avatarPath.replace(/^\/+/, ""));
    expect(fs.existsSync(imgFullPath)).toBe(true);
    expect(fs.statSync(imgFullPath).size).toBeGreaterThan(10_000);
  });

  it("includes exact contact channels from CV", () => {
    expect(PROFILE_DATA.contact.email).toBe("josephtristan221@gmail.com");
    expect(PROFILE_DATA.contact.whatsappUrl).toBe("https://wa.me/6285173294727");
    expect(PROFILE_DATA.contact.linkedinUrl).toContain("linkedin.com/in/joseph-tristan-41020128a");
  });

  it("includes both work experiences and 4 organizational roles", () => {
    const work = EXPERIENCE_DATA.filter((e) => e.kind === "work");
    const org = EXPERIENCE_DATA.filter((e) => e.kind === "organization");
    expect(work.length).toBe(2);
    expect(org.length).toBe(4);
    expect(work.some((w) => w.organization.includes("Telkomsigma"))).toBe(true);
    expect(work.some((w) => w.organization.includes("Universitas Multimedia Nusantara"))).toBe(true);
  });

  it("includes all 5 expected projects without fake GitHub URLs", () => {
    expect(PROJECTS_DATA.length).toBe(5);
    for (const project of PROJECTS_DATA) {
      expect(project.repoUrl).toBeUndefined();
      expect(project.demoUrl).toBeUndefined();
    }
    const heart = PROJECTS_DATA.find((p) => p.id === "heart-disease-prediction");
    expect(heart?.disclaimer?.en.toLowerCase()).toContain("not a clinical diagnostic tool");
  });

  it("organizes skills into 5 domain categories", () => {
    expect(SKILLS_DATA.length).toBe(5);
  });
});