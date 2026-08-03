import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export type TimelineItem = {
  id: string;
  title: string;
  description: string;
  time: string;
  icon?: ReactNode;
};

export function Timeline({
  items,
  emptyMessage,
  className,
}: {
  items: TimelineItem[];
  emptyMessage: string;
  className?: string;
}) {
  if (!items.length)
    return (
      <p className="text-muted-foreground py-8 text-center text-sm">{emptyMessage}</p>
    );
  return (
    <ol className={cn("space-y-5", className)}>
      {items.map((item) => (
        <li
          key={item.id}
          className="before:bg-border relative flex gap-3 before:absolute before:top-8 before:bottom-[-1.25rem] before:left-4 before:w-px last:before:hidden"
        >
          <div className="bg-secondary text-secondary-foreground z-10 flex size-8 shrink-0 items-center justify-center rounded-full">
            {item.icon}
          </div>
          <div className="min-w-0 pb-0.5">
            <p className="text-sm font-medium">{item.title}</p>
            <p className="text-muted-foreground mt-1 text-sm leading-5">
              {item.description}
            </p>
            <time className="text-muted-foreground mt-1.5 block text-xs">
              {item.time}
            </time>
          </div>
        </li>
      ))}
    </ol>
  );
}
