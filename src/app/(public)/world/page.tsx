import type { Metadata } from "next";
import { Scene } from "@/components/journey/scene";
import { ShopCategories } from "@/components/journey/shop-categories";
import { SCENE_IMAGES } from "@/components/journey/scene-images";
import { VarietyCard } from "@/components/journey/variety-card";
import {
  INTERNATIONAL_VARIETIES,
  MOROCCAN_VARIETIES,
} from "@/components/journey/varieties";
import { ScrollWorld, type WorldScene } from "@/components/world/scroll-world";
import { getCategories } from "@/lib/services/product-service";
import { getDictionary } from "@/i18n/get-dictionary";
import { getLocale } from "@/i18n/get-locale";

export async function generateMetadata(): Promise<Metadata> {
  const { journey } = await getDictionary(await getLocale());
  return {
    title: journey.metaTitle,
    description: journey.metaDescription,
    alternates: { canonical: "/world" },
    openGraph: {
      title: journey.metaTitle,
      description: journey.metaDescription,
    },
  };
}

/** Shop links are an enhancement: the story must still render if the database is unreachable. */
async function loadShopCategories() {
  try {
    return await getCategories();
  } catch {
    return [];
  }
}

export default async function WorldPage() {
  const locale = await getLocale();
  const [dict, categories] = await Promise.all([
    getDictionary(locale),
    loadShopCategories(),
  ]);
  const j = dict.journey;

  const scenes: WorldScene[] = [
    {
      id: "oasis",
      ...j.scenes.oasis,
      label: j.sceneLabels.oasis,
      image: { src: "/images/journey/oasis.webp", alt: j.alt.oasis },
      imageMobile: "/images/journey/oasis-m.webp",
      focus: "70% 55%",
      effect: "wind",
    },
    {
      id: "heritage",
      ...j.scenes.heritage,
      label: j.sceneLabels.heritage,
      image: { src: SCENE_IMAGES.heritage.src, alt: j.alt.heritage },
      focus: "50% 72%",
      effect: "wind",
    },
    {
      id: "harvest",
      ...j.scenes.harvest,
      label: j.sceneLabels.harvest,
      image: { src: SCENE_IMAGES.harvest.src, alt: j.alt.harvest },
      focus: "52% 45%",
      effect: "rustle",
    },
    {
      id: "quality",
      ...j.scenes.quality,
      label: j.sceneLabels.quality,
      image: { src: SCENE_IMAGES.quality.src, alt: j.alt.quality },
      focus: "50% 72%",
      effect: "tick",
    },
    {
      id: "table",
      ...j.scenes.table,
      label: j.sceneLabels.table,
      image: { src: SCENE_IMAGES.table.src, alt: j.alt.table },
      focus: "50% 65%",
      effect: "warm",
    },
  ];

  const cardProps = {
    locale,
    originLabel: j.originLabel,
    alsoWritten: j.alsoWritten,
    countries: j.countries,
  } as const;
  const byGroup = (group: "MOROCCAN" | "INTERNATIONAL") =>
    categories.filter((c) => c.originGroup === group);

  return (
    <div>
      <ScrollWorld
        scenes={scenes}
        progressLabel={j.progressLabel}
        scrollHint={j.scrollHint}
        sound={j.sound}
        cta={{ label: j.cta.primary, href: "/shop" }}
      />

      <Scene id="varieties" surface="cream" {...j.scenes.varieties}>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {MOROCCAN_VARIETIES.map((variety) => (
            <VarietyCard
              key={variety.id}
              variety={variety}
              badge={j.badges.moroccan}
              {...cardProps}
            />
          ))}
        </ul>
        <p className="mt-6 max-w-2xl text-sm text-stone-600">{j.majhoulNote}</p>
        <ShopCategories
          categories={byGroup("MOROCCAN")}
          title={j.shopCategories}
          tone="light"
        />
      </Scene>

      <Scene id="world" surface="green" {...j.scenes.world}>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {INTERNATIONAL_VARIETIES.map((variety) => (
            <VarietyCard
              key={variety.id}
              variety={variety}
              imported
              badge={j.badges.imported}
              {...cardProps}
            />
          ))}
        </ul>
        <ShopCategories
          categories={byGroup("INTERNATIONAL")}
          title={j.shopCategories}
          tone="dark"
        />
      </Scene>
    </div>
  );
}
