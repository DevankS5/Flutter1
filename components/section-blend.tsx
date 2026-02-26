/**
 * SectionBlend — gradient overlay used to blend the bottom edge of one
 * section into the background colour of the following section.
 *
 * Usage:
 *   <SectionBlend from="#FAFBFE" to="#0F172A" />   // white → dark
 *   <SectionBlend from="#0F172A" to="#FAFBFE" />   // dark → white
 *
 * Place the component as the last child inside the "outgoing" section so it
 * sits on top of the section's content and smoothly blends into the next.
 */

interface SectionBlendProps {
  /** Starting colour of the gradient (top) */
  from?: string;
  /** Ending colour of the gradient (bottom) */
  to?: string;
  /** Height of the blend area — default 80px */
  height?: number | string;
  /** Extra Tailwind / inline className */
  className?: string;
}

export function SectionBlend({
  from = "transparent",
  to = "#FAFBFE",
  height = 80,
  className = "",
}: SectionBlendProps) {
  const h = typeof height === "number" ? `${height}px` : height;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute bottom-0 left-0 right-0 z-10 ${className}`}
      style={{
        height: h,
        background: `linear-gradient(to bottom, ${from}, ${to})`,
      }}
    />
  );
}
