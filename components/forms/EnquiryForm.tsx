"use client";

import { useState, type FormEvent } from "react";
import { MessageCircle } from "lucide-react";
import { filterCategories } from "@/data/products";
import { whatsappUrl } from "@/lib/whatsapp";

const enquiryTypes = [
  "Product Enquiry",
  "Compressor Service",
  "Spare Parts",
  "General Enquiry",
] as const;

type FormFields = {
  fullName: string;
  company: string;
  mobile: string;
  email: string;
  location: string;
  enquiryType: string;
  category: string;
  productName: string;
  message: string;
};

const initialFields: FormFields = {
  fullName: "",
  company: "",
  mobile: "",
  email: "",
  location: "",
  enquiryType: "Product Enquiry",
  category: "Fixed Speed Screw Air Compressors",
  productName: "",
  message: "",
};

type FormErrors = Partial<Record<keyof FormFields, string>>;

function validate(f: FormFields): FormErrors {
  const errs: FormErrors = {};
  if (!f.fullName.trim()) errs.fullName = "Please enter your full name.";
  const digits = f.mobile.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 15) {
    errs.mobile = "Please enter a valid mobile number (10–15 digits).";
  }
  if (f.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) {
    errs.email = "Please enter a valid email address.";
  }
  if (!f.message.trim()) errs.message = "Please enter your enquiry message.";
  return errs;
}

const inputClass =
  "w-full rounded-md border border-[#293746] bg-[#0B0F14] px-3.5 py-2.5 text-sm text-[#F5F7FA] placeholder:text-[#A7B3C2]/60 focus:border-[#F28C28] focus:outline-none focus:ring-2 focus:ring-[#F28C28]/25";
const labelClass = "mb-1.5 block text-xs font-semibold uppercase tracking-[0.06em] text-[#A7B3C2]";

interface EnquiryFormProps {
  idPrefix?: string;
  compact?: boolean;
}

export function EnquiryForm({
  idPrefix = "contact",
  compact = false,
}: EnquiryFormProps) {
  const [fields, setFields] = useState<FormFields>(initialFields);
  const [errors, setErrors] = useState<FormErrors>({});

  const update =
    (key: keyof FormFields) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >
    ) => {
      setFields((prev) => ({ ...prev, [key]: e.target.value }));
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errs = validate(fields);
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      const firstKey = Object.keys(errs)[0];
      document.getElementById(`${idPrefix}-${firstKey}`)?.focus();
      return;
    }

    const lines = [
      "Hello RDR Air Solutions,",
      "",
      "I would like to make an enquiry.",
      "",
      `Name: ${fields.fullName.trim()}`,
      `Company: ${fields.company.trim() || "-"}`,
      `Mobile: ${fields.mobile.trim()}`,
      `Email: ${fields.email.trim() || "-"}`,
      `Location: ${fields.location.trim() || "-"}`,
      `Product / Service: ${fields.category}${fields.productName.trim() ? ` (${fields.productName.trim()})` : ""}`,
      `Enquiry: ${fields.message.trim()}`,
      "",
      "Please contact me regarding this enquiry.",
    ];

    const url = whatsappUrl(lines.join("\n"));
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const categories = [
    ...filterCategories.filter((c) => c !== "All Products"),
    "Service & Maintenance (24/7 Support)",
    "General Enquiry",
  ];

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={
        compact
          ? "space-y-4"
          : "rounded-xl border border-[#293746] bg-[#151E28] p-6 shadow-xl sm:p-8"
      }
    >
      {!compact && (
        <div className="mb-6">
          <h2 className="font-display text-2xl font-bold text-[#F5F7FA]">
            Send an Enquiry via WhatsApp
          </h2>
          <p className="mt-1.5 text-sm text-[#A7B3C2]">
            Submitting validates your details and opens WhatsApp with your
            prefilled message so you can send it directly to our team.
          </p>
        </div>
      )}

      <div className={compact ? "grid gap-4 sm:grid-cols-2" : "grid gap-5 sm:grid-cols-2"}>
        <div>
          <label htmlFor={`${idPrefix}-fullName`} className={labelClass}>
            Full Name <span className="text-[#F28C28]">*</span>
          </label>
          <input
            id={`${idPrefix}-fullName`}
            type="text"
            autoComplete="name"
            value={fields.fullName}
            onChange={update("fullName")}
            placeholder="Your full name"
            className={inputClass}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? `${idPrefix}-err-name` : undefined}
            required
          />
          {errors.fullName && (
            <p
              id={`${idPrefix}-err-name`}
              role="alert"
              className="mt-1 text-xs font-medium text-red-400"
            >
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`${idPrefix}-company`} className={labelClass}>
            Company Name
          </label>
          <input
            id={`${idPrefix}-company`}
            type="text"
            autoComplete="organization"
            value={fields.company}
            onChange={update("company")}
            placeholder="Your company or workshop"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor={`${idPrefix}-mobile`} className={labelClass}>
            Mobile Number <span className="text-[#F28C28]">*</span>
          </label>
          <input
            id={`${idPrefix}-mobile`}
            type="tel"
            autoComplete="tel"
            value={fields.mobile}
            onChange={update("mobile")}
            placeholder="+91 XXXXX XXXXX"
            className={inputClass}
            aria-invalid={Boolean(errors.mobile)}
            aria-describedby={errors.mobile ? `${idPrefix}-err-mobile` : undefined}
            required
          />
          {errors.mobile && (
            <p
              id={`${idPrefix}-err-mobile`}
              role="alert"
              className="mt-1 text-xs font-medium text-red-400"
            >
              {errors.mobile}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`${idPrefix}-email`} className={labelClass}>
            Email Address
          </label>
          <input
            id={`${idPrefix}-email`}
            type="email"
            autoComplete="email"
            value={fields.email}
            onChange={update("email")}
            placeholder="you@company.com"
            className={inputClass}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${idPrefix}-err-email` : undefined}
          />
          {errors.email && (
            <p
              id={`${idPrefix}-err-email`}
              role="alert"
              className="mt-1 text-xs font-medium text-red-400"
            >
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`${idPrefix}-location`} className={labelClass}>
            Location / City
          </label>
          <input
            id={`${idPrefix}-location`}
            type="text"
            autoComplete="address-level2"
            value={fields.location}
            onChange={update("location")}
            placeholder="e.g. Chennai, Thiruvallur, Kanchipuram"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor={`${idPrefix}-enquiryType`} className={labelClass}>
            Enquiry Type
          </label>
          <select
            id={`${idPrefix}-enquiryType`}
            value={fields.enquiryType}
            onChange={update("enquiryType")}
            className={inputClass}
          >
            {enquiryTypes.map((type) => (
              <option key={type} value={type} className="bg-[#151E28] text-[#F5F7FA]">
                {type}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor={`${idPrefix}-category`} className={labelClass}>
            Product Category
          </label>
          <select
            id={`${idPrefix}-category`}
            value={fields.category}
            onChange={update("category")}
            className={inputClass}
          >
            {categories.map((c) => (
              <option key={c} value={c} className="bg-[#151E28] text-[#F5F7FA]">
                {c}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor={`${idPrefix}-productName`} className={labelClass}>
            Product Name <span className="font-normal normal-case text-[#A7B3C2]/70">(optional)</span>
          </label>
          <input
            id={`${idPrefix}-productName`}
            type="text"
            value={fields.productName}
            onChange={update("productName")}
            placeholder="e.g. SL 30, Air Dryer, Inline Filter, Breakdown Service"
            className={inputClass}
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor={`${idPrefix}-message`} className={labelClass}>
            Message <span className="text-[#F28C28]">*</span>
          </label>
          <textarea
            id={`${idPrefix}-message`}
            rows={compact ? 3 : 4}
            value={fields.message}
            onChange={update("message")}
            placeholder="Describe your requirement, compressor issue, or spare part needed..."
            className={inputClass}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? `${idPrefix}-err-msg` : undefined}
            required
          />
          {errors.message && (
            <p
              id={`${idPrefix}-err-msg`}
              role="alert"
              className="mt-1 text-xs font-medium text-red-400"
            >
              {errors.message}
            </p>
          )}
        </div>
      </div>

      <p className="mt-4 text-xs leading-relaxed text-[#A7B3C2]">
        Opens WhatsApp with your prefilled message. No data is stored on a
        server — you manually review and send inside WhatsApp.
      </p>

      <button
        type="submit"
        className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#22C55E] px-6 py-3 text-sm font-bold text-[#0B0F14] shadow-md transition-colors hover:bg-[#16A34A] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22C55E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#151E28]"
      >
        <MessageCircle className="h-4 w-4" aria-hidden />
        Continue to WhatsApp
      </button>
    </form>
  );
}
