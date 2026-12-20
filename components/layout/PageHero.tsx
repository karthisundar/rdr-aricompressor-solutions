import Image from "next/image";
import { Breadcrumbs } from "./Breadcrumbs";
import type { Crumb } from "./Breadcrumbs";

type Props = {
  title: string;
  description?: string;
  crumbs: Crumb[];
  image: string;
  imageAlt: string;
};

export function PageHero({ title, description, crumbs, image, imageAlt }: Props) {
  return (
    <section className="relative overflow-hidden border-b border-[#293746] bg-[#0B0F14]">
      <div className="absolute inset-0">
        <Image
          src={image}
          alt={imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0F14] via-[#0B0F14]/90 to-[#0B0F14]/70" />
      </div>
      <div className="container-wide relative py-12 sm:py-16 lg:py-20">
        <Breadcrumbs items={crumbs} />
        <h1 className="mt-4 max-w-3xl font-display text-3xl font-extrabold tracking-tight text-[#F5F7FA] sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        {description ? (
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#A7B3C2] sm:text-lg">
            {description}
          </p>
        ) : null}
      </div>
    </section>
  );
}
