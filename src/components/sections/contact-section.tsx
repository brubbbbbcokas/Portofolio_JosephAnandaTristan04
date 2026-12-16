"use client";

import { useState } from "react";
import { Check, Copy, ExternalLink, Mail, MessageCircle } from "lucide-react";
import { LinkedInIcon } from "@/components/ui/brand-icons";
import { Reveal } from "@/components/animations/reveal";
import { ContactForm } from "@/components/contact/contact-form";
import { useLocale } from "@/components/providers/app-providers";
import { SectionHeader } from "@/components/ui/section-header";
import { PROFILE_DATA } from "@/data/profile";
import { showSuccessToast } from "@/lib/alerts";
import { UI_COPY } from "@/lib/i18n";

export function ContactSection() {
  const { locale } = useLocale();
  const copy = UI_COPY[locale];
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_DATA.contact.email);
      setCopied(true);
      void showSuccessToast(copy.copiedEmail, PROFILE_DATA.contact.email);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl space-y-12 px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow={copy.contactEyebrow}
            title={copy.contactHeading}
            subtitle={copy.contactSub}
          />
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-12">
          <Reveal className="space-y-4 lg:col-span-5" delay={0.05}>
            <div className="card-interactive rounded-2xl border border-soft-white/12 bg-deep-navy p-6 sm:p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-electric">
                {locale === "en" ? "Direct Channels" : "Saluran Langsung"}
              </p>

              <div className="mt-5 space-y-3">
                <a
                  href={PROFILE_DATA.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-alive group flex min-h-12 items-center justify-between rounded-xl border border-soft-white/10 bg-midnight px-4 py-3 text-sm font-semibold text-soft-white hover:border-electric/55"
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <MessageCircle
                      className="h-4 w-4 text-electric"
                      aria-hidden="true"
                    />
                    <span>
                      {copy.whatsappBtn} ({PROFILE_DATA.contact.whatsappDisplay})
                    </span>
                  </span>
                  <ExternalLink
                    className="h-4 w-4 text-muted-gray"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={`mailto:${PROFILE_DATA.contact.email}`}
                  className="btn-alive group flex min-h-12 items-center justify-between rounded-xl border border-soft-white/10 bg-midnight px-4 py-3 text-sm font-semibold text-soft-white hover:border-electric/55"
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <Mail className="h-4 w-4 text-violet" aria-hidden="true" />
                    <span className="truncate">{PROFILE_DATA.contact.email}</span>
                  </span>
                  <span className="text-xs font-medium text-muted-gray">
                    {copy.emailBtn}
                  </span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="btn-alive group flex min-h-12 w-full items-center justify-between rounded-xl border border-soft-white/10 bg-midnight px-4 py-3 text-sm font-semibold text-soft-white hover:border-violet/55"
                >
                  <span className="flex min-w-0 items-center gap-3">
                    {copied ? (
                      <Check
                        className="h-4 w-4 text-electric"
                        aria-hidden="true"
                      />
                    ) : (
                      <Copy
                        className="h-4 w-4 text-muted-gray"
                        aria-hidden="true"
                      />
                    )}
                    <span>{copied ? copy.copiedEmail : copy.copyEmail}</span>
                  </span>
                  <span className="hidden text-xs text-muted-gray sm:inline">
                    {PROFILE_DATA.contact.email}
                  </span>
                </button>

                <a
                  href={PROFILE_DATA.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-alive group flex min-h-12 items-center justify-between rounded-xl border border-soft-white/10 bg-midnight px-4 py-3 text-sm font-semibold text-soft-white hover:border-electric/55"
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <LinkedInIcon
                      className="h-4 w-4 text-electric"
                      aria-hidden="true"
                    />
                    <span>{copy.linkedinBtn}</span>
                  </span>
                  <ExternalLink
                    className="h-4 w-4 text-muted-gray"
                    aria-hidden="true"
                  />
                </a>
              </div>

              <div className="mt-6 border-t border-soft-white/10 pt-5 text-xs text-muted-gray">
                <p className="font-medium text-soft-white">
                  {PROFILE_DATA.location}
                </p>
                <p className="mt-1">
                  {locale === "en"
                    ? "Open to QA Internships, Junior QA, Data Analytics, and Information Systems roles."
                    : "Terbuka untuk posisi Magang/Junior QA, Data Analytics, dan Sistem Informasi."}
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}