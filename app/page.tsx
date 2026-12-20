import { Hero } from "@/components/home/Hero";
import { AboutSection } from "@/components/home/AboutSection";
import { ProductCategoriesSection } from "@/components/home/ProductCategoriesSection";
import { FeaturedProductsSection } from "@/components/home/FeaturedProductsSection";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { IndustriesSection } from "@/components/home/IndustriesSection";
import { ServiceSupportSection } from "@/components/home/ServiceSupportSection";
import { SparePartsBanner } from "@/components/home/SparePartsBanner";
import { HomeCtaSection } from "@/components/home/HomeCtaSection";
import { ContactSection } from "@/components/home/ContactSection";
import { ScrollReveal } from "@/components/common/ScrollReveal";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ScrollReveal>
        <AboutSection />
      </ScrollReveal>
      <ScrollReveal>
        <ProductCategoriesSection />
      </ScrollReveal>
      <ScrollReveal>
        <FeaturedProductsSection />
      </ScrollReveal>
      <ScrollReveal>
        <WhyChooseUs />
      </ScrollReveal>
      <ScrollReveal>
        <IndustriesSection />
      </ScrollReveal>
      <ScrollReveal>
        <ServiceSupportSection />
      </ScrollReveal>
      <ScrollReveal>
        <SparePartsBanner />
      </ScrollReveal>
      <ScrollReveal>
        <HomeCtaSection />
      </ScrollReveal>
      <ScrollReveal>
        <ContactSection />
      </ScrollReveal>
    </>
  );
}
