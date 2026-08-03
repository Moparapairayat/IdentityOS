import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

type AvatarProps = HTMLAttributes<HTMLDivElement> & { src?: string | null; alt: string };

export function Avatar({ className, src, alt, ...props }: AvatarProps) {
  const initials = alt
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
  return (
    <div
      className={cn(
        "bg-primary/10 text-primary flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-full text-xs font-semibold",
        className,
      )}
      {...props}
    >
      {src ? (
        <img src={src} alt={alt} className="size-full object-cover" />
      ) : (
        <span aria-label={alt}>{initials || "IO"}</span>
      )}
    </div>
  );
}
