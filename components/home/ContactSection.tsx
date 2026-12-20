import Link from "next/link";
import { MapPin, Phone, Clock, ExternalLink, ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { businessConfig } from "@/config/business";

export function ContactSection() {
  return (
    <section className="bg-[#0B0F14] py-16 sm:py-20 lg:py-24">
      <div className="container-wide">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Contact RDR Air Solutions"
          description="Reach our Chennai team for new compressor enquiries, spare parts availability, and 24/7 piston and screw compressor service support."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <div className="rounded-xl border border-[#293746] bg-[#151E28] p-6">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#3C82C5]/30 bg-[#3C82C5]/15 text-[#3C82C5]">
              <MapPin className="h-5 w-5" aria-hidden />
            </span>
            <h3 className="mt-4 text-lg font-bold text-[#F5F7FA]">Our Location</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#A7B3C2]">
              {businessConfig.address.street}, {businessConfig.address.city} –{" "}
              {businessConfig.address.postalCode},{" "}
              {businessConfig.address.state}, {businessConfig.address.country}.
            </p>
            <a
              href={businessConfig.mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#F28C28] hover:underline"
            >
              Open in Google Maps
              <ExternalLink className="h-3.5 w-3.5" aria-hidden />
            </a>
          </div>

          <div className="rounded-xl border border-[#293746] bg-[#151E28] p-6">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#F28C28]/30 bg-[#F28C28]/15 text-[#F28C28]">
              <Phone className="h-5 w-5" aria-hidden />
            </span>
            <h3 className="mt-4 text-lg font-bold text-[#F5F7FA]">Phone Numbers</h3>
            <ul className="mt-2 space-y-2 text-sm">
              {businessConfig.phoneNumbers.map((p) => (
                <li key={p.label}>
                  <a
                    href={p.href}
                    className="font-semibold text-[#F5F7FA] transition-colors hover:text-[#F28C28]"
                  >
                    {p.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-[#293746] bg-[#151E28] p-6">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#22C55E]/30 bg-[#22C55E]/15 text-[#22C55E]">
              <Clock className="h-5 w-5" aria-hidden />
            </span>
            <h3 className="mt-4 text-lg font-bold text-[#F5F7FA]">Service Support</h3>
            <p className="mt-2 text-sm font-bold text-[#F28C28]">
              {businessConfig.serviceBadge}
            </p>
            <p className="mt-1.5 text-sm text-[#A7B3C2]">
              Rapid response for industrial plants and workshops in Chennai.
            </p>
            <Link
              href="/contact/"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#F28C28] hover:underline"
            >
              Send an Enquiry
              <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
