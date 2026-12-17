export type Industry = {
  slug: string;
  name: string;
  description: string;
  image: string;
  imageAlt: string;
};

export const industries: Industry[] = [
  {
    slug: "general-engineering",
    name: "General Engineering",
    description:
      "Machine tools, pneumatically driven equipment and workshop air for everyday engineering operations.",
    image:
      "https://images.pexels.com/photos/30335395/pexels-photo-30335395.jpeg?auto=compress&cs=tinysrgb&w=1200",
    imageAlt: "General engineering workshop with machinery and tools",
  },
  {
    slug: "manufacturing",
    name: "Manufacturing",
    description:
      "Reliable compressed air for continuous production lines, actuators and plant-wide pneumatic supply.",
    image:
      "https://images.pexels.com/photos/18920790/pexels-photo-18920790.jpeg?auto=compress&cs=tinysrgb&w=1200",
    imageAlt: "Interior of a busy manufacturing factory with large machinery",
  },
  {
    slug: "automotive-components",
    name: "Automotive Components",
    description:
      "Clean, stable air for moulding, machining, painting and assembly of precision automotive parts.",
    image:
      "https://images.pexels.com/photos/29181490/pexels-photo-29181490.jpeg?auto=compress&cs=tinysrgb&w=1200",
    imageAlt: "Technician working on automotive components in a workshop",
  },
  {
    slug: "fabrication",
    name: "Fabrication",
    description:
      "High-performance air for cutting, welding support, plasma and grinding across fabrication units.",
    image:
      "https://images.pexels.com/photos/37517098/pexels-photo-37517098.jpeg?auto=compress&cs=tinysrgb&w=1200",
    imageAlt: "Welder working on metal with sparks in an industrial setting",
  },
  {
    slug: "food-processing",
    name: "Food Processing",
    description:
      "Oil-conscious, filtered compressed air suited to food handling, packing and processing lines.",
    image:
      "https://images.pexels.com/photos/11679687/pexels-photo-11679687.jpeg?auto=compress&cs=tinysrgb&w=1200",
    imageAlt: "Workers managing food packaging in an industrial facility",
  },
  {
    slug: "textile-industries",
    name: "Textile Industries",
    description:
      "Consistent air supply for spinning, knitting, looms and other air-intensive textile machinery.",
    image:
      "https://images.pexels.com/photos/6525848/pexels-photo-6525848.jpeg?auto=compress&cs=tinysrgb&w=1200",
    imageAlt: "Worker operating machinery in a textile factory",
  },
  {
    slug: "plastics-and-packaging",
    name: "Plastics & Packaging",
    description:
      "High-pressure air for PET blowing, moulding, filling and packaging automation equipment.",
    image:
      "https://images.pexels.com/photos/18631424/pexels-photo-18631424.jpeg?auto=compress&cs=tinysrgb&w=1200",
    imageAlt: "Bottles moving along an automated packaging conveyor in a factory",
  },
  {
    slug: "other-industrial-applications",
    name: "Other Applications",
    description:
      "Construction, ceramics, rubber, pharma and many other industries that depend on compressed air every day.",
    image:
      "https://images.pexels.com/photos/7178310/pexels-photo-7178310.jpeg?auto=compress&cs=tinysrgb&w=1200",
    imageAlt: "Industrial plant with pipes and equipment against a cloudy sky",
  },
];
