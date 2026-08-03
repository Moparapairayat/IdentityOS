import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center p-6 text-center">
      <div>
        <p className="text-muted-foreground text-sm font-medium">404</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-[-0.035em]">
          This page does not exist.
        </h1>
        <p className="text-muted-foreground mt-3 text-sm">
          The identity resource you requested could not be found.
        </p>
        <Button asChild className="mt-6">
          <Link href="/dashboard">Return to workspace</Link>
        </Button>
      </div>
    </main>
  );
}
