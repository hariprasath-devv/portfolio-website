import Image, { type ImageProps } from "next/image";
import { DEFAULT_BLUR } from "@/lib/fallback-data";
import type { ImageData } from "@/lib/types";

type Props = Omit<ImageProps, "src" | "alt" | "placeholder" | "blurDataURL"> & {
  image: ImageData;
  alt?: string;
};

/** next/image wrapper for CMS + fallback images, always with a blur placeholder. */
export function AppImage({ image, alt, ...props }: Props) {
  return (
    <Image
      src={image.url}
      alt={alt ?? image.alt ?? ""}
      placeholder="blur"
      blurDataURL={image.lqip || DEFAULT_BLUR}
      {...props}
    />
  );
}
