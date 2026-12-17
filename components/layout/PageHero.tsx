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
    <section className="relative bg-navy">
      <div className="absolute inset-0">
        <Image
          src={image}
          alt={imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-navy/70" />
      </div>
      <div className="container-wide relative py-14 sm:py-20">
        <Breadcrumbs items={crumbs} />
        <h1 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight text-white sm:text-5xl">
          {title}
        </h1>
        {description ? (
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            {description}
          </p>
        ) : null}
      </div>
    </section>
  );
}
