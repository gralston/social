"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { generatePlan } from "@/lib/generatePlan";
import {
  IntakeAnswers,
  RequestType,
  AvailableDoc,
  Circumstance,
  ActionStep,
} from "@/types";

export default function ResultsPage() {
  return (
    <Suspense fallback={<div className="px-4 py-12 text-center text-slate-400">Loading your plan...</div>}>
      <ResultsContent />
    </Suspense>
  );
}

function ResultsContent() {
  const searchParams = useSearchParams();
  const t = useTranslations("Plan");

  const requestType = (searchParams.get("type") || "replacement") as RequestType;
  const citizenship = (searchParams.get("citizen") || "citizen") as IntakeAnswers["citizenship"];
  const ageGroup = (searchParams.get("age") || "18-plus") as IntakeAnswers["ageGroup"];
  const docs = (searchParams.get("docs") || "").split(",").filter(Boolean) as AvailableDoc[];
  const circ = (searchParams.get("circ") || "none").split(",").filter(Boolean) as Circumstance[];

  const answers: IntakeAnswers = {
    requestType,
    citizenship,
    ageGroup,
    availableDocs: docs,
    circumstances: circ,
  };

  const steps = generatePlan(answers, (key, values) => t(key, values));

  return (
    <main className="px-4 py-8 sm:py-12 max-w-2xl mx-auto">
      <h1 className="text-2xl sm:text-3xl font-bold mb-2">{t("title")}</h1>
      <p className="text-slate-500 mb-8">{t("subtitle")}</p>

      <div className="space-y-6">
        {steps.map((step: ActionStep) => (
          <div
            key={step.order}
            className={`bg-white rounded-xl border p-6 shadow-sm ${
              step.critical
                ? "border-amber-300 bg-amber-50"
                : "border-slate-200"
            }`}
          >
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 bg-teal-800 text-white rounded-full flex items-center justify-center text-sm font-bold shrink-0">
                {step.order}
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-lg mb-1">{step.title}</h3>
                <p className="text-slate-600 mb-3">{step.description}</p>

                {step.cost && (
                  <p className="text-sm text-teal-700 font-medium mb-2">
                    {t("cost")}: {step.cost}
                  </p>
                )}
                {step.estimatedTime && (
                  <p className="text-sm text-slate-500 mb-2">
                    {t("time")}: {step.estimatedTime}
                  </p>
                )}

                {step.tips && step.tips.length > 0 && (
                  <ul className="mt-3 space-y-1">
                    {step.tips.map((tip, i) => (
                      <li
                        key={i}
                        className="text-sm text-slate-600 flex items-start gap-2"
                      >
                        <span className="text-teal-600 mt-0.5">&#8227;</span>
                        {tip}
                      </li>
                    ))}
                  </ul>
                )}

                {step.link && (
                  <a
                    href={step.link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-3 text-sm font-medium text-teal-700 hover:text-teal-900 underline"
                  >
                    {step.link.label} &rarr;
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 flex gap-4">
        <Link
          href="/intake"
          className="text-teal-700 hover:text-teal-900 font-medium text-sm"
        >
          &larr; {t("startOver")}
        </Link>
      </div>
    </main>
  );
}
