"use client";

import { useState, type FormEvent } from "react";
import { ActionButton } from "@/components/common/Button";
import { whatsappUrl } from "@/lib/whatsapp";
import { MessageCircle, CheckCircle2 } from "lucide-react";

const enquiryTypes = [
  "Product Enquiry",
  "Service & Maintenance",
  "Rental Enquiry",
  "Spare Parts",
  "General Enquiry",
] as const;

type EnquiryType = (typeof enquiryTypes)[number];

type Fields = {
  fullName: string;
  phone: string;
  email: string;
  company: string;
  city: string;
  enquiryType: EnquiryType;
  productService: string;
  message: string;
  compressorType: string;
  powerRange: string;
  pressure: string;
  rentalDuration: string;
};

const initial: Fields = {
  fullName: "",
  phone: "",
  email: "",
  company: "",
  city: "",
  enquiryType: "Product Enquiry",
  productService: "",
  message: "",
  compressorType: "",
  powerRange: "",
  pressure: "",
  rentalDuration: "",
};

type Errors = Partial<Record<keyof Fields, string>>;

function validate(f: Fields): Errors {
  const errors: Errors = {};
  if (!f.fullName.trim()) errors.fullName = "Please enter your full name.";
  if (!/^[+]?[0-9\s-]{10,15}$/.test(f.phone.trim()))
    errors.phone = "Please enter a valid phone number (10-15 digits).";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim()))
    errors.email = "Please enter a valid email address.";
  if (!f.company.trim()) errors.company = "Please enter your company name.";
  if (!f.city.trim()) errors.city = "Please enter your city.";
  if (!f.message.trim()) errors.message = "Please tell us briefly about your requirement.";
  return errors;
}

const inputCls =
  "w-full rounded-md border border-input bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-muted2/70 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30";

const labelCls = "mb-1.5 block text-sm font-medium text-ink";

function ErrorText({ id, msg }: { id: string; msg?: string }) {
  if (!msg) return null;
  return (
    <p id={id} role="alert" className="mt-1.5 text-xs font-medium text-red-500">
      {msg}
    </p>
  );
}

export function EnquiryForm() {
  const [fields, setFields] = useState<Fields>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [confirming, setConfirming] = useState(false);

  const set = (key: keyof Fields) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFields((f) => ({ ...f, [key]: e.target.value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errs = validate(fields);
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      const first = Object.keys(errs)[0];
      document.getElementById(`field-${first}`)?.focus();
      return;
    }
    setConfirming(true);
  };

  const sendToWhatsApp = () => {
    const lines = [
      "*New Enquiry - RDR Air Solutions*",
      `Name: ${fields.fullName}`,
      `Phone: ${fields.phone}`,
      `Email: ${fields.email}`,
      `Company: ${fields.company}`,
      `City: ${fields.city}`,
      `Enquiry Type: ${fields.enquiryType}`,
    ];
    if (fields.productService) lines.push(`Product / Service: ${fields.productService}`);
    if (fields.enquiryType === "Product Enquiry" || fields.compressorType)
      if (fields.compressorType) lines.push(`Compressor Type: ${fields.compressorType}`);
    if (fields.powerRange) lines.push(`Power Range: ${fields.powerRange}`);
    if (fields.pressure) lines.push(`Pressure: ${fields.pressure}`);
    if (fields.rentalDuration) lines.push(`Rental Duration: ${fields.rentalDuration}`);
    lines.push(`Message: ${fields.message}`);
    window.location.href = whatsappUrl(lines.join("\n"));
  };

  const showProductFields = fields.enquiryType === "Product Enquiry";
  const showRentalFields = fields.enquiryType === "Rental Enquiry";

  if (confirming) {
    return (
      <div className="rounded-lg border border-border bg-card p-8 text-center shadow-sm">
        <CheckCircle2 className="mx-auto h-12 w-12 text-green-500" aria-hidden />
        <h3 className="mt-4 text-xl font-bold text-heading">Almost done</h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted2">
          Your enquiry is ready. We&apos;ll open WhatsApp with your details
          prefilled — just press send and our team will respond shortly.
        </p>
        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <ActionButton onClick={sendToWhatsApp} size="lg" icon={<MessageCircle className="h-5 w-5" aria-hidden />}>
            Continue to WhatsApp
          </ActionButton>
          <ActionButton
            variant="outline"
            size="lg"
            onClick={() => setConfirming(false)}
          >
            Edit Enquiry
          </ActionButton>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="rounded-lg border border-border bg-card p-6 shadow-sm sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="field-fullName" className={labelCls}>
            Full Name <span className="text-red-500" aria-hidden>*</span>
          </label>
          <input
            id="field-fullName"
            type="text"
            autoComplete="name"
            className={inputCls}
            value={fields.fullName}
            onChange={set("fullName")}
            aria-invalid={!!errors.fullName}
            aria-describedby={errors.fullName ? "error-fullName" : undefined}
            required
          />
          <ErrorText id="error-fullName" msg={errors.fullName} />
        </div>

        <div>
          <label htmlFor="field-phone" className={labelCls}>
            Phone Number <span className="text-red-500" aria-hidden>*</span>
          </label>
          <input
            id="field-phone"
            type="tel"
            autoComplete="tel"
            className={inputCls}
            value={fields.phone}
            onChange={set("phone")}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? "error-phone" : undefined}
            required
          />
          <ErrorText id="error-phone" msg={errors.phone} />
        </div>

        <div>
          <label htmlFor="field-email" className={labelCls}>
            Email Address <span className="text-red-500" aria-hidden>*</span>
          </label>
          <input
            id="field-email"
            type="email"
            autoComplete="email"
            className={inputCls}
            value={fields.email}
            onChange={set("email")}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "error-email" : undefined}
            required
          />
          <ErrorText id="error-email" msg={errors.email} />
        </div>

        <div>
          <label htmlFor="field-company" className={labelCls}>
            Company Name <span className="text-red-500" aria-hidden>*</span>
          </label>
          <input
            id="field-company"
            type="text"
            autoComplete="organization"
            className={inputCls}
            value={fields.company}
            onChange={set("company")}
            aria-invalid={!!errors.company}
            aria-describedby={errors.company ? "error-company" : undefined}
            required
          />
          <ErrorText id="error-company" msg={errors.company} />
        </div>

        <div>
          <label htmlFor="field-city" className={labelCls}>
            City <span className="text-red-500" aria-hidden>*</span>
          </label>
          <input
            id="field-city"
            type="text"
            autoComplete="address-level2"
            className={inputCls}
            value={fields.city}
            onChange={set("city")}
            aria-invalid={!!errors.city}
            aria-describedby={errors.city ? "error-city" : undefined}
            required
          />
          <ErrorText id="error-city" msg={errors.city} />
        </div>

        <div>
          <label htmlFor="field-enquiryType" className={labelCls}>
            Enquiry Type
          </label>
          <select
            id="field-enquiryType"
            className={inputCls}
            value={fields.enquiryType}
            onChange={set("enquiryType")}
          >
            {enquiryTypes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="field-productService" className={labelCls}>
            Product / Service of Interest
          </label>
          <input
            id="field-productService"
            type="text"
            className={inputCls}
            placeholder="e.g. Screw air compressor, annual maintenance"
            value={fields.productService}
            onChange={set("productService")}
          />
        </div>

        {showProductFields && (
          <>
            <div>
              <label htmlFor="field-compressorType" className={labelCls}>
                Compressor Type <span className="text-xs text-muted2">(optional)</span>
              </label>
              <input
                id="field-compressorType"
                type="text"
                className={inputCls}
                placeholder="e.g. Screw, Reciprocating"
                value={fields.compressorType}
                onChange={set("compressorType")}
              />
            </div>
            <div>
              <label htmlFor="field-powerRange" className={labelCls}>
                Required Power Range <span className="text-xs text-muted2">(optional)</span>
              </label>
              <input
                id="field-powerRange"
                type="text"
                className={inputCls}
                placeholder="e.g. 10-50 HP"
                value={fields.powerRange}
                onChange={set("powerRange")}
              />
            </div>
            <div>
              <label htmlFor="field-pressure" className={labelCls}>
                Pressure Requirement <span className="text-xs text-muted2">(optional)</span>
              </label>
              <input
                id="field-pressure"
                type="text"
                className={inputCls}
                placeholder="e.g. 8 bar"
                value={fields.pressure}
                onChange={set("pressure")}
              />
            </div>
          </>
        )}

        {showRentalFields && (
          <div>
            <label htmlFor="field-rentalDuration" className={labelCls}>
              Rental Duration <span className="text-xs text-muted2">(optional)</span>
            </label>
            <input
              id="field-rentalDuration"
              type="text"
              className={inputCls}
              placeholder="e.g. 2 weeks, 3 months"
              value={fields.rentalDuration}
              onChange={set("rentalDuration")}
            />
          </div>
        )}

        <div className="sm:col-span-2">
          <label htmlFor="field-message" className={labelCls}>
            Message <span className="text-red-500" aria-hidden>*</span>
          </label>
          <textarea
            id="field-message"
            rows={4}
            className={inputCls}
            placeholder="Tell us about your requirement..."
            value={fields.message}
            onChange={set("message")}
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? "error-message" : undefined}
            required
          />
          <ErrorText id="error-message" msg={errors.message} />
        </div>
      </div>

      <p className="mt-4 text-xs leading-relaxed text-muted2">
        Submitting opens WhatsApp with your enquiry prefilled. No information is
        sent until you press send in WhatsApp.
      </p>

      <ActionButton type="submit" size="lg" className="mt-6 w-full sm:w-auto">
        Submit Enquiry
      </ActionButton>
    </form>
  );
}
