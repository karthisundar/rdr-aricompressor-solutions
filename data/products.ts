export interface ProductSpecification {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: string;
  categorySlug: string;
  shortDescription: string;
  description: string;
  image: string;
  imageAlt: string;
  gallery?: { src: string; alt: string }[];
  imageFit?: "contain" | "cover";
  features?: string[];
  benefits?: string[];
  applications?: string[];
  specifications?: ProductSpecification[];
  relatedProducts?: string[];
  featured?: boolean;
}

export interface ProductCategory {
  slug: string;
  name: string;
  shortDescription: string;
  image?: string;
  imageAlt: string;
  imageFit?: "contain" | "cover";
  href?: string;
}

export const productCategories: ProductCategory[] = [
  {
    slug: "fixed-speed-screw-air-compressors",
    name: "Fixed Speed Screw Air Compressors",
    shortDescription:
      "Steady, continuous-duty tank-mounted and base-mounted rotary screw compressors built for everyday industrial work.",
    image: "/images/screw-compressors/sl-7-tank-mounted.jpeg",
    imageAlt: "Fixed speed tank-mounted screw air compressor with integrated dryer",
    imageFit: "contain",
    href: "/products/fixed-speed-compressors/",
  },
  {
    slug: "variable-speed-screw-compressors",
    name: "Variable Speed Screw Compressors",
    shortDescription:
      "Adaptive rotary screw compressors suited for plants with fluctuating air demand across shifts.",
    image: "/images/screw-compressors/sl-22-base-mounted.jpeg",
    imageAlt: "Base-mounted rotary screw air compressor",
    imageFit: "contain",
    href: "/products/variable-speed-compressors/",
  },
  {
    slug: "piston-air-compressors",
    name: "Piston Air Compressors",
    shortDescription:
      "Dependable reciprocating piston air compressors suited for workshops, garages, and intermittent high-pressure duties.",
    image: "/images/piston-compressors/piston-air-compressor.jpeg",
    imageAlt: "Horizontal tank-mounted reciprocating piston air compressor",
    imageFit: "cover",
    href: "/products/piston-air-compressors/",
  },
  {
    slug: "high-pressure-air-compressors",
    name: "High Pressure Air Compressors",
    shortDescription:
      "Compressed air solutions tailored for elevated working pressure requirements. Contact us for configuration guidance.",
    imageAlt: "High pressure air compressor — contact for details",
    href: "/contact/",
  },
  {
    slug: "air-pipeline-systems",
    name: "Air Pipeline Systems",
    shortDescription:
      "Complete plant compressed air installation and header piping integrating compressors, receiver tanks, and dryers.",
    image: "/images/hero/complete-system-installation.jpeg",
    imageAlt: "Complete industrial air pipeline and compressor room installation",
    imageFit: "cover",
    href: "/products/complete-industrial-air-system/",
  },
  {
    slug: "air-dryers",
    name: "Air Dryers",
    shortDescription:
      "Refrigerated compressed air dryers designed to remove moisture and protect downstream tools and pneumatic lines.",
    image: "/images/air-dryers/refrigerated-air-dryer.jpeg",
    imageAlt: "Industrial refrigerated compressed air dryer",
    imageFit: "contain",
    href: "/products/refrigerated-compressed-air-dryer/",
  },
  {
    slug: "air-filters",
    name: "Air Filters",
    shortDescription:
      "Inline compressed air filtration housings with differential pressure indicators for cleaner industrial air.",
    image: "/images/air-filters/inline-air-filter.jpeg",
    imageAlt: "Inline compressed air filter with differential pressure gauge",
    imageFit: "contain",
    href: "/products/inline-compressed-air-filter/",
  },
  {
    slug: "air-receiver-tanks",
    name: "Air Receiver Tanks",
    shortDescription:
      "Heavy-duty vertical air receiver tanks engineered to stabilise system pressure and buffer peak demand.",
    image: "/images/receiver-tanks/vertical-air-receiver-tank.jpeg",
    imageAlt: "Vertical industrial air receiver tank",
    imageFit: "contain",
    href: "/products/vertical-air-receiver-tank/",
  },
  {
    slug: "compressor-accessories-and-spares",
    name: "Compressor Accessories & Spares",
    shortDescription:
      "Filter elements, oil separators, service kits, drains, valves, and maintenance consumables for reliable operation.",
    image: "/images/spare-parts-support/internal-separator-assembly.jpeg",
    imageAlt: "Internal oil separator tank and filter assembly inside a screw compressor",
    imageFit: "cover",
    href: "/spare-parts/",
  },
  {
    slug: "pneumatic-accessories",
    name: "Pneumatic Accessories",
    shortDescription:
      "Pneumatic line accessories and fittings supporting industrial air distribution. Enquire on WhatsApp for availability.",
    imageAlt: "Pneumatic accessories — enquire for details",
    href: "/contact/",
  },
  {
    slug: "hydraulic-hoses-with-fittings",
    name: "Hydraulic Hoses with Fittings",
    shortDescription:
      "Industrial hoses and fittings support for demanding workshop and plant applications. Contact our team for details.",
    imageAlt: "Hydraulic hoses with fittings — enquire for details",
    href: "/contact/",
  },
];

export const products: Product[] = [
  {
    id: "sl-7-tank-mounted",
    slug: "sl-7-tank-mounted-screw-compressor",
    name: "SL 7 Tank-Mounted Screw Compressor with Dryer",
    category: "Screw Air Compressors",
    categorySlug: "screw-air-compressors",
    shortDescription:
      "Compact tank-mounted rotary screw compressor packaged with an integrated air dryer for space-saving industrial installations.",
    description:
      "An all-in-one compressed air package combining a rotary screw compressor enclosure, horizontal air receiver tank with pressure gauge and drain valve, and an integrated refrigerated air dryer on a single skid footprint. Ideal for workshops, fabrication units, and light-to-medium manufacturing facilities requiring clean, dry compressed air with minimal floor space.",
    image: "/images/screw-compressors/sl-7-tank-mounted.jpeg",
    imageAlt: "SL 7 tank-mounted screw air compressor with integrated refrigerated air dryer",
    imageFit: "contain",
    gallery: [
      {
        src: "/images/screw-compressors/sl-7-tank-mounted.jpeg",
        alt: "SL 7 tank-mounted screw compressor with integrated dryer",
      },
      {
        src: "/images/screw-compressors/sl-7-multi-angle.jpeg",
        alt: "SL 7 tank-mounted screw compressor multi-angle studio view",
      },
      {
        src: "/images/spare-parts-support/internal-separator-assembly.jpeg",
        alt: "Internal separator and filtration assembly view",
      },
    ],
    features: [
      "Integrated compressor, receiver tank, and air dryer on a compact skid",
      "Digital microprocessor controller with emergency stop button",
      "Factory-mounted pressure gauge and brass manual condensate drain",
      "Ventilated acoustic enclosure designed for easy service access",
    ],
    benefits: [
      "Reduces floor space and external interconnecting piping costs",
      "Quick installation and commissioning for fast startup",
      "Supports clean, dry air delivery to pneumatic equipment",
    ],
    applications: [
      "General engineering workshops",
      "Automotive service and component units",
      "Packaging and fabrication floors",
    ],
    relatedProducts: [
      "sl-22-base-mounted-screw-compressor",
      "sl-30-7v-screw-compressor",
      "refrigerated-compressed-air-dryer",
    ],
    featured: true,
  },
  {
    id: "sl-22-base-mounted",
    slug: "sl-22-base-mounted-screw-compressor",
    name: "SL 22 Base-Mounted Screw Air Compressor",
    category: "Screw Air Compressors",
    categorySlug: "screw-air-compressors",
    shortDescription:
      "Heavy-duty base-mounted rotary screw air compressor with enclosed low-noise cabinet and digital control panel.",
    description:
      "A robust base-mounted industrial screw compressor designed for steady continuous-duty operation in manufacturing plants. Featuring hinged service access panels, integrated ventilation louvers, and a front-mounted digital controller with emergency stop protection, the SL 22 pairs seamlessly with vertical air receiver tanks and downstream air dryers.",
    image: "/images/screw-compressors/sl-22-base-mounted.jpeg",
    imageAlt: "SL 22 base-mounted rotary screw air compressor studio view",
    imageFit: "contain",
    gallery: [
      {
        src: "/images/screw-compressors/sl-22-base-mounted.jpeg",
        alt: "SL 22 base-mounted screw compressor front angle",
      },
      {
        src: "/images/spare-parts-support/compressor-drive-motor.jpeg",
        alt: "Electric drive motor inside compressor enclosure",
      },
      {
        src: "/images/spare-parts-support/internal-separator-assembly.jpeg",
        alt: "Internal oil separator tank and piping assembly",
      },
    ],
    features: [
      "Sturdy base-mounted steel enclosure for continuous industrial duty",
      "Front digital control panel with status indicators and emergency stop",
      "Lockable service doors for quick inspection and routine maintenance",
      "Designed to pair with external air receivers and refrigerated dryers",
    ],
    benefits: [
      "Consistent compressed air supply for demanding production lines",
      "Simplified access to internal filters, oil separator, and motor",
      "Scalable air system architecture with external storage and treatment",
    ],
    applications: [
      "Manufacturing plants",
      "Textile and spinning units",
      "Automotive component machining",
      "General engineering facilities",
    ],
    relatedProducts: [
      "sl-30-7v-screw-compressor",
      "vertical-air-receiver-tank",
      "inline-compressed-air-filter",
    ],
    featured: true,
  },
  {
    id: "sl-30-7v",
    slug: "sl-30-7v-screw-compressor",
    name: "SL 30 7V Screw Air Compressor (30 kW)",
    category: "Screw Air Compressors",
    categorySlug: "screw-air-compressors",
    shortDescription:
      "30 kW industrial rotary screw compressor rated at 7 bar.g and 5.07 m³/min capacity, shown in real plant installation.",
    description:
      "The SL 30 7V is a high-capacity industrial rotary screw compressor engineered for demanding plant air networks. Verified nameplate data confirms a 30 kW drive motor delivering 5.07 m³/min at a rated pressure of 7 bar.g. RDR Air Solutions supports supply, site installation, piping integration, commissioning, and ongoing 24/7 maintenance support.",
    image: "/images/screw-compressors/sl-30-site-angle.jpeg",
    imageAlt: "SL 30 rotary screw air compressor installed on concrete plinth at client site",
    imageFit: "cover",
    gallery: [
      {
        src: "/images/screw-compressors/sl-30-site-angle.jpeg",
        alt: "SL 30 screw compressor installed on site — angled view",
      },
      {
        src: "/images/screw-compressors/sl-30-site-front.jpeg",
        alt: "SL 30 screw compressor installed on site — front view",
      },
      {
        src: "/images/screw-compressors/sl-30-nameplate.jpeg",
        alt: "SL 30 7V verified nameplate showing 30 kW, 5.07 m³/min, 7 bar.g",
      },
      {
        src: "/images/hero/complete-system-installation.jpeg",
        alt: "Complete SL 30 compressed air installation with vertical tank and dryer",
      },
    ],
    specifications: [
      { label: "Model", value: "SL 30 7 V" },
      { label: "Motor Power", value: "30 kW" },
      { label: "Capacity", value: "5.07 m³/min" },
      { label: "Rated Pressure", value: "7 bar.g" },
      { label: "Manufacturing Year", value: "2026" },
    ],
    features: [
      "Verified 30 kW motor and 5.07 m³/min output at 7 bar.g",
      "Base-mounted industrial cabinet with front access and ventilation louvers",
      "Digital controller and emergency stop for safe daily operation",
      "Complete turnkey installation compatibility with receiver tank and dryer",
    ],
    benefits: [
      "Dependable high-volume air delivery for continuous multi-shift plants",
      "Backed by 24/7 piston and screw compressor service support in Chennai",
      "Proven on-site installation capability by RDR Air Solutions",
    ],
    applications: [
      "Heavy manufacturing facilities",
      "Fabrication and assembly plants",
      "Automotive and general engineering",
      "Packaging and process industries",
    ],
    relatedProducts: [
      "complete-industrial-air-system",
      "vertical-air-receiver-tank",
      "refrigerated-compressed-air-dryer",
    ],
    featured: true,
  },
  {
    id: "complete-industrial-air-system",
    slug: "complete-industrial-air-system",
    name: "Complete Industrial Compressed Air System",
    category: "Industrial Air Compressors",
    categorySlug: "industrial-air-compressors",
    shortDescription:
      "Turnkey plant installation combining a rotary screw compressor, vertical air receiver tank, and refrigerated air dryer.",
    description:
      "A fully integrated industrial compressed air station demonstrating real on-site deployment by our team: a 30 kW screw compressor paired with a vertical air receiver tank for pressure stabilization and a dedicated air dryer to remove moisture before entering the plant distribution header.",
    image: "/images/hero/complete-system-installation.jpeg",
    imageAlt: "Complete compressed air system with SL 30 compressor, vertical receiver tank, and air dryer",
    imageFit: "cover",
    gallery: [
      {
        src: "/images/hero/complete-system-installation.jpeg",
        alt: "Complete compressed air installation",
      },
      {
        src: "/images/screw-compressors/sl-30-site-front.jpeg",
        alt: "SL 30 compressor unit",
      },
      {
        src: "/images/receiver-tanks/vertical-air-receiver-tank.jpeg",
        alt: "Vertical air receiver tank",
      },
      {
        src: "/images/air-dryers/refrigerated-air-dryer.jpeg",
        alt: "Refrigerated air dryer",
      },
    ],
    features: [
      "Matched compressor, receiver tank, and air dryer configuration",
      "Clean concrete-plinth layout designed for maintenance clearance",
      "Piping and valve integration tailored to facility air demand",
    ],
    benefits: [
      "Single-point responsibility for equipment, installation, and service",
      "Stable system pressure and dry air throughout the factory floor",
      "Ongoing preventive maintenance and spare parts support in Chennai",
    ],
    applications: [
      "New factory utilities setup",
      "Plant expansion and capacity upgrades",
      "Compressor room modernization",
    ],
    relatedProducts: [
      "sl-30-7v-screw-compressor",
      "vertical-air-receiver-tank",
      "refrigerated-compressed-air-dryer",
    ],
    featured: true,
  },
  {
    id: "refrigerated-air-dryer",
    slug: "refrigerated-compressed-air-dryer",
    name: "Refrigerated Compressed Air Dryer",
    category: "Air Dryers",
    categorySlug: "air-dryers",
    shortDescription:
      "Enclosed industrial air dryer engineered to remove moisture from compressed air lines and safeguard equipment.",
    description:
      "A vertical-cabinet refrigerated compressed air dryer featuring a digital temperature/status display, emergency stop control, front intake ventilation louvers, and side condensate discharge valve. Essential for preventing water condensation, rust, and pneumatic valve malfunctions downstream.",
    image: "/images/air-dryers/refrigerated-air-dryer.jpeg",
    imageAlt: "Industrial refrigerated compressed air dryer front view",
    imageFit: "contain",
    features: [
      "Compact vertical footprint saves valuable compressor room space",
      "Digital monitoring display and safety emergency stop switch",
      "Accessible side condensate drain valve for routine upkeep",
      "Durable powder-coated steel cabinet for industrial environments",
    ],
    benefits: [
      "Reduces moisture-related damage in tools, cylinders, and pipelines",
      "Improves product quality in painting, packaging, and processing",
      "Easy inspection and servicing alongside your compressor schedule",
    ],
    applications: [
      "CNC and precision machining",
      "Paint booths and surface finishing",
      "Food handling and packaging lines",
      "General plant compressed air networks",
    ],
    relatedProducts: [
      "inline-compressed-air-filter",
      "vertical-air-receiver-tank",
      "sl-22-base-mounted-screw-compressor",
    ],
    featured: true,
  },
  {
    id: "inline-air-filter",
    slug: "inline-compressed-air-filter",
    name: "Inline Compressed Air Filter",
    category: "Air Filters",
    categorySlug: "air-filters",
    shortDescription:
      "Industrial inline air filtration housing with integrated differential pressure gauge and bottom drain port.",
    description:
      "Heavy-duty cast aluminum inline compressed air filter housing designed to remove particulates, oil aerosols, and condensate from compressed air lines. Equipped with an easy-read differential pressure indicator to monitor element clogging and a brass bottom drain connection for reliable maintenance.",
    image: "/images/air-filters/inline-air-filter.jpeg",
    imageAlt: "Inline compressed air filter housing with differential pressure indicator",
    imageFit: "contain",
    features: [
      "Robust industrial housing with threaded inline port connections",
      "Top-mounted differential pressure indicator for filter monitoring",
      "Bottom brass drain outlet for moisture discharge",
      "Serviceable element design for fast scheduled replacement",
    ],
    benefits: [
      "Helps protect downstream pneumatic valves, actuators, and instruments",
      "Visual gauge reminds operators when element replacement is due",
      "Supports efficient airflow with clean filtration media",
    ],
    applications: [
      "Compressor discharge filtration",
      "Pre-dryer and post-dryer air treatment",
      "Point-of-use protection for sensitive machinery",
    ],
    relatedProducts: [
      "refrigerated-compressed-air-dryer",
      "vertical-air-receiver-tank",
      "compressor-spare-parts-assembly",
    ],
    featured: true,
  },
  {
    id: "vertical-air-receiver-tank",
    slug: "vertical-air-receiver-tank",
    name: "Vertical Air Receiver Tank",
    category: "Air Receiver Tanks",
    categorySlug: "air-receiver-tanks",
    shortDescription:
      "Industrial vertical compressed air storage tank with inspection port, mounting legs, and flanged/threaded connections.",
    description:
      "A vertical steel air receiver tank designed to store compressed air, dampen pressure pulsations, assist with initial moisture separation, and minimize compressor load/unload cycling. Built on sturdy welded support legs with side inlet/outlet connections and an accessible inspection handhole.",
    image: "/images/receiver-tanks/vertical-air-receiver-tank.jpeg",
    imageAlt: "Vertical industrial air receiver tank studio view",
    imageFit: "contain",
    gallery: [
      {
        src: "/images/receiver-tanks/vertical-air-receiver-tank.jpeg",
        alt: "Vertical air receiver tank",
      },
      {
        src: "/images/hero/complete-system-installation.jpeg",
        alt: "Vertical receiver tank installed alongside SL 30 compressor and air dryer",
      },
    ],
    features: [
      "Space-saving vertical cylindrical pressure vessel design",
      "Sturdy welded support legs for stable floor mounting",
      "Front inspection port and dedicated inlet/outlet ports",
      "Industrial protective grey coating",
    ],
    benefits: [
      "Stabilises plant header pressure during peak air demand",
      "Reduces unnecessary compressor cycling and wear",
      "Provides effective buffer storage in industrial compressor rooms",
    ],
    applications: [
      "Industrial compressor rooms",
      "Multi-machine manufacturing plants",
      "Buffer storage ahead of air dryers and headers",
    ],
    relatedProducts: [
      "sl-22-base-mounted-screw-compressor",
      "sl-30-7v-screw-compressor",
      "refrigerated-compressed-air-dryer",
    ],
    featured: false,
  },
  {
    id: "piston-compressor-solutions",
    slug: "piston-air-compressors",
    name: "Piston (Reciprocating) Air Compressors",
    category: "Piston Air Compressors",
    categorySlug: "piston-air-compressors",
    shortDescription:
      "Rugged reciprocating piston compressors and 24/7 servicing support for workshops, garages, and industrial applications.",
    description:
      "RDR Air Solutions supplies and services dependable piston (reciprocating) air compressors tailored for workshops, garages, fabrication shops, and intermittent high-pressure industrial tasks. We also provide 24/7 repair, valve servicing, overhaul, and genuine spare parts support across Chennai.",
    image: "/images/piston-compressors/piston-air-compressor.jpeg",
    imageAlt: "Horizontal tank-mounted reciprocating piston air compressor",
    imageFit: "cover",
    features: [
      "Application-matched sizing guidance for single and multi-stage needs",
      "Backed by 24/7 piston compressor breakdown and repair support",
      "Spare parts and service kit availability for ongoing reliability",
    ],
    benefits: [
      "Cost-effective solution for intermittent compressed air usage",
      "Rapid local service support from Vanagaram, Chennai",
      "Practical maintenance planning to minimize downtime",
    ],
    applications: [
      "Automotive workshops and tyre bays",
      "Fabrication and welding shops",
      "General engineering and maintenance units",
    ],
    relatedProducts: [
      "sl-7-tank-mounted-screw-compressor",
      "compressor-spare-parts-assembly",
      "compressor-drive-motor-accessories",
    ],
    featured: false,
  },
  {
    id: "compressor-drive-motor-accessories",
    slug: "compressor-accessories-and-motors",
    name: "Compressor Accessories & Drive Components",
    category: "Compressor Accessories",
    categorySlug: "compressor-accessories",
    shortDescription:
      "Industrial drive components, piping, valves, drains, and control accessories for complete air compressor systems.",
    description:
      "Reliable compressed air performance depends on quality supporting components — from electric drive motors and intake filtration panels to piping, drains, valves, and control accessories. Contact our team for component inspection, replacement, and system upgrades.",
    image: "/images/services/compressor-drive-motor.jpeg",
    imageAlt: "Electric drive motor and intake filter frame inside a screw compressor",
    imageFit: "cover",
    features: [
      "Inspection and replacement guidance for drive motors and cooling fans",
      "Intake filter frames, valves, and piping accessories",
      "Support for safe compressed air system layout and upgrades",
    ],
    benefits: [
      "Protects core compressor investments from avoidable faults",
      "Streamlines sourcing through one local Chennai service partner",
    ],
    applications: [
      "Compressor room installations",
      "Scheduled overhauls and component replacements",
      "Air line expansions",
    ],
    relatedProducts: [
      "compressor-spare-parts-assembly",
      "inline-compressed-air-filter",
      "sl-22-base-mounted-screw-compressor",
    ],
    featured: false,
  },
  {
    id: "compressor-spare-parts-assembly",
    slug: "compressor-spare-parts-and-kits",
    name: "Oil Separator, Filter & Service Kit Assemblies",
    category: "Spare Parts",
    categorySlug: "spare-parts",
    shortDescription:
      "Replacement separator elements, spin-on oil filters, intake filters, and maintenance parts for rotary screw and piston compressors.",
    description:
      "Keep your industrial air compressors operating at peak efficiency with timely replacement of oil separators, oil filters, air intake filters, and preventive maintenance consumables. Share your compressor model or part requirement on WhatsApp for quick availability and pricing.",
    image: "/images/spare-parts/internal-separator-assembly.jpeg",
    imageAlt: "Internal oil separator tank, spin-on filter, and piping inside a screw compressor",
    imageFit: "cover",
    features: [
      "Separator tank and spin-on filter assemblies",
      "Air intake filters and routine service kits",
      "Guidance matched to your compressor model and duty cycle",
    ],
    benefits: [
      "Helps reduce oil carryover and maintain clean air output",
      "Supports planned preventive maintenance schedules",
      "Fast local coordination from Vanagaram, Chennai",
    ],
    applications: [
      "Routine preventive maintenance",
      "Breakdown spare replacement",
      "Annual maintenance support",
    ],
    relatedProducts: [
      "inline-air-filter",
      "sl-30-7v-screw-compressor",
      "sl-22-base-mounted-screw-compressor",
    ],
    featured: false,
  },
];

export const filterCategories = [
  "All Products",
  "Screw Air Compressors",
  "Piston Air Compressors",
  "Industrial Air Compressors",
  "Air Dryers",
  "Air Filters",
  "Air Receiver Tanks",
  "Compressor Accessories",
  "Spare Parts",
] as const;
