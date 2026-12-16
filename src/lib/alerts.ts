"use client";

import type { SweetAlertOptions } from "sweetalert2";

const BASE_THEME: Pick<
  SweetAlertOptions,
  "background" | "color" | "confirmButtonColor" | "cancelButtonColor" | "customClass"
> = {
  background: "#10162B",
  color: "#F4F6FF",
  confirmButtonColor: "#477BFF",
  cancelButtonColor: "#1E293B",
  customClass: {
    popup: "border border-[#477BFF]/35 rounded-2xl shadow-2xl font-sans",
    title: "font-display text-lg font-bold text-[#F4F6FF]",
    htmlContainer: "text-sm text-[#9299AE]",
    confirmButton: "rounded-lg px-5 py-2.5 text-sm font-semibold",
    cancelButton: "rounded-lg px-5 py-2.5 text-sm font-semibold",
  },
};

export async function showSuccessToast(title: string, text?: string): Promise<void> {
  const { default: Swal } = await import("sweetalert2");
  await Swal.fire({
    ...BASE_THEME,
    toast: true,
    position: "bottom-end",
    icon: "success",
    iconColor: "#477BFF",
    title,
    text,
    showConfirmButton: false,
    timer: 2600,
    timerProgressBar: true,
  });
}

export async function showContactSuccessModal(params: {
  title: string;
  text: string;
  confirmText: string;
}): Promise<void> {
  const { default: Swal } = await import("sweetalert2");
  await Swal.fire({
    ...BASE_THEME,
    icon: "success",
    iconColor: "#477BFF",
    title: params.title,
    text: params.text,
    confirmButtonText: params.confirmText,
  });
}

export async function showMailtoFallbackModal(params: {
  title: string;
  text: string;
  mailtoUrl: string;
  openLabel: string;
  cancelLabel: string;
}): Promise<void> {
  const { default: Swal } = await import("sweetalert2");
  const result = await Swal.fire({
    ...BASE_THEME,
    icon: "info",
    iconColor: "#9875FF",
    title: params.title,
    text: params.text,
    showCancelButton: true,
    confirmButtonText: params.openLabel,
    cancelButtonText: params.cancelLabel,
  });

  if (result.isConfirmed) {
    window.location.href = params.mailtoUrl;
  }
}

export async function showErrorModal(params: {
  title: string;
  text: string;
  confirmText: string;
}): Promise<void> {
  const { default: Swal } = await import("sweetalert2");
  await Swal.fire({
    ...BASE_THEME,
    icon: "warning",
    iconColor: "#9875FF",
    title: params.title,
    text: params.text,
    confirmButtonText: params.confirmText,
  });
}
