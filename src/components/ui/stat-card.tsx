import type { LucideIcon } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

type StatCardProps = {
  label: string;
  value: number | string;
  detail: string;
  icon: LucideIcon;
};

export function StatCard({ label, value, detail, icon: Icon }: StatCardProps) {
  return (
    <Card className="transition-transform duration-200 hover:-translate-y-0.5">
      <CardContent className="p-5">
        <div className="flex items-start justify-between">
          <p className="text-muted-foreground text-sm font-medium">{label}</p>
          <div className="bg-secondary flex size-8 items-center justify-center rounded-lg">
            <Icon className="size-4" aria-hidden="true" />
          </div>
        </div>
        <p className="mt-5 text-2xl font-semibold tracking-[-0.035em]">{value}</p>
        <p className="text-muted-foreground mt-1 text-xs leading-5">{detail}</p>
      </CardContent>
    </Card>
  );
}
