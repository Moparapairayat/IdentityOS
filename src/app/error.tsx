"use client";

import { useEffect } from "react";

import { Button } from "@/components/ui/button";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);
  return (
    <main className="grid min-h-screen place-items-center p-6 text-center">
      <div>
        <p className="text-muted-foreground text-sm font-medium">Something went wrong</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-[-0.035em]">
          IdentityOS could not load this view.
        </h1>
        <p className="text-muted-foreground mt-3 text-sm">
          Your data remains protected. Please try again.
        </p>
        <Button className="mt-6" onClick={reset}>
          Try again
        </Button>
      </div>
    </main>
  );
}
