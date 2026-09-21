"use client";

import { Check } from "lucide-react";

const STEPS = [
  { key: "identify", label: "Identify" },
  { key: "consent", label: "Consent" },
  { key: "history", label: "Health History" },
  { key: "documents", label: "Documents" },
  { key: "summary", label: "Summary" },
] as const;

type StepKey = (typeof STEPS)[number]["key"];

interface JourneyProgressProps {
  currentStep: StepKey;
}

import { useLanguage } from "@/hooks/use-language";

export default function JourneyProgress({ currentStep }: JourneyProgressProps) {
  const currentIdx = STEPS.findIndex((s) => s.key === currentStep);
  const { translate } = useLanguage();

  return (
    <nav aria-label="Patient journey progress" className="w-full">
      <ol className="flex items-center justify-center gap-0">
        {STEPS.map((step, idx) => {
          const isDone = idx < currentIdx;
          const isCurrent = idx === currentIdx;
          const isFuture = idx > currentIdx;

          return (
            <li key={step.key} className="flex items-center">
              {/* Step bubble */}
              <div className="flex flex-col items-center gap-1">
                <div
                  className={[
                    "flex items-center justify-center rounded-full transition-all duration-300",
                    "w-8 h-8 sm:w-9 sm:h-9 text-xs sm:text-sm font-semibold border-2",
                    isDone
                      ? "bg-emerald-500 border-emerald-500 text-white"
                      : isCurrent
                      ? "bg-white border-emerald-500 text-emerald-600 ring-4 ring-emerald-100"
                      : "bg-white border-slate-200 text-slate-400",
                  ].join(" ")}
                  aria-current={isCurrent ? "step" : undefined}
                >
                  {isDone ? (
                    <Check className="h-4 w-4 stroke-[2.5]" />
                  ) : (
                    <span>{idx + 1}</span>
                  )}
                </div>
                <span
                  className={[
                    "text-[10px] sm:text-xs font-medium text-center leading-tight max-w-[60px] sm:max-w-[72px]",
                    isCurrent
                      ? "text-emerald-700"
                      : isDone
                      ? "text-emerald-600"
                      : "text-slate-400",
                  ].join(" ")}
                >
                  {translate(step.label)}
                </span>
              </div>

              {/* Connector line */}
              {idx < STEPS.length - 1 && (
                <div
                  className={[
                    "h-0.5 w-8 sm:w-12 md:w-16 mx-1 mb-5 transition-colors duration-300",
                    isDone ? "bg-emerald-400" : "bg-slate-200",
                  ].join(" ")}
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
