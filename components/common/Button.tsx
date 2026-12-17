import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "outline" | "white" | "ghost";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  primary:
    "bg-brand text-white hover:bg-brand-dark shadow-sm hover:shadow-md",
  outline:
    "border border-heading/25 text-heading bg-surface hover:border-brand hover:text-brand",
  white:
    "bg-white text-navy hover:bg-lightbg shadow-sm",
  ghost:
    "border border-white/40 text-white hover:bg-white/10 backdrop-blur-sm",
};

const sizes: Record<Size, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-base",
};

type ButtonStyleProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  icon?: ReactNode;
};

type ButtonBase = ButtonStyleProps & {
  children: ReactNode;
};

type LinkButton = ButtonBase & { href: string; external?: boolean };
type ActionButton = ButtonBase & {
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
};

function classes({ variant = "primary", size = "md", className, icon }: ButtonStyleProps) {
  return [
    "inline-flex items-center justify-center gap-2 rounded-md font-semibold tracking-tight transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2",
    variants[variant],
    sizes[size],
    className ?? "",
  ].join(" ");
}

export function ButtonLink({
  href,
  external,
  variant,
  size,
  children,
  className,
  icon,
}: LinkButton) {
  const cls = classes({ variant, size, className, icon });
  if (external) {
    const isTel = href.startsWith("tel:");
    return (
      <a
        href={href}
        className={cls}
        {...(!isTel ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {icon}
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {icon}
      {children}
    </Link>
  );
}

export function ActionButton({
  onClick,
  type = "button",
  disabled,
  variant,
  size,
  children,
  className,
  icon,
}: ActionButton) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={[classes({ variant, size, className, icon }), disabled ? "opacity-60 cursor-not-allowed" : ""].join(" ")}
    >
      {icon}
      {children}
    </button>
  );
}
