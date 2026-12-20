import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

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
    <Link
      href={href}
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#293746] bg-[#151E28] shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F28C28]/60"
    >
      <div className="relative aspect-[4/3] overflow-hidden border-b border-[#293746] bg-[#111820]">
        <Image
          src={image}
          alt={imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          priority={priority}
        />
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="text-lg font-bold text-[#F5F7FA] group-hover:text-[#F28C28]">
          {title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-[#A7B3C2]">
          {description}
        </p>
        <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-[#F28C28]">
          Learn More
          <ArrowRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden
          />
        </span>
      </div>
    </Link>
  );
}
