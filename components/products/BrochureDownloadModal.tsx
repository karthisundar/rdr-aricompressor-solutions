"use client";

import { useState, useEffect, useRef, type FormEvent } from "react";
import { createPortal } from "react-dom";
import { Download, X } from "lucide-react";
import { whatsappUrl } from "@/lib/whatsapp";

interface BrochureDownloadModalProps {
  brochureTitle: string;
  downloadUrl?: string;
  buttonLabel?: string;
  variant?: "orange" | "white";
}

type Fields = {
  name: string;
  countryCode: string;
  phone: string;
  pinCode: string;
  company: string;
  email: string;
};

type Errors = Partial<Record<keyof Fields, string>>;

const initialFields: Fields = {
  name: "",
  countryCode: "IN (+91)",
  phone: "",
  pinCode: "",
  company: "",
  email: "",
};

function validate(f: Fields): Errors {
  const errs: Errors = {};
  if (!f.name.trim()) errs.name = "Please enter your name.";
  const digits = f.phone.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 15) {
    errs.phone = "Enter a valid phone number.";
  }
  if (!/^[0-9]{4,10}$/.test(f.pinCode.trim())) {
    errs.pinCode = "Enter a valid pin code.";
  }
  if (!f.company.trim()) errs.company = "Please enter your company name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) {
    errs.email = "Enter a valid email address.";
  }
  return errs;
}

const inputCls =
  "w-full rounded-sm border border-zinc-600 bg-[#0E0E10] px-3 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#F28C28] focus:outline-none focus:ring-1 focus:ring-[#F28C28]";
const labelCls = "mb-1.5 block text-xs font-medium text-white";

export function BrochureDownloadModal({
  brochureTitle,
  downloadUrl,
  buttonLabel = "Download Brochure",
  variant = "orange",
}: BrochureDownloadModalProps) {
  const [open, setOpen] = useState(false);
  const [fields, setFields] = useState<Fields>(initialFields);
  const [errors, setErrors] = useState<Errors>({});
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const handleClose = () => {
    setOpen(false);
    triggerRef.current?.focus();
  };

  const update =
    (key: keyof Fields) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      setFields((prev) => ({ ...prev, [key]: e.target.value }));
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errs = validate(fields);
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      const firstKey = Object.keys(errs)[0];
      document.getElementById(`brochure-${firstKey}`)?.focus();
      return;
    }

    const message = [
      "Hello RDR Air Solutions,",
      "",
      `Brochure Request: ${brochureTitle}`,
      `Name: ${fields.name.trim()}`,
      `Phone: ${fields.countryCode} ${fields.phone.trim()}`,
      `Pin Code: ${fields.pinCode.trim()}`,
      `Company: ${fields.company.trim()}`,
      `Email: ${fields.email.trim()}`,
      "",
      "Please share the brochure and product details.",
      "Thank you.",
    ].join("\n");

    // 1. Open WhatsApp with the customer's details prefilled
    window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");

    // 2. If a real active Google Drive PDF URL is configured, allow direct download too
    if (downloadUrl && downloadUrl.trim()) {
      window.open(downloadUrl, "_blank", "noopener,noreferrer");
    }

    setOpen(false);
    setFields(initialFields);
    setErrors({});
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        className={
          variant === "white"
            ? "group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-none bg-white px-7 py-3.5 text-sm font-semibold text-black shadow-md transition-colors duration-500 ease-in-out hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F28C28]"
            : "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-sm bg-[#F28C28] px-6 py-2.5 text-xs font-bold text-white shadow-md transition-colors duration-500 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F28C28]"
        }
      >
        <span
          aria-hidden
          className={
            variant === "white"
              ? "absolute inset-0 origin-left scale-x-0 bg-[#F28C28] transition-transform duration-500 ease-in-out group-hover:scale-x-100"
              : "absolute inset-0 origin-left scale-x-0 bg-[#D97616] transition-transform duration-500 ease-in-out group-hover:scale-x-100"
          }
        />
        <Download className="relative z-10 h-4 w-4" aria-hidden />
        <span className="relative z-10">{buttonLabel}</span>
      </button>

      {open &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="fixed inset-0 z-[110] flex items-start justify-center overflow-y-auto p-4 sm:items-center"
            role="dialog"
            aria-modal="true"
            aria-labelledby="brochure-modal-title"
          >
            {/* Overlay */}
            <div
              className="fixed inset-0 bg-black/80 backdrop-blur-[2px]"
              onClick={handleClose}
              aria-hidden="true"
            />

            {/* Modal Box */}
            <div className="relative z-10 my-auto max-h-[90vh] w-full max-w-[680px] overflow-y-auto rounded-sm border border-zinc-800 bg-[#111113] p-6 shadow-2xl sm:p-8">
            <button
              ref={closeRef}
              type="button"
              onClick={handleClose}
              aria-label="Close download brochure dialog"
              className="absolute right-4 top-4 rounded p-1 text-zinc-300 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F28C28]"
            >
              <X className="h-5 w-5" aria-hidden />
            </button>

            <h2
              id="brochure-modal-title"
              className="font-display text-2xl font-bold text-white sm:text-3xl"
            >
              Download Brochure
            </h2>
            <p className="mt-1.5 text-sm text-zinc-300">
              Fill in your details and we&apos;ll send the brochure straight to you.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                {/* Name */}
                <div>
                  <label htmlFor="brochure-name" className={labelCls}>
                    <span className="text-[#F28C28]">*</span> Name
                  </label>
                  <input
                    id="brochure-name"
                    type="text"
                    autoComplete="name"
                    value={fields.name}
                    onChange={update("name")}
                    className={inputCls}
                    aria-invalid={Boolean(errors.name)}
                    required
                  />
                  {errors.name && (
                    <p role="alert" className="mt-1 text-xs text-red-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Phone with Country Code */}
                <div>
                  <label htmlFor="brochure-phone" className={labelCls}>
                    <span className="text-[#F28C28]">*</span> Phone
                  </label>
                  <div className="flex overflow-hidden rounded-sm border border-zinc-600 bg-[#0E0E10] focus-within:border-[#F28C28] focus-within:ring-1 focus-within:ring-[#F28C28]">
                    <select
                      aria-label="Country code"
                      value={fields.countryCode}
                      onChange={update("countryCode")}
                      className="shrink-0 border-r border-zinc-600 bg-[#0E0E10] px-2.5 py-2.5 text-xs text-white focus:outline-none sm:text-sm"
                    >
                      <option value="IN (+91)">IN (+91)</option>
                      <option value="AE (+971)">AE (+971)</option>
                      <option value="US (+1)">US (+1)</option>
                      <option value="SG (+65)">SG (+65)</option>
                    </select>
                    <input
                      id="brochure-phone"
                      type="tel"
                      autoComplete="tel"
                      value={fields.phone}
                      onChange={update("phone")}
                      className="w-full min-w-0 bg-transparent px-3 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:outline-none"
                      aria-invalid={Boolean(errors.phone)}
                      required
                    />
                  </div>
                  {errors.phone && (
                    <p role="alert" className="mt-1 text-xs text-red-400">
                      {errors.phone}
                    </p>
                  )}
                </div>

                {/* Pin Code */}
                <div>
                  <label htmlFor="brochure-pinCode" className={labelCls}>
                    <span className="text-[#F28C28]">*</span> Pin Code
                  </label>
                  <input
                    id="brochure-pinCode"
                    type="text"
                    inputMode="numeric"
                    autoComplete="postal-code"
                    value={fields.pinCode}
                    onChange={update("pinCode")}
                    className={inputCls}
                    aria-invalid={Boolean(errors.pinCode)}
                    required
                  />
                  {errors.pinCode && (
                    <p role="alert" className="mt-1 text-xs text-red-400">
                      {errors.pinCode}
                    </p>
                  )}
                </div>

                {/* Company */}
                <div>
                  <label htmlFor="brochure-company" className={labelCls}>
                    <span className="text-[#F28C28]">*</span> Company
                  </label>
                  <input
                    id="brochure-company"
                    type="text"
                    autoComplete="organization"
                    value={fields.company}
                    onChange={update("company")}
                    className={inputCls}
                    aria-invalid={Boolean(errors.company)}
                    required
                  />
                  {errors.company && (
                    <p role="alert" className="mt-1 text-xs text-red-400">
                      {errors.company}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="brochure-email" className={labelCls}>
                    <span className="text-[#F28C28]">*</span> Email
                  </label>
                  <input
                    id="brochure-email"
                    type="email"
                    autoComplete="email"
                    value={fields.email}
                    onChange={update("email")}
                    className={inputCls}
                    aria-invalid={Boolean(errors.email)}
                    required
                  />
                  {errors.email && (
                    <p role="alert" className="mt-1 text-xs text-red-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <p className="text-[11px] text-zinc-400">
                Submitting opens WhatsApp with your details prefilled
                {downloadUrl ? " and starts your PDF brochure download." : " so our team can share the brochure straight to you."}
              </p>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#F28C28] px-6 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#D97616] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F28C28]"
              >
                <Download className="h-4 w-4" aria-hidden />
                Download Brochure
              </button>
            </form>
          </div>
        </div>,
          document.body
        )}
    </>
  );
}
