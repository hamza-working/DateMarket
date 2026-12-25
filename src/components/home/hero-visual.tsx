import Image from "next/image";

interface HeroVisualProps {
  src: string;
  alt: string;
}

/** Hero picture: a large soft-cornered card with an offset green layer behind it (replaces the old arch + white frame). */
export function HeroVisual({ src, alt }: HeroVisualProps) {
  return (
    <div
      className="animate-fade-up relative mx-auto w-full max-w-[17rem] sm:max-w-md"
      style={{ animationDelay: "160ms" }}
    >
      <div
        className="absolute inset-0 translate-x-4 translate-y-4 rounded-[2.5rem] bg-palm-800/90 rtl:-translate-x-4"
        aria-hidden="true"
      />
      <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] shadow-lift ring-1 ring-brand-900/10">
        <Image
          src={src}
          alt={alt}
          fill
          priority
          sizes="(min-width: 1024px) 420px, 80vw"
          className="object-cover"
        />
      </div>
    </div>
  );
}
