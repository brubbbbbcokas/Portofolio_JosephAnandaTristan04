# Content & CV Maintenance Guide

All personal branding, experience, skills, and project content are centralized under `src/data/` so updates require zero UI refactoring.

## 1. Updating Profile, Availability & Contact Info
Edit `src/data/profile.ts`:
- **Availability Banner**: Toggle `PROFILE_DATA.availability.isAvailable` (`true` / `false`) or edit `label.en` / `label.id`.
- **Summary & Philosophy**: Update `summary` and `philosophyTitle` / `philosophyBody`.
- **Contact Links**: Update `contact.email`, `contact.whatsappUrl`, `contact.linkedinUrl`, or `contact.existingPortfolioUrl`.

## 2. Updating Work & Organizational Experience
Edit `src/data/experience.ts`:
- Add or update entries in `EXPERIENCE_DATA`.
- Set `kind: "work"` for internships/jobs or `kind: "organization"` for campus/community leadership.
- Set `highlight: true` on key milestones (currently Telkomsigma QA Intern).

## 3. Updating Skills
Edit `src/data/skills.ts`:
- Each category has an `accent` (`"blue"` or `"violet"`) and a list of `{ name, context }`.
- Keep descriptions grounded in verifiable coursework, lab mentoring, or internship work (avoid invented proficiency percentages).

## 4. Updating Projects & Adding Screenshots / Repos
Edit `src/data/projects.ts`:
- Add a screenshot under `public/assets/projects/<slug>.png` and set `screenshotPath: "/assets/projects/<slug>.png"`.
- Add `repoUrl` or `demoUrl` once a public repository or live demo is ready. Only `http://` and `https://` URLs are rendered.
- To add a new project, append a `ProjectItem` object to `PROJECTS_DATA` with a unique `id`, `slug`, `visualVariant`, and localized fields.

## 5. Replacing the Downloadable CV PDF
1. Replace `public/assets/Joseph_Ananda_Tristan_CV.pdf` with the updated PDF file (keep the exact filename `Joseph_Ananda_Tristan_CV.pdf`, or update `SITE_CONFIG.cvPath` / `cvFilename` in `src/config/site.ts` and `PROFILE_DATA.cv` in `src/data/profile.ts`).
2. Run `pnpm test` to verify `tests/data-integrity.test.ts` confirms the PDF exists and is non-empty.

## 6. Documented CV Discrepancies (Source Audit Notes)
During Phase 1 inspection of both uploaded CVs (`CV JOSEPH ANANDA TRISTAN .pdf` as primary and `Curicullum Vitae JOSEPH ANANDA TRISTAN.pdf` as secondary), two date discrepancies were identified and left cleanly editable:
1. **Education Start Date**:
   - Newer CV (`CV JOSEPH ANANDA TRISTAN .pdf`) states `Aug 2025 - Aug 2027 (Perkiraan)`.
   - Older CV states `Aug 2023 - Aug 2027 (Expected)` and notes `Angkatan 2023`, which aligns chronologically with XAIS Seminar (`Jan 2024 – May 2024`) and Database Lab Assistant (`Feb 2025 – May 2025`).
   - Currently set to `Aug 2023 – Aug 2027 (Expected)` in `src/data/profile.ts` (`education.period`). Edit there if needed.
2. **ISFEST Year**:
   - Newer CV states `ISFEST 2025` (`Apr 2025 – Oct 2025`).
   - Older CV states `ISFEST 2024` (`Feb 2025 – Oct 2025`).
   - Prioritized newer CV (`ISFEST 2025`, `Apr 2025 – Oct 2025`) in `src/data/experience.ts`.
3. **GPA**:
   - Older CV includes `3.70/4.00`; newer CV omits GPA. Omitted from prominent UI display to avoid presenting an unconfirmed/older metric; `optionalGpaNote` exists on `EducationEntry` in `src/types/portfolio.ts` if Joseph wishes to display it.