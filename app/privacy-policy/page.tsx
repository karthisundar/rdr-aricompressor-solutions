import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/structured-data";
import { JsonLd } from "@/components/common/JsonLd";

export const metadata: Metadata = buildMetadata({
  path: "/privacy-policy/",
  title: "Privacy Policy | RDR Air Solutions",
  description:
    "How RDR Air Solutions collects, uses and protects information submitted through this website.",
});

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Privacy Policy", href: "/privacy-policy/" },
];

const HERO_IMAGE =
  "https://images.pexels.com/photos/7178310/pexels-photo-7178310.jpeg?auto=compress&cs=tinysrgb&w=1600";

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd id="schema-breadcrumb-privacy" data={breadcrumbSchema(crumbs)} />
      <PageHero
        title="Privacy Policy"
        description="How we handle information submitted through this website."
        crumbs={crumbs}
        image={HERO_IMAGE}
        imageAlt="Industrial facility exterior"
      />
      <section className="bg-background py-16 sm:py-24">
        <div className="container-wide max-w-3xl">
          <div className="space-y-8 text-base leading-relaxed text-muted2">
            <div>
              <h2 className="text-xl font-bold text-heading sm:text-2xl">1. Information We Collect</h2>
              <p className="mt-3">
                When you submit an enquiry through this website, we collect the
                information you provide: your name, phone number, email
                address, company name, city and details of your requirement.
                Enquiries submitted via WhatsApp are handled within WhatsApp
                under their own privacy terms.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-bold text-heading sm:text-2xl">2. How We Use Your Information</h2>
              <p className="mt-3">
                We use the information you provide solely to respond to your
                enquiry, prepare quotations and provide the services or support
                you have requested. We may contact you by phone, email or
                WhatsApp in connection with your enquiry.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-bold text-heading sm:text-2xl">3. What We Do Not Do</h2>
              <p className="mt-3">
                We do not sell, rent or trade your personal information to
                third parties. We do not add you to marketing lists without
                your consent, and we do not use your details for unrelated
                purposes.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-bold text-heading sm:text-2xl">4. Data Sharing</h2>
              <p className="mt-3">
                Your information is shared only with team members at RDR Air
                Solutions who need it to respond to your enquiry. WhatsApp
                enquiries are also subject to WhatsApp&apos;s own privacy
                policy.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-bold text-heading sm:text-2xl">5. Data Retention</h2>
              <p className="mt-3">
                We keep enquiry information only as long as needed to handle
                your request and maintain a record of our communication with
                you. You may ask us to delete your information at any time
                using the contact details below.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-bold text-heading sm:text-2xl">6. Cookies and Analytics</h2>
              <p className="mt-3">
                This website does not use tracking cookies at the time of
                writing. If analytics are added in the future, this policy will
                be updated accordingly.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-bold text-heading sm:text-2xl">7. Your Rights</h2>
              <p className="mt-3">
                You may request access to, correction of, or deletion of the
                personal information we hold about you. To exercise these
                rights, contact us at{" "}
                <a
                  href="mailto:rdrairsolutions@gmail.com"
                  className="font-semibold text-brand hover:underline"
                >
                  rdrairsolutions@gmail.com
                </a>{" "}
                or call{" "}
                <a href="tel:+918807068828" className="font-semibold text-brand hover:underline">
                  +91 88070 68828
                </a>
                .
              </p>
            </div>
            <div>
              <h2 className="text-xl font-bold text-heading sm:text-2xl">8. Changes to This Policy</h2>
              <p className="mt-3">
                We may update this policy from time to time. Any changes will
                be published on this page with an updated date.
              </p>
              <p className="mt-3 text-sm">Last updated: December 2026</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
