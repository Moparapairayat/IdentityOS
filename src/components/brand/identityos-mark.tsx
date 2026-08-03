import { Fingerprint } from "lucide-react";

import { cn } from "@/lib/utils";

export function IdentityOSMark({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "bg-primary text-primary-foreground flex size-9 items-center justify-center rounded-xl shadow-sm",
        className,
      )}
    >
      <Fingerprint aria-hidden="true" className="size-5" strokeWidth={1.8} />
    </div>
  );
}
