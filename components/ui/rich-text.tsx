import { PortableText, type PortableTextComponents } from "@portabletext/react";
import Image from "next/image";
import { urlFor } from "@/sanity/lib/image";
import type { RichText as RichTextValue } from "@/lib/types";
import { cn } from "@/lib/utils";

const components: PortableTextComponents = {
  types: {
    image: ({ value }: { value: { asset?: { _ref?: string }; alt?: string } }) =>
      value?.asset?._ref ? (
        <figure className="border-border my-8 overflow-hidden rounded-2xl border">
          <Image
            src={urlFor(value).width(1400).url()}
            alt={value.alt ?? ""}
            width={1400}
            height={800}
            className="h-auto w-full"
          />
        </figure>
      ) : null,
  },
  marks: {
    link: ({ children, value }) => {
      const href = (value as { href?: string } | undefined)?.href ?? "#";
      const external = href.startsWith("http");
      return (
        <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
          {children}
        </a>
      );
    },
  },
};

export function RichText({ value, className }: { value: RichTextValue; className?: string }) {
  if (!value?.length) return null;
  return (
    <div className={cn("prose-rich", className)}>
      <PortableText value={value} components={components} />
    </div>
  );
}
