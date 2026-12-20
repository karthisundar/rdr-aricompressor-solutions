import Link from "next/link";
import { Home, ArrowRight, Phone } from "lucide-react";
import { RdrLogo } from "@/components/common/RdrLogo";
import { businessConfig } from "@/config/business";

export default function NotFound() {
  return (
    <section className="flex min-h-[65vh] items-center bg-[#0B0F14] py-16">
      <div className="container-wide mx-auto max-w-xl text-center">
        <div className="flex justify-center">
          <RdrLogo variant="dark" showTagline />
        </div>
        <p className="mt-8 text-sm font-bold uppercase tracking-[0.2em] text-[#F28C28]">
          Error 404
        </p>
        <h1 className="mt-2 font-display text-3xl font-extrabold text-[#F5F7FA] sm:text-5xl">
          Page Not Found
        </h1>
        <p className="mt-4 text-base text-[#A7B3C2]">
          The page you are looking for may have been moved or no longer exists.
          Explore our air compressor solutions or contact our Chennai team.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-md bg-[#F28C28] px-6 py-3 text-sm font-bold text-[#0B0F14] transition-colors hover:bg-[#FFA448]"
          >
            <Home className="h-4 w-4" aria-hidden />
            Go Home
          </Link>
          <Link
            href="/products/"
            className="inline-flex items-center justify-center gap-2 rounded-md border border-[#293746] bg-[#151E28] px-6 py-3 text-sm font-bold text-[#F5F7FA] transition-colors hover:border-[#F28C28] hover:text-[#F28C28]"
          >
            Explore Products
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
        <p className="mt-6 text-xs text-[#A7B3C2]">
          Need urgent compressor support? Call{" "}
          <a
            href={businessConfig.phoneHref}
            className="inline-flex items-center gap-1 font-bold text-[#F28C28] hover:underline"
          >
            <Phone className="h-3 w-3" aria-hidden />
            {businessConfig.phone}
          </a>
        </p>
      </div>
    </section>
  );
}
