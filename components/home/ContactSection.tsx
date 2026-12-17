import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/common/Reveal";
import { businessConfig } from "@/config/business";
import {
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  Navigation,
} from "lucide-react";
import { whatsappUrl, whatsappMessages } from "@/lib/whatsapp";

const items = [
  {
    icon: MapPin,
    title: "Visit Us",
    content: (
      <>
        {businessConfig.address.street},
        <br />
        {businessConfig.address.city} – {businessConfig.address.postalCode},
        <br />
        {businessConfig.address.state}, {businessConfig.address.country}
      </>
    ),
  },
  {
    icon: Phone,
    title: "Call Us",
    content: (
      <a href={businessConfig.phoneHref} className="font-semibold text-brand hover:underline">
        {businessConfig.phone}
      </a>
    ),
  },
  {
    icon: Mail,
    title: "Email Us",
    content: (
      <a href={`mailto:${businessConfig.email}`} className="font-semibold text-brand hover:underline">
        {businessConfig.email}
      </a>
    ),
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    content: (
      <a
        href={whatsappUrl(whatsappMessages.general)}
        target="_blank"
        rel="noopener noreferrer"
        className="font-semibold text-brand hover:underline"
      >
        Chat with our team
      </a>
    ),
  },
];

export function ContactSection() {
  return (
    <section className="bg-lightbg py-16 sm:py-24">
      <div className="container-wide">
        <Reveal>
          <SectionHeading
            eyebrow="Contact Information"
            title="Talk to RDR Air Solutions"
            description="Reach us by phone, email or WhatsApp — or drop into our Chennai office on a working day."
          />
        </Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.08} className="h-full">
              <div className="flex h-full flex-col rounded-lg border border-border bg-card p-6 text-center shadow-sm">
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand/10 text-brand">
                  <item.icon className="h-6 w-6" aria-hidden />
                </span>
                <h3 className="mt-4 text-base font-bold text-heading">{item.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted2">
                  {item.content}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.2}>
          <div className="mt-10 text-center">
            <a
              href={businessConfig.mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-heading/25 bg-surface px-6 py-3 text-sm font-semibold text-heading transition-colors hover:border-brand hover:text-brand"
            >
              <Navigation className="h-4 w-4" aria-hidden />
              Get Directions on Google Maps
            </a>
          </div>
          <div className="mt-10 overflow-hidden rounded-lg border border-border shadow-sm">
            <iframe
              title="RDR Air Solutions location - Mettukuppam, Vanagaram, Chennai"
              src={businessConfig.mapsEmbedUrl}
              width="100%"
              height="360"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="border-0"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
