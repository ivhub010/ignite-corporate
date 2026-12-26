import Image from "next/image";
import imageSizes from "@/data/image-sizes.json";

export function SiteImage({
  src,
  alt,
  sizes = "(max-width: 768px) 100vw, 50vw",
  ...props
}) {
  const dimensions = imageSizes[src];
  if (!dimensions) return <img src={src} alt={alt} {...props} />;
  return (
    <Image
      src={src}
      alt={alt}
      width={dimensions[0]}
      height={dimensions[1]}
      sizes={sizes}
      {...props}
    />
  );
}
