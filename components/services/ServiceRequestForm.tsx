"use client";

import { useState, type FormEvent } from "react";
import { MessageCircle } from "lucide-react";
import { whatsappUrl } from "@/lib/whatsapp";

const compressorTypes = [
  "Screw Air Compressor",
  "Piston (Reciprocating) Air Compressor",
  "Refrigerated Air Dryer",
  "Air Receiver / Inline Filter",
  "Other / Not Sure",
] as const;

const serviceOptions = [
  "24/7 Breakdown Assistance",
  "Compressor Servicing",
  "Preventive Maintenance",
  "Compressor Repair",
  "Installation & Commissioning",
  "Spare Parts Replacement",
  "Performance / Leakage Inspection",
] as const;

type Fields = {
  customerName: string;
  company: string;
  mobile: string;
  email: string;
  location: string;
  compressorType: string;
  compressorBrand: string;
  compressorModel: string;
  serviceRequired: string;
  problemDescription: string;
};

const initial: Fields = {
  customerName: "",
  company: "",
  mobile: "",
  email: "",
  location: "",
  compressorType: compressorTypes[0],
  compressorBrand: "",
  compressorModel: "",
  serviceRequired: serviceOptions[0],
  problemDescription: "",
};

type Errors = Partial<Record<keyof Fields, string>>;

function validate(f: Fields): Errors {
  const errs: Errors = {};
  if (!f.customerName.trim()) errs.customerName = "Please enter your name.";
  const digits = f.mobile.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 15) {
    errs.mobile = "Please enter a valid mobile number (10–15 digits).";
  }
  if (f.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) {
    errs.email = "Please enter a valid email address.";
  }
  if (!f.location.trim()) errs.location = "Please enter your site location.";
  if (!f.problemDescription.trim()) {
    errs.problemDescription = "Please describe the service needed or issue.";
  }
  return errs;
}

const inputCls =
  "w-full rounded-md border border-[#293746] bg-[#0B0F14] px-3.5 py-2.5 text-sm text-[#F5F7FA] placeholder:text-[#A7B3C2]/60 focus:border-[#F28C28] focus:outline-none focus:ring-2 focus:ring-[#F28C28]/25";
const labelCls =
  "mb-1.5 block text-xs font-semibold uppercase tracking-[0.06em] text-[#A7B3C2]";

export function ServiceRequestForm() {
  const [fields, setFields] = useState<Fields>(initial);
  const [errors, setErrors] = useState<Errors>({});

  const update =
    (key: keyof Fields) =>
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
      document.getElementById(`srv-${firstKey}`)?.focus();
      return;
    }

    const lines = [
      "Hello RDR Air Solutions,",
      "",
      "I would like to request compressor service assistance:",
      `Customer Name: ${fields.customerName.trim()}`,
    ];
    if (fields.company.trim()) lines.push(`Company: ${fields.company.trim()}`);
    lines.push(`Mobile: ${fields.mobile.trim()}`);
    if (fields.email.trim()) lines.push(`Email: ${fields.email.trim()}`);
    lines.push(
      `Location: ${fields.location.trim()}`,
      `Compressor Type: ${fields.compressorType}`
    );
    if (fields.compressorBrand.trim())
      lines.push(`Compressor Brand: ${fields.compressorBrand.trim()}`);
    if (fields.compressorModel.trim())
      lines.push(`Compressor Model: ${fields.compressorModel.trim()}`);
    lines.push(
      `Service Required: ${fields.serviceRequired}`,
      `Problem Description: ${fields.problemDescription.trim()}`,
      "",
      "Please contact me regarding service availability.",
      "Thank you."
    );

    window.open(whatsappUrl(lines.join("\n")), "_blank", "noopener,noreferrer");
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-xl border border-[#293746] bg-[#151E28] p-6 shadow-xl sm:p-8"
    >
      <div className="mb-6">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#F28C28]">
          24/7 Service Support
        </p>
        <h2 className="mt-1 font-display text-2xl font-bold text-[#F5F7FA]">
          Request Compressor Service
        </h2>
        <p className="mt-1.5 text-sm text-[#A7B3C2]">
          Submit your machine details below to open WhatsApp with a prefilled
          service request. No information is stored on a server.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="srv-customerName" className={labelCls}>
            Customer Name <span className="text-[#F28C28]">*</span>
          </label>
          <input
            id="srv-customerName"
            type="text"
            autoComplete="name"
            value={fields.customerName}
            onChange={update("customerName")}
            placeholder="Your full name"
            className={inputCls}
            aria-invalid={Boolean(errors.customerName)}
            required
          />
          {errors.customerName && (
            <p role="alert" className="mt-1 text-xs font-medium text-red-400">
              {errors.customerName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="srv-company" className={labelCls}>
            Company Name
          </label>
          <input
            id="srv-company"
            type="text"
            autoComplete="organization"
            value={fields.company}
            onChange={update("company")}
            placeholder="Factory or workshop name"
            className={inputCls}
          />
        </div>

        <div>
          <label htmlFor="srv-mobile" className={labelCls}>
            Mobile Number <span className="text-[#F28C28]">*</span>
          </label>
          <input
            id="srv-mobile"
            type="tel"
            autoComplete="tel"
            value={fields.mobile}
            onChange={update("mobile")}
            placeholder="+91 XXXXX XXXXX"
            className={inputCls}
            aria-invalid={Boolean(errors.mobile)}
            required
          />
          {errors.mobile && (
            <p role="alert" className="mt-1 text-xs font-medium text-red-400">
              {errors.mobile}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="srv-email" className={labelCls}>
            Email <span className="font-normal normal-case text-[#A7B3C2]/70">(optional)</span>
          </label>
          <input
            id="srv-email"
            type="email"
            autoComplete="email"
            value={fields.email}
            onChange={update("email")}
            placeholder="you@company.com"
            className={inputCls}
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email && (
            <p role="alert" className="mt-1 text-xs font-medium text-red-400">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="srv-location" className={labelCls}>
            Location <span className="text-[#F28C28]">*</span>
          </label>
          <input
            id="srv-location"
            type="text"
            value={fields.location}
            onChange={update("location")}
            placeholder="e.g. Vanagaram, Ambattur, Sriperumbudur"
            className={inputCls}
            aria-invalid={Boolean(errors.location)}
            required
          />
          {errors.location && (
            <p role="alert" className="mt-1 text-xs font-medium text-red-400">
              {errors.location}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="srv-compressorType" className={labelCls}>
            Compressor Type
          </label>
          <select
            id="srv-compressorType"
            value={fields.compressorType}
            onChange={update("compressorType")}
            className={inputCls}
          >
            {compressorTypes.map((t) => (
              <option key={t} value={t} className="bg-[#151E28] text-[#F5F7FA]">
                {t}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="srv-compressorBrand" className={labelCls}>
            Compressor Brand
          </label>
          <input
            id="srv-compressorBrand"
            type="text"
            value={fields.compressorBrand}
            onChange={update("compressorBrand")}
            placeholder="Brand (if known)"
            className={inputCls}
          />
        </div>

        <div>
          <label htmlFor="srv-compressorModel" className={labelCls}>
            Compressor Model
          </label>
          <input
            id="srv-compressorModel"
            type="text"
            value={fields.compressorModel}
            onChange={update("compressorModel")}
            placeholder="e.g. SL 30, SL 22, model number"
            className={inputCls}
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="srv-serviceRequired" className={labelCls}>
            Service Required
          </label>
          <select
            id="srv-serviceRequired"
            value={fields.serviceRequired}
            onChange={update("serviceRequired")}
            className={inputCls}
          >
            {serviceOptions.map((opt) => (
              <option key={opt} value={opt} className="bg-[#151E28] text-[#F5F7FA]">
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="srv-problemDescription" className={labelCls}>
            Problem Description <span className="text-[#F28C28]">*</span>
          </label>
          <textarea
            id="srv-problemDescription"
            rows={4}
            value={fields.problemDescription}
            onChange={update("problemDescription")}
            placeholder="Describe the fault, alarm code, pressure drop, or maintenance requirement..."
            className={inputCls}
            aria-invalid={Boolean(errors.problemDescription)}
            required
          />
          {errors.problemDescription && (
            <p role="alert" className="mt-1 text-xs font-medium text-red-400">
              {errors.problemDescription}
            </p>
          )}
        </div>
      </div>

      <button
        type="submit"
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#22C55E] px-6 py-3.5 text-sm font-bold text-[#0B0F14] shadow-md transition-colors hover:bg-[#16A34A] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22C55E] sm:w-auto"
      >
        <MessageCircle className="h-4 w-4" aria-hidden />
        Send Service Request on WhatsApp
      </button>
    </form>
  );
}
