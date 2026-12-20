import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { JsonLd } from "@/components/common/JsonLd";
import { breadcrumbSchema } from "@/lib/structured-data";
import {
  ProductCategoryTemplate,
  type ProductCategoryPageData,
} from "@/components/products/ProductCategoryTemplate";

export const metadata: Metadata = buildMetadata({
  path: "/products/fixed-speed-compressors/",
  title: "Fixed-Speed Screw Air Compressors | RDR Air Solutions Chennai",
  description:
    "Industrial fixed-speed rotary screw air compressors in tank-mounted and base-mounted configurations with 24/7 service support in Vanagaram, Chennai.",
});

const data: ProductCategoryPageData = {
  slug: "fixed-speed-compressors",
  eyebrow: "Screw Air Compressors",
  title: "Fixed-Speed Screw Compressors",
  subtitle: "Reliable Compressed Air. Built for Industrial Work.",
  description:
    "Fixed-speed rotary screw compressors are suited for manufacturing plants and workshops with steady, predictable air demand. Available in compact tank-mounted packages with integrated dryers as well as base-mounted cabinets.",
  heroImage: "/images/screw-compressors/sl-7-tank-mounted.jpeg",
  heroImageAlt: "SL 7 tank-mounted fixed-speed rotary screw air compressor with dryer",
  heroImageFit: "contain",
  heroStats: [
    { value: "5–45 kW", label: "Power Range" },
    { value: "7–12.5 bar", label: "Pressure Range" },
    { value: "Base / Tank", label: "Mounting Options" },
  ],
  crossSell: {
    title: "Considering Variable Air Demand?",
    description:
      "Variable-speed screw compressors adjust output to match shifting plant loads and multi-shift operations.",
    ctaLabel: "Explore Variable Systems",
    ctaHref: "/products/variable-speed-compressors/",
    image: "/images/screw-compressors/sl-22-base-mounted.jpeg",
    imageAlt: "Industrial rotary screw air compressor",
  },
  highlights: [
    "Tank-mounted and base-mounted configurations available",
    "Front digital controller with emergency stop protection",
    "Lockable access doors for straightforward routine servicing",
    "Backed by 24/7 piston and screw compressor service support",
  ],
  introTitle: "Steady Continuous-Duty Compressed Air",
  introParagraphs: [
    "Fixed-speed rotary screw air compressors operate at a constant motor speed to deliver a consistent volume of compressed air. Using twin meshing helical rotors inside a compact enclosure, they are built for continuous everyday operation where air demand stays relatively steady across shifts.",
    "Depending on your available floor space and air quality requirements, RDR Air Solutions helps you choose between an all-in-one tank-mounted unit with integrated refrigerated dryer or a base-mounted cabinet paired with a separate vertical air receiver tank and downstream filtration.",
  ],
  introPoints: [
    "Well suited for steady, continuous production loads",
    "Straightforward mechanical design simplifies preventive servicing",
    "Compact tank-mounted footprint reduces piping and floor space",
    "Supported locally from Vanagaram, Chennai with 24/7 service",
  ],
  benefits: [
    {
      icon: "shield",
      title: "Consistent Air Delivery",
      description:
        "Built for steady, continuous compressed air supply across regular industrial shifts.",
    },
    {
      icon: "wrench",
      title: "Simple Maintenance",
      description:
        "Straightforward mechanical layout with accessible filters, oil separator, and drive components.",
    },
    {
      icon: "gauge",
      title: "Flexible Installation",
      description:
        "Choose space-saving tank-mounted units with dryers or base-mounted cabinets with external storage.",
    },
    {
      icon: "zap",
      title: "Local Chennai Support",
      description:
        "Installation guidance, preventive maintenance, and spare parts support from Vanagaram, Chennai.",
    },
  ],
  specTable: {
    headers: [
      "Model",
      "Power (kW)",
      "Pressure (bar g)",
      "Flow (CFM)",
      "Noise (+/-3 dBA)",
      "Weight (kg)",
      "Air Outlet (BSP)",
      "Dimensions L×B×H (mm)",
    ],
    rows: [
      ["SL 5", "5", "7 / 8 / 9.5", "23 / 22 / 20", "65", "200", "G ¾\"", "875 × 650 × 760"],
      ["SL 7", "7", "7 / 8 / 9.5 / 12.5", "40 / 38 / 27 / 24", "65", "240", "G ¾\"", "875 × 650 × 760"],
      ["SL 11", "11", "7 / 8 / 9.5 / 12.5", "68 / 64 / 55 / 43", "74", "365", "G 1\"", "1170 × 775 × 965"],
      ["SL 15", "15", "7 / 8 / 9.5 / 12.5", "85 / 80 / 68 / 58", "74", "385", "G 1\"", "1170 × 775 × 965"],
      ["SL 18", "18", "7 / 8 / 9.5 / 12.5", "111 / 104 / 91 / 65", "76", "395", "G 1\"", "1170 × 775 × 965"],
      ["SL 22", "22", "7 / 8 / 9.5 / 12.5", "130 / 127 / 104 / 83", "76", "415", "G 1\"", "1170 × 775 × 965"],
      ["SL 30", "30", "7 / 8 / 9.5 / 12.5", "179 / 163 / 141 / 125", "76", "590", "G 1–1¼\"", "1500 × 950 × 1200"],
      ["SL 37", "37", "7 / 8 / 9.5 / 12.5", "230 / 222 / 187 / 154", "76", "670", "G 1–1¼\"", "1500 × 950 × 1200"],
      ["SL 45", "45", "7 / 8 / 9.5 / 12.5", "280 / 265 / 234 / 185", "76", "830", "G 1–1¼\"", "1500 × 950 × 1200"],
    ],
  },
  specificationsNote:
    "Contact RDR Air Solutions with your required pressure rating and airflow demand for verified fixed-speed model specifications.",
  applications: [
    {
      title: "General Engineering",
      description: "Steady shop air for pneumatic tools, fixtures, and machining centers.",
    },
    {
      title: "Manufacturing Plants",
      description: "Continuous air supply for assembly lines, actuators, and automation.",
    },
    {
      title: "Automotive Workshops",
      description: "Dependable airflow for service bays, impact tools, and component units.",
    },
    {
      title: "Fabrication & Packaging",
      description: "Consistent pressure for cutting, finishing, clamping, and packaging lines.",
    },
  ],
  modelSlugs: [
    "sl-7-tank-mounted-screw-compressor",
    "sl-22-base-mounted-screw-compressor",
  ],
  supportingSlugs: [
    "refrigerated-compressed-air-dryer",
    "inline-compressed-air-filter",
    "vertical-air-receiver-tank",
  ],
  brochureCategory: "Screw Air Compressors",
  faqs: [
    {
      question: "When should I choose a fixed-speed screw compressor?",
      answer:
        "Fixed-speed screw compressors are a practical fit when your facility operates near steady compressed air demand for most of the shift.",
    },
    {
      question: "Should I pick a tank-mounted or base-mounted unit?",
      answer:
        "Tank-mounted packages combine the compressor, receiver tank, and often an air dryer on one compact footprint for smaller workshops. Base-mounted units pair with separate vertical receiver tanks and dryers for larger plant rooms.",
    },
    {
      question: "Do you provide service and spare parts for screw compressors?",
      answer:
        "Yes. RDR Air Solutions provides 24/7 piston and screw compressor service support, preventive maintenance, and replacement filters, separators, and consumables in Chennai.",
    },
  ],
};

export default function FixedSpeedCompressorsPage() {
  return (
    <>
      <JsonLd
        id="schema-breadcrumb-fixed-speed"
        data={breadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "Products", href: "/products/" },
          { name: data.title, href: "/products/fixed-speed-compressors/" },
        ])}
      />
      <ProductCategoryTemplate data={data} />
    </>
  );
}
