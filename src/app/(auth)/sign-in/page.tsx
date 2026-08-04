import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getSetupStatus } from "@/features/setup/services/setup-service";
import { IdentityOSMark } from "@/components/brand/identityos-mark";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { SignInForm } from "@/features/auth/components/sign-in-form";

export const metadata: Metadata = { title: "Sign in" };

export default async function SignInPage() {
  const status = await getSetupStatus();
  if (status.isSetupRequired) {
    redirect("/setup" as any);
  }

  return (
    <Card className="border-border/80 shadow-foreground/[0.04] shadow-xl">
      <CardHeader className="items-center pt-8 text-center">
        <IdentityOSMark className="mb-3" />
        <CardTitle className="text-2xl tracking-[-0.025em]">Welcome back</CardTitle>
        <CardDescription>
          Sign in to access your private identity workspace.
        </CardDescription>
      </CardHeader>
      <CardContent className="pb-8">
        <SignInForm />
      </CardContent>
    </Card>
  );
}
