import { cn } from "@/lib/utils/cn";

/**
 * Very subtle eight-point-star lattice, a nod to Moroccan zellige.
 * Decorative only: always rendered at low opacity and hidden from assistive tech.
 */
export function MoroccanPattern({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 h-full w-full", className)}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern id="dm-star" width="56" height="56" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="currentColor" strokeWidth="1">
            <rect x="16" y="16" width="24" height="24" />
            <rect x="16" y="16" width="24" height="24" transform="rotate(45 28 28)" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#dm-star)" />
    </svg>
  );
}
