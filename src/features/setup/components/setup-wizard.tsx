"use client";

import { useState } from "react";
import { StepDbCheck } from "./step-db-check";
import { StepAdminCreate, AdminFormData } from "./step-admin-create";
import { StepSuccess } from "./step-success";
import { submitInitialSetupAction } from "@/features/setup/actions/setup-actions";
import { LoaderCircle, CheckCircle2 } from "lucide-react";

export function SetupWizard({ isPreview }: { isPreview?: boolean }) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [adminData, setAdminData] = useState<AdminFormData>({
    name: "",
    email: "",
    password: "",
    handle: "",
  });

  const [successResult, setSuccessResult] = useState<{
    rootProofHash: string;
    redirectUrl: string;
  } | null>(null);

  const handleStep2Submit = async (data: AdminFormData) => {
    setAdminData(data);
    setSubmitting(true);
    setError(null);

    const res = await submitInitialSetupAction({
      hostingTarget: "SELF_HOSTED_DOCKER",
      storageDriver: "LOCAL_DISK",
      ...data,
      headline: "",
      institution: "",
      degree: "",
      groqApiKey: "",
      geminiApiKey: "",
    });

    if (res.success && res.data) {
      setSuccessResult({
        rootProofHash: res.data.rootProofHash,
        redirectUrl: res.data.redirectUrl,
      });
      setStep(3);
    } else {
      setError(res.error || "Setup failed. Please try again.");
    }
    setSubmitting(false);
  };

  const steps = [
    { num: 1, label: "Database" },
    { num: 2, label: "Admin Account" },
    { num: 3, label: "Done" },
  ];

  return (
    <div className="w-full max-w-md mx-auto space-y-4 my-auto">
      {isPreview && (
        <div className="px-3 py-2 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-600 dark:text-amber-400 text-[11px] font-medium text-center">
          Preview Mode — Database already initialized
        </div>
      )}

      {/* Step Indicator */}
      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
        {steps.map((s, i) => (
          <div key={s.num} className="flex items-center gap-2 sm:gap-3">
            <div className="flex items-center gap-1.5">
              <div
                className={`size-6 rounded-full flex items-center justify-center text-[11px] font-bold transition-all ${
                  step > s.num
                    ? "bg-emerald-500 text-white"
                    : step === s.num
                    ? "bg-emerald-600 text-white ring-2 ring-emerald-500/30"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                {step > s.num ? <CheckCircle2 className="size-3.5" /> : s.num}
              </div>
              <span className={`text-[11px] font-medium hidden sm:block ${step === s.num ? "text-foreground" : "text-muted-foreground"}`}>
                {s.label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div className={`h-px w-4 sm:w-8 ${step > s.num ? "bg-emerald-500" : "bg-border"}`} />
            )}
          </div>
        ))}
      </div>

      {/* Card */}
      <div className="relative bg-card border border-border rounded-2xl p-5 sm:p-7 shadow-sm">
        {submitting && (
          <div className="absolute inset-0 z-50 rounded-2xl bg-background/90 backdrop-blur-sm flex flex-col items-center justify-center gap-2">
            <LoaderCircle className="size-7 text-emerald-500 animate-spin" />
            <p className="text-sm font-medium text-foreground">Setting up your workspace...</p>
          </div>
        )}

        {error && (
          <div className="mb-4 p-3 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 text-sm">
            {error}
          </div>
        )}

        {step === 1 && (
          <StepDbCheck
            onNext={() => setStep(2)}
            onBack={() => {}}
          />
        )}
        {step === 2 && (
          <StepAdminCreate
            initialData={adminData}
            onNext={handleStep2Submit}
            onBack={() => setStep(1)}
          />
        )}
        {step === 3 && successResult && (
          <StepSuccess
            rootProofHash={successResult.rootProofHash}
            adminHandle={adminData.handle}
            redirectUrl={successResult.redirectUrl}
          />
        )}
      </div>
    </div>
  );
}
