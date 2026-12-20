export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  dark = true,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  dark?: boolean;
}) {
  const isLeft = align === "left";
  void dark;
  return (
    <div className={isLeft ? "max-w-2xl" : "mx-auto max-w-2xl text-center"}>
      {eyebrow && (
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F28C28]">
          {eyebrow}
        </p>
      )}
      <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#F5F7FA] sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base leading-relaxed text-[#A7B3C2]">
          {description}
        </p>
      )}
    </div>
  );
}
