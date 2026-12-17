import Link from "next/link";
import { ButtonLink } from "@/components/common/Button";

export default function NotFound() {
  return (
    <section className="bg-background py-24 sm:py-32">
      <div className="container-wide text-center">
        <p className="font-display text-6xl font-bold text-brand sm:text-7xl">404</p>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-heading sm:text-4xl">
          Page Not Found
        </h1>
        <p className="mx-auto mt-4 max-w-md text-base text-muted2">
          The page you are looking for doesn&apos;t exist or may have moved.
          Let&apos;s get you back on track.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/" size="lg">
            Back to Home
          </ButtonLink>
          <ButtonLink href="/contact/" variant="outline" size="lg">
            Contact Us
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
