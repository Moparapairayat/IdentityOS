"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { cn } from "@/lib/utils";

interface DropdownMenuProps {
  trigger: React.ReactNode;
  children: React.ReactNode;
  align?: "left" | "right";
}

export function DropdownMenu({ trigger, children, align = "right" }: DropdownMenuProps) {
  const [open, setOpen] = React.useState(false);
  const [pos, setPos] = React.useState({ top: 0, right: 0, left: 0 });
  const triggerRef = React.useRef<HTMLDivElement>(null);
  const panelRef = React.useRef<HTMLDivElement>(null);

  // Close on outside click
  React.useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (
        panelRef.current && !panelRef.current.contains(e.target as Node) &&
        triggerRef.current && !triggerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    if (open) document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [open]);

  const handleOpen = () => {
    if (triggerRef.current) {
      const rect = triggerRef.current.getBoundingClientRect();
      setPos({
        top: rect.bottom + 6,
        right: window.innerWidth - rect.right,
        left: rect.left,
      });
    }
    setOpen((v) => !v);
  };

  const panel = open ? (
    <div
      ref={panelRef}
      className="fixed min-w-[14rem] max-w-[calc(100vw-1rem)] rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-2xl ring-1 ring-black/10 p-2"
      style={{
        zIndex: 99999,
        top: pos.top,
        ...(align === "right"
          ? { right: Math.max(pos.right, 4) }
          : { left: Math.min(pos.left, window.innerWidth - 240) }),
      }}
      onClick={() => setOpen(false)}
    >
      {children}
    </div>
  ) : null;

  return (
    <>
      <div className="relative inline-block text-left">
        <div onClick={handleOpen} ref={triggerRef}>{trigger}</div>
      </div>
      {typeof window !== "undefined" && panel
        ? createPortal(panel, document.body)
        : null}
    </>
  );
}

export function DropdownMenuItem({
  className,
  destructive = false,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { destructive?: boolean }) {
  return (
    <button
      className={cn(
        "relative flex w-full cursor-pointer select-none items-center gap-2.5 rounded-xl px-3 py-2.5 text-xs font-bold text-left whitespace-nowrap outline-none transition-colors text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white focus-visible:bg-slate-100 dark:focus-visible:bg-slate-800 disabled:pointer-events-none disabled:opacity-50",
        destructive && "text-rose-600 dark:text-rose-400 hover:bg-rose-500/10 hover:text-rose-600 focus-visible:bg-rose-500/10",
        className
      )}
      {...props}
    />
  );
}
