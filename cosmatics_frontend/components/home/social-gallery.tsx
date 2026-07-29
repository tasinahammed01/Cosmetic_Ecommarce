import Image from "next/image";
import { Camera } from "lucide-react";
import { Container } from "@/components/ui/container";
import { imageAssets } from "@/data/image-assets";

const tiles = [
  { src: imageAssets.editorialWoman, alt: "South Asian woman wearing a soft rose makeup look", desktopClassName: "sm:row-span-2" },
  { src: imageAssets.beautyFlatlay, alt: "Perfume, blush, lipstick and serum arranged in warm morning light", desktopClassName: "" },
  { src: imageAssets.skincareBottles, alt: "Minimal skincare bottles arranged with white paper fans", desktopClassName: "" },
  { src: imageAssets.eveningLipCampaign, alt: "Red and pink lip colours styled in dramatic burgundy light", desktopClassName: "sm:col-span-2" },
] as const;

export function SocialGallery() {
  return (
    <section className="bg-surface py-16 sm:py-20 lg:py-28">
      <Container>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div><p className="eyebrow text-accent">The Tasnuhaa edit</p><h2 className="mt-3 font-serif text-[clamp(2.8rem,5vw,5rem)] font-medium leading-none">Beauty, as we see it</h2></div>
          <a href="#" className="focus-ring flex min-h-11 items-center gap-2 text-xs font-bold uppercase tracking-[.1em]"><Camera className="size-4" /> @tasnuhaa</a>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-3 sm:h-[680px] sm:grid-cols-4 sm:grid-rows-2">
          {tiles.map((tile, index) => (
            <a
              href="#"
              aria-label={`View social post ${index + 1}`}
              key={`${tile.src}-${index}`}
              className={`focus-ring group relative overflow-hidden rounded-[1.25rem] transition-transform active:scale-[.985] sm:aspect-auto sm:active:scale-100 ${index === 0 ? "col-span-2 aspect-[1.18] sm:col-span-1" : index === 3 ? "col-span-2 aspect-[1.65]" : "aspect-square"} ${tile.desktopClassName}`}
            >
              <Image src={tile.src} alt={tile.alt} fill sizes="(max-width:640px) 100vw, 25vw" className="object-cover transition duration-700 group-hover:scale-105" />
              <span className="absolute inset-0 grid place-items-center bg-ink/0 text-white opacity-0 transition group-hover:bg-ink/20 group-hover:opacity-100"><Camera /></span>
            </a>
          ))}
        </div>
      </Container>
    </section>
  );
}
