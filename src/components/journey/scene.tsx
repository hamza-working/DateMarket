import Image from "next/image";
import { cn } from "@/lib/utils/cn";
import "./journey.css";

interface SceneProps {
  id: string;
  kicker: string;
  title: string;
  body?: string;
  /** Scenes with a photo use white text over a veil; scenes without one choose a surface. */
  surface?: "cream" | "green";
  image?: { src: string; alt: string; position: string };
  /** Camera effect applied to the photo while the scene scrolls through the viewport. */
  camera?: "drift" | "zoom";
  /** The first scene owns the page's single h1. */
  headingLevel?: "h1" | "h2";
  priority?: boolean;
  children?: React.ReactNode;
}

export function Scene({
  id,
  kicker,
  title,
  body,
  surface = "cream",
  image,
  camera = "drift",
  headingLevel = "h2",
  priority,
  children,
}: SceneProps) {
  const headingId = `${id}-title`;
  const Heading = headingLevel;
  const hasArt = Boolean(image);
  const light = !hasArt && surface === "cream";

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn(
        "journey-scene",
        camera === "zoom" && "journey-zoom",
        hasArt
          ? "text-white"
          : surface === "green"
            ? "bg-palm-900 text-ivory"
            : "bg-cream text-brand-900",
      )}
    >
      {image && (
        <>
          <div className="journey-bg">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(max-width: 767px) 240vw, 100vw"
              priority={priority}
              className="object-cover"
              style={{ objectPosition: image.position }}
            />
          </div>
          <div className="journey-veil" aria-hidden="true" />
        </>
      )}
      <div className="relative mx-auto w-full max-w-6xl px-6 py-24 sm:px-10 lg:px-12">
        <div className="journey-reveal max-w-2xl">
          <p
            className={cn(
              "mb-4 flex items-center gap-3 text-sm font-semibold tracking-wide",
              light ? "text-gold-600" : "text-gold-300",
            )}
          >
            <span
              className={cn("h-px w-10", light ? "bg-gold-600" : "bg-gold-300")}
              aria-hidden="true"
            />
            {kicker}
          </p>
          <Heading
            id={headingId}
            className="font-display text-4xl font-semibold leading-[1.1] sm:text-5xl lg:text-6xl"
          >
            {title}
          </Heading>
          {body && (
            <p className="mt-5 max-w-xl text-lg leading-relaxed opacity-90 sm:text-xl">
              {body}
            </p>
          )}
        </div>
        {children}
      </div>
    </section>
  );
}
