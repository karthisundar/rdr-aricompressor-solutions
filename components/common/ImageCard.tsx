import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "./Reveal";

type Props = {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  href: string;
  priority?: boolean;
};

export function ImageCard({
  title,
  description,
  image,
  imageAlt,
  href,
  priority,
}: Props) {
  return (
    <Reveal className="h-full">
      <Link
        href={href}
        className="group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-card shadow-sm transition-shadow duration-300 hover:shadow-lg"
      >
        <div className="relative aspect-[4/3] overflow-hidden bg-lightbg">          <Image
            src={image}
            alt={imageAlt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            priority={priority}
          />
        </div>
        <div className="flex flex-1 flex-col p-6">
          <h3 className="text-lg font-bold text-heading group-hover:text-brand">
            {title}
          </h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-muted2">
            {description}
          </p>
          <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand">
            Learn More
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </span>
        </div>
      </Link>
    </Reveal>
  );
}
