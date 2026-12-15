import Image from "next/image";
import { PortableText } from "@portabletext/react";
import type { ComponentProps } from "react";

type Picture = {
  url?: string | null;
  alt?: string | null;
  caption?: string | null;
  credit?: string | null;
  isDecorative?: boolean | null;
  usageStatus?: string | null;
};
export function approvedImage(image?: Picture | null) {
  if (!image?.url || (!image.isDecorative && !image.alt?.trim())) return null;
  if (
    image.usageStatus !== "approved" &&
    !(image.usageStatus === "approvedWithCredit" && image.credit?.trim())
  )
    return null;
  return {
    ...image,
    url: image.url,
    alt: image.isDecorative ? "" : image.alt || "",
  };
}
export function Figure({ image }: { image?: Picture | null }) {
  const photo = approvedImage(image);
  if (!photo) return null;
  return (
    <figure className="cms-photo">
      <Image
        src={photo.url}
        alt={photo.alt}
        width={1120}
        height={700}
        sizes="(max-width: 768px) 100vw, 720px"
      />
      {(photo.caption || photo.credit) && (
        <figcaption>
          {[photo.caption, photo.credit].filter(Boolean).join(" · ")}
        </figcaption>
      )}
    </figure>
  );
}
export function RichText({ blocks }: { blocks?: unknown[] | null }) {
  if (!blocks?.length) return null;
  return (
    <PortableText
      value={blocks as ComponentProps<typeof PortableText>["value"]}
      components={{
        types: { spidImage: ({ value }) => <Figure image={value} /> },
        marks: {
          link: ({ value, children }) => {
            const href = value?.href;
            return typeof href === "string" &&
              /^(https?:\/\/|mailto:|\/(?![\/\\])|#)/i.test(href) ? (
              <a href={href}>{children}</a>
            ) : (
              <>{children}</>
            );
          },
        },
      }}
    />
  );
}
