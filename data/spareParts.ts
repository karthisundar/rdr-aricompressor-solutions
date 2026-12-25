export interface SparePartCategory {
  id: string;
  name: string;
  description: string;
  image: string;
  imageAlt: string;
  imageFit?: "contain" | "cover";
  items: string[];
}

export const sparePartCategories: SparePartCategory[] = [
  {
    id: "screw-compressor-parts",
    name: "Screw Compressor Parts",
    description:
      "Essential internal components and wear parts for rotary screw air compressors, supported with local inspection and replacement service.",
    image: "/images/spare-parts-support/internal-separator-assembly.jpeg",
    imageAlt: "Internal oil separator tank and filter assembly inside a screw compressor",
    imageFit: "cover",
    items: [
      "Solenoid & unloader valves",
      "Minimum pressure & thermal valves",
      "Intake & discharge hoses",
      "Sensors & pressure switches",
    ],
  },
  {
    id: "piston-compressor-parts",
    name: "Piston Compressor Parts",
    description:
      "Replacement components and maintenance spares to keep reciprocating piston air compressors delivering dependable air pressure.",
    image: "/images/services/compressor-drive-motor.jpeg",
    imageAlt: "Compressor electric motor and enclosure components",
    imageFit: "cover",
    items: [
      "Valve plates & reed valves",
      "Piston rings & gaskets",
      "Check valves & safety valves",
      "Belts, pulleys & pressure gauges",
    ],
  },
  {
    id: "air-filters",
    name: "Air Filters",
    description:
      "Intake air filters and inline compressed air filtration elements designed to keep dust and particulates out of your system.",
    image: "/images/air-filters/inline-air-filter.jpeg",
    imageAlt: "Inline compressed air filter housing with gauge",
    imageFit: "contain",
    items: [
      "Compressor intake air filters",
      "Inline particulate & coalescing elements",
      "Differential pressure indicators",
      "Filter drain components",
    ],
  },
  {
    id: "oil-filters",
    name: "Oil Filters",
    description:
      "Spin-on oil filters supporting clean lubricant circulation to protect airend bearings and internal moving parts.",
    image: "/images/spare-parts/internal-separator-assembly.jpeg",
    imageAlt: "Internal spin-on oil filter and separator tank inside screw compressor",
    imageFit: "cover",
    items: [
      "Spin-on compressor oil filters",
      "Sealing gaskets & O-rings",
      "Oil sampling & drain fittings",
    ],
  },
  {
    id: "separator-elements",
    name: "Separator Elements",
    description:
      "Air-oil separator elements engineered to minimize oil carryover and maintain clean, reliable downstream compressed air.",
    image: "/images/spare-parts/internal-separator-assembly.jpeg",
    imageAlt: "Oil separator tank assembly",
    imageFit: "cover",
    items: [
      "Spin-on & cartridge separator elements",
      "Separator tank gaskets",
      "Scavenge line fittings",
    ],
  },
  {
    id: "service-kits",
    name: "Compressor Service Kits",
    description:
      "Planned maintenance kits grouping filters, gaskets, and consumables for smooth scheduled servicing.",
    image: "/images/screw-compressors/sl-22-base-mounted.jpeg",
    imageAlt: "Base-mounted industrial screw compressor",
    imageFit: "contain",
    items: [
      "Routine filter change kits",
      "Valve overhaul kits",
      "Seal & gasket maintenance sets",
    ],
  },
  {
    id: "accessories",
    name: "Compressor Accessories",
    description:
      "Supporting compressed air line accessories for safe operation, moisture drainage, and pressure monitoring.",
    image: "/images/receiver-tanks/vertical-air-receiver-tank.jpeg",
    imageAlt: "Vertical industrial air receiver tank",
    imageFit: "contain",
    items: [
      "Manual & automatic condensate drains",
      "Analog pressure gauges & ball valves",
      "Air receiver safety valves",
      "Flexible discharge hoses & couplings",
    ],
  },
  {
    id: "other-spare-parts",
    name: "Other Spare Parts",
    description:
      "Need a specific compressor component or oil grade? Share your machine model on WhatsApp and our team will assist.",
    image: "/images/air-dryers/refrigerated-air-dryer.jpeg",
    imageAlt: "Industrial refrigerated air dryer",
    imageFit: "contain",
    items: [
      "Compressor lubricants & coolants",
      "Air dryer drain & control parts",
      "Cabinet latches & intake panel filters",
    ],
  },
];
