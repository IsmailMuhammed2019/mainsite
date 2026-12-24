import Image from "next/image";
import type { PhotoSpaceProps } from "@/types";
import { cn } from "@/utils/cn";

/** An upright 4:5 photo, or a flat labelled block until the photo arrives. */
export function PhotoSpace({ src, alt, label = "Portrait", className }: PhotoSpaceProps) {
  return (
    <div
      className={cn(
        "relative flex aspect-4/5 w-full items-center justify-center overflow-hidden text-label font-semibold text-violet",
        className,
      )}
    >
      {src ? (
        <Image src={src} alt={alt} fill sizes="(min-width: 761px) 400px, 100vw" className="object-cover" />
      ) : (
        label
      )}
    </div>
  );
}
