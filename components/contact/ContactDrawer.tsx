"use client";

import { useState, useEffect, useRef } from "react";
import { X, MessageSquareText, Phone, MapPin, Clock } from "lucide-react";
import { RdrLogo } from "@/components/common/RdrLogo";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { businessConfig } from "@/config/business";

export function ContactDrawer() {
  const [open, setOpen] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const tabBtnRef = useRef<HTMLButtonElement>(null);

  // Lock body scroll & manage Escape key + focus when drawer is open
  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        tabBtnRef.current?.focus();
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
    tabBtnRef.current?.focus();
  };

  return (
    <>
      {/* Fixed Right-Side Vertical CONTACT US Tab (Desktop & Mobile) */}
      <button
        ref={tabBtnRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open Contact Us enquiry drawer"
        aria-expanded={open}
        aria-controls="contact-enquiry-drawer"
        className="group fixed right-0 top-[62%] z-[90] flex -translate-y-1/2 flex-col items-center gap-1.5 overflow-hidden rounded-none border border-r-0 border-black bg-white px-2 py-3 text-black shadow-2xl shadow-black/50 transition-colors duration-500 ease-in-out hover:border-[#F28C28] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F28C28] sm:top-1/2 sm:gap-2 sm:px-3 sm:py-4"
      >
        <span
          aria-hidden
          className="absolute inset-0 origin-bottom scale-y-0 bg-[#F28C28] transition-transform duration-500 ease-in-out group-hover:scale-y-100"
        />
        <MessageSquareText className="relative z-10 h-3.5 w-3.5 shrink-0 text-black transition-colors duration-500 ease-in-out group-hover:text-white sm:h-4 sm:w-4" aria-hidden />
        <span className="vertical-text relative z-10 rotate-180 select-none text-[9.5px] font-bold uppercase tracking-[0.18em] sm:text-[11px] sm:tracking-[0.2em]">
          Contact Us
        </span>
      </button>

      {/* Overlay + Slide-in Drawer */}
      {open && (
        <div
          className="fixed inset-0 z-[100] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-drawer-title"
          id="contact-enquiry-drawer"
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-[2px] transition-opacity"
            onClick={handleClose}
            aria-hidden="true"
          />

          {/* Slide-in Panel */}
          <aside className="relative z-10 flex h-full w-full max-w-[min(100vw,460px)] flex-col border-l border-[#293746] bg-[#111820] text-[#F5F7FA] shadow-2xl">
            {/* Drawer Header */}
            <div className="flex shrink-0 items-center justify-between border-b border-[#293746] bg-[#0B0F14] px-5 py-4">
              <div>
                <RdrLogo variant="dark" compact />
                <h2
                  id="contact-drawer-title"
                  className="mt-1.5 text-sm font-bold uppercase tracking-[0.1em] text-[#F28C28]"
                >
                  Quick Enquiry Panel
                </h2>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={handleClose}
                aria-label="Close contact drawer"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#293746] bg-[#151E28] text-[#F5F7FA] transition-colors hover:border-[#F28C28] hover:text-[#F28C28] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F28C28]"
              >
                <X className="h-5 w-5" aria-hidden />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-5 py-5">
              {/* Direct Contact Quick Info */}
              <div className="mb-5 rounded-lg border border-[#293746] bg-[#151E28] p-4 text-xs">
                <div className="flex items-center gap-2 font-bold text-[#F28C28]">
                  <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden />
                  <span>{businessConfig.serviceBadge}</span>
                </div>
                <div className="mt-2.5 flex items-start gap-2 text-[#A7B3C2]">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#3C82C5]" aria-hidden />
                  <span>{businessConfig.address.shortLocation}</span>
                </div>
                <div className="mt-2.5 flex flex-wrap gap-x-3 gap-y-1">
                  {businessConfig.phoneNumbers.map((p) => (
                    <a
                      key={p.label}
                      href={p.href}
                      className="inline-flex items-center gap-1 font-semibold text-[#F5F7FA] transition-colors hover:text-[#F28C28]"
                    >
                      <Phone className="h-3 w-3 text-[#F28C28]" aria-hidden />
                      {p.label}
                    </a>
                  ))}
                </div>
              </div>

              {/* Reusable WhatsApp Enquiry Form */}
              <EnquiryForm idPrefix="drawer" compact />
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
