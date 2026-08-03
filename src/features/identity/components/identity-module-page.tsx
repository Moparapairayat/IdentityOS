import type { LucideIcon } from "lucide-react";

import { EmptyState } from "@/components/states/empty-state";

type IdentityModulePageProps = { title: string; description: string; icon: LucideIcon };

export function IdentityModulePage({
  title,
  description,
  icon,
}: IdentityModulePageProps) {
  return (
    <section className="space-y-7">
      <div>
        <h1 className="text-3xl font-semibold tracking-[-0.035em]">{title}</h1>
        <p className="text-muted-foreground mt-2 max-w-2xl text-sm leading-6">
          {description}
        </p>
      </div>
      <EmptyState
        icon={icon}
        title={`Your ${title.toLowerCase()} starts here`}
        description="This private area is ready to hold verifiable records as your identity is built."
      />
    </section>
  );
}
