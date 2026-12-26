import Image from "next/image";
import blur from "@/lib/blur.json";

const toneBg = { dark: "bg-espresso", light: "bg-cream", white: "bg-ivory" } as const;

/** Jewellery photograph in a toned frame. White-backdrop shots are multiplied into the cream. */
export default function Photo({
  src,
  alt,
  tone = "dark",
  zoom = 1,
  pos = "50% 50%",
  sizes = "(min-width:1024px) 40vw, 90vw",
  priority = false,
  className = "",
  imgClassName = "",
  fit = "cover",
}: {
  src: string;
  alt: string;
  tone?: keyof typeof toneBg;
  zoom?: number;
  pos?: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
  fit?: "cover" | "contain";
}) {
  // CSS zoom magnifies the file, so ask the optimiser for a proportionally larger one.
  const effSizes = zoom > 1.3 ? "(min-width:1024px) 75vw, 100vw" : zoom > 1 ? "(min-width:1024px) 55vw, 100vw" : sizes;
  const blurDataURL = (blur as Record<string, string>)[src];
  return (
    <div className={`relative overflow-hidden ${toneBg[tone]} ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={effSizes}
        quality={75}
        placeholder={blurDataURL ? "blur" : "empty"}
        blurDataURL={blurDataURL}
        priority={priority}
        className={`${fit === "cover" ? "object-cover" : "object-contain"} ${
          tone === "white" ? "mix-blend-multiply" : ""
        } ${imgClassName}`}
        style={{ objectPosition: pos, transform: zoom !== 1 ? `scale(${zoom})` : undefined }}
      />
    </div>
  );
}
