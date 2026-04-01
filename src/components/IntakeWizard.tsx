"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import {
  IntakeAnswers,
  RequestType,
  AvailableDoc,
  Circumstance,
} from "@/types";
import { trackWizardStep, trackWizardComplete } from "@/lib/analytics";

const STEPS = [
  "requestType",
  "citizenship",
  "ageGroup",
  "availableDocs",
  "circumstances",
] as const;

type StepName = (typeof STEPS)[number];

const REQUEST_TYPE_KEYS = [
  { value: "replacement" as RequestType, key: "typeReplacement" },
  { value: "name-change" as RequestType, key: "typeNameChange" },
  { value: "first-time" as RequestType, key: "typeFirstTime" },
  { value: "corrected" as RequestType, key: "typeCorrected" },
] as const;

const CITIZENSHIP_KEYS = [
  { value: "citizen" as const, key: "citizenUS" },
  { value: "noncitizen" as const, key: "citizenNon" },
  { value: "unsure" as const, key: "citizenUnsure" },
] as const;

const AGE_GROUP_KEYS = [
  { value: "under-18" as const, key: "ageUnder18" },
  { value: "18-plus" as const, key: "age18Plus" },
  { value: "65-plus" as const, key: "age65Plus" },
] as const;

const DOC_KEYS = [
  { value: "us-passport" as AvailableDoc, key: "docPassport" },
  { value: "drivers-license" as AvailableDoc, key: "docDrivers" },
  { value: "state-id" as AvailableDoc, key: "docStateId" },
  { value: "birth-certificate" as AvailableDoc, key: "docBirthCert" },
  { value: "marriage-certificate" as AvailableDoc, key: "docMarriageCert" },
  { value: "divorce-decree" as AvailableDoc, key: "docDivorce" },
  { value: "court-order" as AvailableDoc, key: "docCourtOrder" },
  { value: "immigration-doc" as AvailableDoc, key: "docImmigration" },
  { value: "employer-id" as AvailableDoc, key: "docEmployerId" },
  { value: "school-id" as AvailableDoc, key: "docSchoolId" },
  { value: "health-insurance" as AvailableDoc, key: "docHealthInsurance" },
  { value: "none" as AvailableDoc, key: "docNone" },
] as const;

const CIRCUMSTANCE_KEYS = [
  { value: "none" as Circumstance, key: "circNone" },
  { value: "no-id" as Circumstance, key: "circNoId" },
  { value: "homeless" as Circumstance, key: "circHomeless" },
  { value: "domestic-violence" as Circumstance, key: "circDV" },
  { value: "incarcerated" as Circumstance, key: "circIncarcerated" },
  { value: "immigrant" as Circumstance, key: "circImmigrant" },
] as const;

export default function IntakeWizard() {
  const t = useTranslations("Wizard");
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Partial<IntakeAnswers>>({
    availableDocs: [],
    circumstances: [],
  });

  const stepName = STEPS[currentStep];

  function update(field: string, value: unknown) {
    setAnswers((prev) => ({ ...prev, [field]: value }));
  }

  function canAdvance(): boolean {
    switch (stepName) {
      case "requestType":
        return !!answers.requestType;
      case "citizenship":
        return !!answers.citizenship;
      case "ageGroup":
        return !!answers.ageGroup;
      case "availableDocs":
        return (answers.availableDocs?.length ?? 0) > 0;
      case "circumstances":
        return (answers.circumstances?.length ?? 0) > 0;
      default:
        return false;
    }
  }

  function next() {
    if (currentStep < STEPS.length - 1) {
      const nextStep = STEPS[currentStep + 1];
      trackWizardStep(nextStep);
      setCurrentStep((s) => s + 1);
    } else {
      trackWizardComplete(answers.requestType!, answers.citizenship!);
      const params = new URLSearchParams({
        type: answers.requestType!,
        citizen: answers.citizenship!,
        age: answers.ageGroup!,
        docs: answers.availableDocs!.join(","),
        circ: answers.circumstances!.join(","),
      });
      router.push(`/results?${params.toString()}`);
    }
  }

  function back() {
    if (currentStep > 0) setCurrentStep((s) => s - 1);
  }

  function toggleDoc(d: AvailableDoc) {
    const current = answers.availableDocs || [];
    if (d === "none") {
      update("availableDocs", ["none"]);
      return;
    }
    const filtered = current.filter((x) => x !== "none");
    if (filtered.includes(d)) {
      update("availableDocs", filtered.filter((x) => x !== d));
    } else {
      update("availableDocs", [...filtered, d]);
    }
  }

  function toggleCircumstance(c: Circumstance) {
    const current = answers.circumstances || [];
    if (c === "none") {
      update("circumstances", ["none"]);
      return;
    }
    const filtered = current.filter((x) => x !== "none");
    if (filtered.includes(c)) {
      update("circumstances", filtered.filter((x) => x !== c));
    } else {
      update("circumstances", [...filtered, c]);
    }
  }

  return (
    <div className="max-w-lg mx-auto">
      {/* Progress */}
      <div className="mb-4 text-sm text-slate-500 text-center">
        {t("stepOf", {
          current: String(currentStep + 1),
          total: String(STEPS.length),
        })}
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 shadow-sm">
        {stepName === "requestType" && (
          <StepContainer
            title={t("requestTypeTitle")}
            subtitle={t("requestTypeSubtitle")}
          >
            <div className="space-y-3">
              {REQUEST_TYPE_KEYS.map((r) => (
                <RadioOption
                  key={r.value}
                  selected={answers.requestType === r.value}
                  onClick={() => update("requestType", r.value)}
                  label={t(r.key)}
                />
              ))}
            </div>
          </StepContainer>
        )}

        {stepName === "citizenship" && (
          <StepContainer
            title={t("citizenshipTitle")}
            subtitle={t("citizenshipSubtitle")}
          >
            <div className="space-y-3">
              {CITIZENSHIP_KEYS.map((c) => (
                <RadioOption
                  key={c.value}
                  selected={answers.citizenship === c.value}
                  onClick={() => update("citizenship", c.value)}
                  label={t(c.key)}
                />
              ))}
            </div>
          </StepContainer>
        )}

        {stepName === "ageGroup" && (
          <StepContainer
            title={t("ageGroupTitle")}
            subtitle={t("ageGroupSubtitle")}
          >
            <div className="space-y-3">
              {AGE_GROUP_KEYS.map((a) => (
                <RadioOption
                  key={a.value}
                  selected={answers.ageGroup === a.value}
                  onClick={() => update("ageGroup", a.value)}
                  label={t(a.key)}
                />
              ))}
            </div>
          </StepContainer>
        )}

        {stepName === "availableDocs" && (
          <StepContainer
            title={t("availableDocsTitle")}
            subtitle={t("availableDocsSubtitle")}
          >
            <div className="space-y-3">
              {DOC_KEYS.map((d) => (
                <CheckboxOption
                  key={d.value}
                  checked={answers.availableDocs?.includes(d.value) || false}
                  onChange={() => toggleDoc(d.value)}
                  label={t(d.key)}
                />
              ))}
            </div>
          </StepContainer>
        )}

        {stepName === "circumstances" && (
          <StepContainer
            title={t("circumstancesTitle")}
            subtitle={t("circumstancesSubtitle")}
          >
            <div className="space-y-3">
              {CIRCUMSTANCE_KEYS.map((c) => (
                <CheckboxOption
                  key={c.value}
                  checked={answers.circumstances?.includes(c.value) || false}
                  onChange={() => toggleCircumstance(c.value)}
                  label={t(c.key)}
                />
              ))}
            </div>
          </StepContainer>
        )}

        {/* Navigation */}
        <div className="flex justify-between mt-8">
          <button
            onClick={back}
            disabled={currentStep === 0}
            className="px-6 py-3 text-slate-600 hover:text-slate-800 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            {t("back")}
          </button>
          <button
            onClick={next}
            disabled={!canAdvance()}
            className="px-8 py-3 bg-teal-800 text-white font-semibold rounded-lg hover:bg-teal-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            {currentStep === STEPS.length - 1 ? t("getPlan") : t("next")}
          </button>
        </div>
      </div>
    </div>
  );
}

function StepContainer({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h2 className="text-xl sm:text-2xl font-bold mb-2">{title}</h2>
      <p className="text-slate-500 mb-6">{subtitle}</p>
      {children}
    </div>
  );
}

function RadioOption({
  selected,
  onClick,
  label,
}: {
  selected: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`w-full text-left p-4 rounded-lg border-2 transition-colors ${
        selected
          ? "border-teal-600 bg-teal-50 text-teal-800"
          : "border-slate-200 hover:border-slate-300"
      }`}
    >
      <div className="flex items-center gap-3">
        <div
          className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
            selected ? "border-teal-600" : "border-slate-300"
          }`}
        >
          {selected && <div className="w-3 h-3 rounded-full bg-teal-600" />}
        </div>
        <span className="font-medium">{label}</span>
      </div>
    </button>
  );
}

function CheckboxOption({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: () => void;
  label: string;
}) {
  return (
    <button
      onClick={onChange}
      className={`w-full text-left p-4 rounded-lg border-2 transition-colors ${
        checked
          ? "border-teal-600 bg-teal-50 text-teal-800"
          : "border-slate-200 hover:border-slate-300"
      }`}
    >
      <div className="flex items-center gap-3">
        <div
          className={`w-5 h-5 rounded border flex items-center justify-center ${
            checked ? "bg-teal-600 border-teal-600" : "border-slate-300"
          }`}
        >
          {checked && (
            <svg
              className="w-3 h-3 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={3}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 13l4 4L19 7"
              />
            </svg>
          )}
        </div>
        <span className="font-medium">{label}</span>
      </div>
    </button>
  );
}
