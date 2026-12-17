export type Product = {
  slug: string;
  name: string;
  description: string;
  image: string;
  imageAlt: string;
};

export const products: Product[] = [
  {
    slug: "industrial-air-compressors",
    name: "Industrial Air Compressors",
    description:
      "Dependable compressed air systems for continuous industrial operation, sized and specified to match your plant's demand profile.",
    image:
      "https://images.pexels.com/photos/31257317/pexels-photo-31257317.jpeg?auto=compress&cs=tinysrgb&w=1200",
    imageAlt: "Industrial air compressor setup with tanks and pipes inside a plant",
  },
  {
    slug: "screw-air-compressors",
    name: "Screw Air Compressors",
    description:
      "Rotary screw compressors for energy-efficient, continuous-duty compressed air in manufacturing and process industries.",
    image:
      "https://images.pexels.com/photos/31352672/pexels-photo-31352672.jpeg?auto=compress&cs=tinysrgb&w=1200",
    imageAlt: "Row of industrial screw compressor machines on a factory floor",
  },
  {
    slug: "reciprocating-air-compressors",
    name: "Reciprocating Air Compressors",
    description:
      "Piston compressors suited to workshops, garages and intermittent-duty applications requiring dependable high-pressure air.",
    image:
      "https://images.pexels.com/photos/30335395/pexels-photo-30335395.jpeg?auto=compress&cs=tinysrgb&w=1200",
    imageAlt: "Reciprocating compressor equipment in an industrial workshop",
  },
  {
    slug: "air-treatment-equipment",
    name: "Air Treatment Equipment",
    description:
      "Dryers, filters and downstream treatment that help deliver clean, dry compressed air to your processes and instruments.",
    image:
      "https://images.pexels.com/photos/34221997/pexels-photo-34221997.jpeg?auto=compress&cs=tinysrgb&w=1200",
    imageAlt: "Modern industrial air treatment equipment in operation",
  },
  {
    slug: "air-receivers-and-filters",
    name: "Air Receivers and Filters",
    description:
      "Air receiver tanks and filtration sets that stabilise pressure, reduce cycling and protect your compressed air network.",
    image:
      "https://images.pexels.com/photos/2760286/pexels-photo-2760286.jpeg?auto=compress&cs=tinysrgb&w=1200",
    imageAlt: "Stainless steel air receiver tanks inside an industrial facility",
  },
  {
    slug: "compressor-accessories",
    name: "Compressor Accessories",
    description:
      "Line accessories, drains, piping and controls that complete a safe, efficient compressed air installation.",
    image:
      "https://images.pexels.com/photos/29226619/pexels-photo-29226619.jpeg?auto=compress&cs=tinysrgb&w=1200",
    imageAlt: "Technician adjusting a blue industrial valve and piping accessories",
  },
];
