import { ShieldAlert } from "lucide-react";

import { IdentityOSMark } from "@/components/brand/identityos-mark";
import { Card, CardContent } from "@/components/ui/card";

export default function AccessPortalPage() {
  return (
    <main className="bg-muted/35 grid min-h-screen place-items-center p-4">
      <Card className="w-full max-w-lg">
        <CardContent className="p-8 text-center">
          <IdentityOSMark className="mx-auto" />
          <ShieldAlert
            className="text-muted-foreground mx-auto mt-7 size-6"
            aria-hidden="true"
          />
          <h1 className="mt-4 text-xl font-semibold">Secure access portal</h1>
          <p className="text-muted-foreground mt-2 text-sm leading-6">
            This share link will validate its permission scope and recipient requirements
            before revealing any identity evidence.
          </p>
        </CardContent>
      </Card>
    </main>
  );
}
