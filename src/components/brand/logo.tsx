import { cn } from "@/lib/utils/cn";

/** Palm-and-date emblem. Pure SVG, scales with the surrounding text size. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      aria-hidden="true"
      className={cn("h-9 w-9 shrink-0", className)}
      fill="none"
    >
      <circle cx="20" cy="20" r="20" fill="#4f2f1b" />
      <circle cx="20" cy="20" r="18.2" stroke="#d4b068" strokeWidth="0.6" opacity="0.7" />
      <g stroke="#e3c887" strokeWidth="1.7" strokeLinecap="round">
        <path d="M20 31.5C19.6 27 20.4 22.5 20 18.5" />
        <path d="M20 18.5C15.5 13.5 10.5 13.2 7.5 16.2" />
        <path d="M20 18.5C16.4 12 12.4 9.8 9.2 10.6" />
        <path d="M20 18.5C24.5 13.5 29.5 13.2 32.5 16.2" />
        <path d="M20 18.5C23.6 12 27.6 9.8 30.8 10.6" />
        <path d="M20 18.5C20 13.5 20 10.5 20 8" />
      </g>
      <ellipse cx="17.6" cy="22.2" rx="1.3" ry="1.9" fill="#d4b068" />
      <ellipse cx="22.4" cy="22.2" rx="1.3" ry="1.9" fill="#d4b068" />
    </svg>
  );
}

export function Wordmark({ className, accentClassName = "text-gold-600" }: { className?: string; accentClassName?: string }) {
  return (
    <span data-brand className={cn("font-display text-lg font-semibold tracking-tight text-brand-900 sm:text-xl", className)} dir="ltr">
      Date<span className={accentClassName}>Market</span>
    </span>
  );
}
