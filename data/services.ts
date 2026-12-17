import {
  Wrench,
  ClipboardCheck,
  Hammer,
  CalendarClock,
  Package,
  Truck,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  slug: string;
  name: string;
  description: string;
  icon: LucideIcon;
};

export const services: Service[] = [
  {
    slug: "compressor-installation",
    name: "Compressor Installation",
    description:
      "Site assessment, positioning, piping and commissioning of new compressor systems, done right the first time.",
    icon: Hammer,
  },
  {
    slug: "compressor-servicing",
    name: "Compressor Servicing",
    description:
      "Scheduled and on-call servicing for all major compressor types, keeping performance where your production needs it.",
    icon: Wrench,
  },
  {
    slug: "preventive-maintenance",
    name: "Preventive Maintenance",
    description:
      "Planned maintenance programmes that catch wear early, reduce breakdown risk and extend equipment life.",
    icon: ClipboardCheck,
  },
  {
    slug: "compressor-repair",
    name: "Compressor Repair",
    description:
      "Responsive diagnosis and repair of compressor faults and air-leak problems to minimise costly downtime.",
    icon: CalendarClock,
  },
  {
    slug: "compressor-rental",
    name: "Compressor Rental",
    description:
      "Short-term and long-term compressor rentals for peak demand, breakdown cover, projects and standby duty.",
    icon: Truck,
  },
  {
    slug: "spare-parts-supply",
    name: "Spare Parts Supply",
    description:
      "Genuine and compatible spares — filters, separators, oils, valves and kits — supplied quickly when you need them.",
    icon: Package,
  },
];
