import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { JsonLd } from "@/components/common/JsonLd";
import { breadcrumbSchema } from "@/lib/structured-data";
import {
  ProductCategoryTemplate,
  type ProductCategoryPageData,
} from "@/components/products/ProductCategoryTemplate";

export const metadata: Metadata = buildMetadata({
  path: "/products/variable-speed-compressors/",
  title: "Variable-Speed Screw Air Compressors | RDR Air Solutions Chennai",
  description:
    "Industrial variable-speed rotary screw air compressors including the SL 30 7V (30 kW, 5.07 m³/min, 7 bar.g) with full installation and 24/7 service support in Chennai.",
});

const data: ProductCategoryPageData = {
  slug: "variable-speed-compressors",
  eyebrow: "Screw Air Compressors",
  title: "Variable-Speed Screw Compressors",
  subtitle: "Adaptive Compressed Air for Fluctuating Demand.",
  description:
    "Variable-speed rotary screw compressors are suited for industrial plants whose compressed air consumption changes throughout the day or across shifts. Explore our verified SL 30 7V installation and contact our team for sizing guidance.",
  heroImage: "/images/screw-compressors/sl-22-base-mounted.jpeg",
  heroImageAlt: "Base-mounted variable-speed rotary screw air compressor",
  heroImageFit: "contain",
  heroStats: [
    { value: "5–45 kW", label: "Power Range" },
    { value: "7–12.5 bar", label: "Pressure Range" },
    { value: "Base / Tank", label: "Mounting Options" },
  ],
  crossSell: {
    title: "Need Steady Continuous Airflow?",
    description:
      "Fixed-speed screw compressors offer simple, dependable operation when factory air demand stays consistent.",
    ctaLabel: "Explore Fixed-Speed Systems",
    ctaHref: "/products/fixed-speed-compressors/",
    image: "/images/screw-compressors/sl-7-tank-mounted.jpeg",
    imageAlt: "SL 7 tank-mounted screw air compressor with dryer",
  },
  highlights: [
    "Verified SL 30 7V nameplate: 30 kW, 5.07 m³/min, 7 bar.g",
    "Designed to pair with vertical air receivers and refrigerated dryers",
    "Front digital control panel with emergency stop safety",
    "Full on-site installation and 24/7 service support in Chennai",
  ],
  introTitle: "Flexible Air Output Matched to Your Plant",
  introParagraphs: [
    "Variable-speed rotary screw compressors adjust motor speed to respond to changing plant air demand instead of running continuously at a single fixed speed. They are well suited for facilities with multi-shift variations, intermittent equipment loads, or expanding production floors.",
    "Our verified on-site SL 30 7V installation pairs a 30 kW rotary screw compressor with a vertical air receiver tank and refrigerated air dryer — delivering stable pressure and clean, dry compressed air across the factory distribution header.",
  ],
  introPoints: [
    "Verified SL 30 7V example: 30 kW, 5.07 m³/min, 7 bar.g",
    "Ideal for plants with fluctuating shift-to-shift air demand",
    "Pairs seamlessly with vertical receiver tanks and air dryers",
    "Backed by 24/7 local service and spare parts in Chennai",
  ],
  benefits: [
    {
      icon: "zap",
      title: "Demand-Matched Operation",
      description:
        "Ideal for plants where pneumatic tool and machine loads rise and fall during production.",
    },
    {
      icon: "gauge",
      title: "Verified Output Ratings",
      description:
        "SL 30 7V unit verified directly from nameplate data at 30 kW, 5.07 m³/min, and 7 bar.g.",
    },
    {
      icon: "shield",
      title: "Turnkey Integration",
      description:
        "Deploys smoothly alongside vertical receiver tanks, refrigerated dryers, and inline filters.",
    },
    {
      icon: "wrench",
      title: "24/7 Local Service",
      description:
        "Backed by responsive diagnostics, preventive maintenance, and spare parts support in Vanagaram, Chennai.",
    },
  ],
  specTable: {
    headers: [
      "Model",
      "Power (kW)",
      "Pressure (bar g)",
      "Flow (CFM)",
      "Min Speed Flow (CFM)",
      "Noise (+/-3 dBA)",
      "Weight (kg)",
      "Air Outlet (BSP)",
      "Dimensions L×B×H (mm)",
    ],
    rows: [
      ["SL 5V", "5", "7 / 8 / 9.5", "23 / 22 / 20", "9 / 9 / 8", "65", "200", "G ¾\"", "875 × 650 × 760"],
      ["SL 7V", "7", "7 / 8 / 9.5 / 12.5", "40 / 38 / 27 / 24", "16 / 15 / 11 / 10", "65", "240", "G ¾\"", "875 × 650 × 760"],
      ["SL 11V", "11", "7 / 8 / 9.5 / 12.5", "68 / 64 / 55 / 43", "27 / 27 / 21 / 17", "74", "365", "G 1\"", "1170 × 775 × 965"],
      ["SL 15V", "15", "7 / 8 / 9.5 / 12.5", "85 / 80 / 68 / 58", "32 / 30 / 22 / 18", "74", "385", "G 1\"", "1170 × 775 × 965"],
      ["SL 18V", "18", "7 / 8 / 9.5 / 12.5", "111 / 104 / 91 / 65", "40 / 36 / 33 / 27", "76", "395", "G 1\"", "1170 × 775 × 965"],
      ["SL 22V", "22", "7 / 8 / 9.5 / 12.5", "130 / 127 / 104 / 83", "48 / 45 / 42 / 32", "76", "415", "G 1\"", "1170 × 775 × 965"],
      ["SL 30V", "30", "7 / 8 / 9.5 / 12.5", "179 / 163 / 141 / 125", "69 / 62 / 55 / 49", "76", "590", "G 1–1¼\"", "1500 × 950 × 1200"],
      ["SL 37V", "37", "7 / 8 / 9.5 / 12.5", "230 / 222 / 187 / 154", "90 / 85 / 75 / 62", "76", "665", "G 1–1¼\"", "1500 × 950 × 1200"],
      ["SL 45V", "45", "7 / 8 / 9.5 / 12.5", "280 / 265 / 234 / 185", "112 / 109 / 75 / 62", "76", "830", "G 1–1¼\"", "1500 × 950 × 1200"],
    ],
  },
  applications: [
    {
      title: "Multi-Shift Manufacturing",
      description: "Production plants where active machine count shifts during the day.",
    },
    {
      title: "Automotive & Components",
      description: "Variable air demand across machining, pressing, and assembly lines.",
    },
    {
      title: "Textile & Packaging",
      description: "Consistent system pressure supporting variable line speeds.",
    },
    {
      title: "Plant Expansions",
      description: "Scalable central air rooms combining compressor, tank, and dryer.",
    },
  ],
  modelSlugs: ["sl-30-7v-screw-compressor", "complete-industrial-air-system"],
  supportingSlugs: [
    "vertical-air-receiver-tank",
    "refrigerated-compressed-air-dryer",
    "inline-compressed-air-filter",
  ],
  brochureCategory: "Screw Air Compressors",
  faqs: [
    {
      question: "How is a variable-speed compressor different from fixed-speed?",
      answer:
        "Fixed-speed units run at a constant motor speed and suit steady air demand. Variable-speed units adjust motor speed to match changing air demand across shifts.",
    },
    {
      question: "What specifications are confirmed for the SL 30 7V unit?",
      answer:
        "From the actual machine nameplate photo, the SL 30 7V features a 30 kW motor, 5.07 m³/min capacity, 7 bar.g rated pressure, and 2026 manufacturing year.",
    },
    {
      question: "Can RDR Air Solutions handle installation and maintenance?",
      answer:
        "Yes. We support complete plant installations combining screw compressors, vertical receiver tanks, and air dryers, along with 24/7 piston and screw compressor servicing in Chennai.",
    },
  ],
};

export default function VariableSpeedCompressorsPage() {
  return (
    <>
      <JsonLd
        id="schema-breadcrumb-variable-speed"
        data={breadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "Products", href: "/products/" },
          { name: data.title, href: "/products/variable-speed-compressors/" },
        ])}
      />
      <ProductCategoryTemplate data={data} />
    </>
  );
}
