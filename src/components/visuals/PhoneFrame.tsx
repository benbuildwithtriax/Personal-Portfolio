import Image, { type StaticImageData } from "next/image";

export function PhoneFrame({
  src,
  alt,
  className = "",
  sizes = "(min-width: 768px) 16vw, 40vw",
  eager = false,
}: {
  src: StaticImageData;
  alt: string;
  className?: string;
  sizes?: string;
  eager?: boolean;
}) {
  return (
    <div
      className={`overflow-hidden rounded-[1.6rem] border-[5px] border-ink-4 bg-ink-4 shadow-[0_30px_80px_-20px_var(--shadow-deep)] ring-1 ring-ivory/10 ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        placeholder="blur"
        sizes={sizes}
        loading={eager ? "eager" : undefined}
        className="block aspect-[390/844] h-auto w-full rounded-[1.25rem] object-cover object-top"
      />
    </div>
  );
}
