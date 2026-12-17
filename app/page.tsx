import { Hero } from "@/components/home/Hero";
import { AboutSection } from "@/components/home/AboutSection";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { ProductsSection } from "@/components/home/ProductsSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { IndustriesSection } from "@/components/home/IndustriesSection";
import { CtaBanner } from "@/components/common/CtaBanner";
import { TrustSection } from "@/components/home/TrustSection";
import { EnquirySection } from "@/components/home/EnquirySection";
import { ContactSection } from "@/components/home/ContactSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutSection />
      <WhyChooseUs />
      <ProductsSection />
      <ServicesSection />
      <IndustriesSection />
      <CtaBanner />
      <TrustSection />
      <EnquirySection />
      <ContactSection />
    </>
  );
}
