"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2, Mail, Send } from "lucide-react";
import { useForm } from "react-hook-form";
import { useLocale } from "@/components/providers/app-providers";
import {
  showContactSuccessModal,
  showErrorModal,
  showMailtoFallbackModal,
} from "@/lib/alerts";
import { UI_COPY } from "@/lib/i18n";
import { contactSchema, type ContactInput } from "@/lib/validation";
import type { ContactSubmissionResult } from "@/types/portfolio";

export function ContactForm() {
  const { locale } = useLocale();
  const copy = UI_COPY[locale];
  const [serverResult, setServerResult] =
    useState<ContactSubmissionResult | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    mode: "onBlur",
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
      website: "",
    },
  });

  const onSubmit = async (values: ContactInput) => {
    setServerResult(null);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const payload = (await response.json()) as ContactSubmissionResult;
      setServerResult(payload);

      if (payload.ok) {
        if (payload.mode === "resend") {
          reset();
          await showContactSuccessModal({
            title: locale === "en" ? "Message Sent!" : "Pesan Terkirim!",
            text: payload.message,
            confirmText: "OK",
          });
        } else {
          await showMailtoFallbackModal({
            title:
              locale === "en"
                ? "Ready to Open Email Client"
                : "Siap Membuka Aplikasi Email",
            text: payload.message,
            mailtoUrl: payload.mailtoUrl,
            openLabel:
              locale === "en" ? "Open Email Client" : "Buka Aplikasi Email",
            cancelLabel: locale === "en" ? "Close" : "Tutup",
          });
        }
      } else {
        await showErrorModal({
          title:
            locale === "en" ? "Unable to Send Message" : "Pesan Tidak Terkirim",
          text: payload.message,
          confirmText: "OK",
        });
      }
    } catch {
      const fallbackMessage =
        locale === "en"
          ? "Network error while submitting. Please use the email or WhatsApp buttons beside this form."
          : "Terjadi gangguan jaringan saat mengirim. Silakan gunakan tombol Email atau WhatsApp di samping.";
      setServerResult({
        ok: false,
        mode: "mailto-fallback",
        message: fallbackMessage,
      });
      await showErrorModal({
        title: locale === "en" ? "Network Issue" : "Gangguan Jaringan",
        text: fallbackMessage,
        confirmText: "OK",
      });
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      aria-labelledby="contact-form-heading"
      className="card-interactive space-y-5 rounded-2xl border border-soft-white/12 bg-deep-navy p-6 sm:p-8"
    >
      <div>
        <h3
          id="contact-form-heading"
          className="font-display text-xl font-bold text-soft-white"
        >
          {locale === "en" ? "Send a Direct Inquiry" : "Kirim Pesan Langsung"}
        </h3>
        <p className="mt-1 text-xs text-muted-gray">{copy.formFallbackNote}</p>
      </div>

      {/* Honeypot anti-spam trap */}
      <div className="visually-hidden" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label
            htmlFor="contact-name"
            className="block text-sm font-medium text-soft-white"
          >
            {copy.formName} <span aria-hidden="true" className="text-electric">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            autoComplete="name"
            required
            aria-invalid={errors.name ? "true" : undefined}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            placeholder="e.g. Recruiter / Hiring Manager"
            className="min-h-12 w-full rounded-lg border border-soft-white/15 bg-midnight px-3.5 py-2.5 text-base text-soft-white transition-colors placeholder:text-muted-gray/55 focus:border-electric"
            {...register("name")}
          />
          {errors.name ? (
            <p
              id="contact-name-error"
              role="alert"
              className="text-xs text-rose-400"
            >
              {errors.name.message}
            </p>
          ) : null}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="contact-email"
            className="block text-sm font-medium text-soft-white"
          >
            {copy.formEmail} <span aria-hidden="true" className="text-electric">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            autoComplete="email"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            required
            aria-invalid={errors.email ? "true" : undefined}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            placeholder="name@company.com"
            className="min-h-12 w-full rounded-lg border border-soft-white/15 bg-midnight px-3.5 py-2.5 text-base text-soft-white transition-colors placeholder:text-muted-gray/55 focus:border-electric"
            {...register("email")}
          />
          {errors.email ? (
            <p
              id="contact-email-error"
              role="alert"
              className="text-xs text-rose-400"
            >
              {errors.email.message}
            </p>
          ) : null}
        </div>
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="contact-subject"
          className="block text-sm font-medium text-soft-white"
        >
          {copy.formSubject} <span aria-hidden="true" className="text-electric">*</span>
        </label>
        <input
          id="contact-subject"
          type="text"
          required
          aria-invalid={errors.subject ? "true" : undefined}
          aria-describedby={errors.subject ? "contact-subject-error" : undefined}
          placeholder={
            locale === "en"
              ? "QA / Data Analytics opportunity or collaboration"
              : "Peluang QA / Data Analytics atau kolaborasi"
          }
          className="min-h-12 w-full rounded-lg border border-soft-white/15 bg-midnight px-3.5 py-2.5 text-base text-soft-white transition-colors placeholder:text-muted-gray/55 focus:border-electric"
          {...register("subject")}
        />
        {errors.subject ? (
          <p
            id="contact-subject-error"
            role="alert"
            className="text-xs text-rose-400"
          >
            {errors.subject.message}
          </p>
        ) : null}
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="contact-message"
          className="block text-sm font-medium text-soft-white"
        >
          {copy.formMessage} <span aria-hidden="true" className="text-electric">*</span>
        </label>
        <textarea
          id="contact-message"
          rows={5}
          required
          aria-invalid={errors.message ? "true" : undefined}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          placeholder={
            locale === "en"
              ? "Share role details, project scope, or interview timeline..."
              : "Ceritakan detail posisi, proyek, atau jadwal diskusi..."
          }
          className="min-h-32 w-full rounded-lg border border-soft-white/15 bg-midnight px-3.5 py-2.5 text-base text-soft-white transition-colors placeholder:text-muted-gray/55 focus:border-electric"
          {...register("message")}
        />
        {errors.message ? (
          <p
            id="contact-message-error"
            role="alert"
            className="text-xs text-rose-400"
          >
            {errors.message.message}
          </p>
        ) : null}
      </div>

      {serverResult ? (
        <div
          role={serverResult.ok ? "status" : "alert"}
          aria-live="polite"
          className={`space-y-3 rounded-xl border p-4 text-sm ${
            serverResult.ok
              ? "border-electric/40 bg-electric/10 text-soft-white"
              : "border-rose-400/40 bg-rose-500/10 text-rose-200"
          }`}
        >
          <div className="flex items-start gap-2.5">
            {serverResult.ok ? (
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-electric"
                aria-hidden="true"
              />
            ) : (
              <AlertCircle
                className="mt-0.5 h-4 w-4 shrink-0 text-rose-400"
                aria-hidden="true"
              />
            )}
            <p>{serverResult.message}</p>
          </div>

          {serverResult.ok && serverResult.mode === "mailto-fallback" ? (
            <a
              href={serverResult.mailtoUrl}
              className="btn-alive inline-flex min-h-10 items-center gap-2 rounded-lg bg-electric px-4 py-2 text-xs font-semibold text-soft-white hover:bg-electric/90"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {locale === "en"
                  ? "Open Pre-filled Email Client"
                  : "Buka Aplikasi Email (Terisi Otomatis)"}
              </span>
            </a>
          ) : null}
        </div>
      ) : null}

      <button
        type="submit"
        disabled={isSubmitting}
        className="btn-alive inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-electric px-5 py-3 text-sm font-semibold text-soft-white hover:bg-electric/90 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        <Send className="h-4 w-4" aria-hidden="true" />
        <span>{isSubmitting ? copy.formSending : copy.formSubmit}</span>
      </button>
    </form>
  );
}
