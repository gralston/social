import { IntakeAnswers, ActionStep } from "@/types";

/**
 * Generate a personalized plan for getting a Social Security card.
 *
 * SSA is a federal program, so the process is the same nationwide.
 * Variation comes from: request type, citizenship, age, available docs, circumstances.
 */
export function generatePlan(
  answers: IntakeAnswers,
  t: (key: string, values?: Record<string, string>) => string
): ActionStep[] {
  const steps: ActionStep[] = [];
  let order = 1;

  const isReplacement = answers.requestType === "replacement";
  const isNameChange = answers.requestType === "name-change";
  const isFirstTime = answers.requestType === "first-time";
  const isCorrected = answers.requestType === "corrected";
  const isCitizen = answers.citizenship === "citizen";
  const isNoncitizen = answers.citizenship === "noncitizen";
  const isMinor = answers.ageGroup === "under-18";
  const isHomeless = answers.circumstances.includes("homeless");
  const isDV = answers.circumstances.includes("domestic-violence");
  const isIncarcerated = answers.circumstances.includes("incarcerated");
  const hasNoId = answers.circumstances.includes("no-id");

  const hasPassport = answers.availableDocs.includes("us-passport");
  const hasDriversLicense = answers.availableDocs.includes("drivers-license");
  const hasStateId = answers.availableDocs.includes("state-id");
  const hasBirthCert = answers.availableDocs.includes("birth-certificate");
  const hasMarriageCert = answers.availableDocs.includes("marriage-certificate");
  const hasDivorceDecree = answers.availableDocs.includes("divorce-decree");
  const hasCourtOrder = answers.availableDocs.includes("court-order");
  const hasImmigrationDoc = answers.availableDocs.includes("immigration-doc");
  const hasNoDocs = answers.availableDocs.includes("none");

  // Step: Handle blocking circumstances first
  if (hasNoId && hasNoDocs) {
    steps.push({
      order: order++,
      title: t("stepNoDocsTitle"),
      description: t("stepNoDocsDesc"),
      critical: true,
      tips: [
        t("stepNoDocsTip1"),
        t("stepNoDocsTip2"),
        t("stepNoDocsTip3"),
      ],
      link: { url: "https://mybirthcert.org", label: t("getBirthCert") },
    });
  }

  if (isHomeless) {
    steps.push({
      order: order++,
      title: t("stepHomelessTitle"),
      description: t("stepHomelessDesc"),
      tips: [
        t("stepHomelessTip1"),
        t("stepHomelessTip2"),
      ],
    });
  }

  if (isDV) {
    steps.push({
      order: order++,
      title: t("stepDVTitle"),
      description: t("stepDVDesc"),
      tips: [
        t("stepDVTip1"),
        t("stepDVTip2"),
      ],
    });
  }

  if (isIncarcerated) {
    steps.push({
      order: order++,
      title: t("stepIncarceratedTitle"),
      description: t("stepIncarceratedDesc"),
      tips: [
        t("stepIncarceratedTip1"),
        t("stepIncarceratedTip2"),
      ],
    });
  }

  // Step: Gather required documents
  steps.push({
    order: order++,
    title: t("stepGatherDocsTitle"),
    description: isNameChange
      ? t("stepGatherDocsNameChange")
      : isFirstTime
        ? t("stepGatherDocsFirstTime")
        : isCorrected
          ? t("stepGatherDocsCorrected")
          : t("stepGatherDocsReplacement"),
    tips: buildDocTips(answers, t),
  });

  // Step: Identity verification
  steps.push({
    order: order++,
    title: t("stepIdentityTitle"),
    description: t("stepIdentityDesc"),
    tips: buildIdentityTips(answers, t),
  });

  // Step: Name change evidence (if applicable)
  if (isNameChange) {
    const nameChangeTips: string[] = [];
    if (hasMarriageCert) nameChangeTips.push(t("nameChangeMarriageTip"));
    if (hasDivorceDecree) nameChangeTips.push(t("nameChangeDivorceTip"));
    if (hasCourtOrder) nameChangeTips.push(t("nameChangeCourtTip"));
    if (nameChangeTips.length === 0) {
      nameChangeTips.push(t("nameChangeNeedDoc"));
    }

    steps.push({
      order: order++,
      title: t("stepNameChangeTitle"),
      description: t("stepNameChangeDesc"),
      tips: nameChangeTips,
      link: hasMarriageCert
        ? undefined
        : { url: "https://mymarriagecert.org", label: t("getMarriageCert") },
    });
  }

  // Step: Citizenship / immigration evidence (for first-time or noncitizen)
  if (isNoncitizen || (isFirstTime && !isCitizen)) {
    steps.push({
      order: order++,
      title: t("stepImmigrationTitle"),
      description: t("stepImmigrationDesc"),
      tips: [
        t("stepImmigrationTip1"),
        t("stepImmigrationTip2"),
      ],
    });
  }

  // Step: Fill out the application (SS-5)
  steps.push({
    order: order++,
    title: t("stepFormTitle"),
    description: isMinor ? t("stepFormDescMinor") : t("stepFormDesc"),
    link: {
      url: "https://www.ssa.gov/forms/ss-5.pdf",
      label: t("downloadSS5"),
    },
    tips: [t("stepFormTip1"), t("stepFormTip2")],
  });

  // Step: Apply online or in person
  if (isReplacement && isCitizen && !isMinor) {
    // Replacement cards for US citizens 18+ can be done online
    steps.push({
      order: order++,
      title: t("stepApplyOnlineTitle"),
      description: t("stepApplyOnlineDesc"),
      link: {
        url: "https://www.ssa.gov/myaccount/",
        label: t("createSSAAccount"),
      },
      tips: [
        t("stepApplyOnlineTip1"),
        t("stepApplyOnlineTip2"),
        t("stepApplyOnlineTip3"),
      ],
      cost: t("free"),
    });
  }

  // Step: Visit SSA office (always an option, sometimes the only option)
  steps.push({
    order: order++,
    title: t("stepVisitOfficeTitle"),
    description:
      isReplacement && isCitizen && !isMinor
        ? t("stepVisitOfficeDescOptional")
        : t("stepVisitOfficeDesc"),
    link: {
      url: "https://secure.ssa.gov/ICON/main.jsp",
      label: t("findOffice"),
    },
    tips: [
      t("stepVisitOfficeTip1"),
      t("stepVisitOfficeTip2"),
      t("stepVisitOfficeTip3"),
    ],
    cost: t("free"),
    estimatedTime: t("stepVisitOfficeTime"),
  });

  // Step: What to expect
  steps.push({
    order: order++,
    title: t("stepExpectTitle"),
    description: t("stepExpectDesc"),
    estimatedTime: t("stepExpectTime"),
    tips: [t("stepExpectTip1"), t("stepExpectTip2")],
  });

  // Step: Cross-links
  const crossTips: string[] = [];
  if (isNameChange) {
    crossTips.push(t("crossLinkBirthCert"));
  }
  crossTips.push(t("crossLinkStateId"));

  steps.push({
    order: order++,
    title: t("stepNextStepsTitle"),
    description: t("stepNextStepsDesc"),
    tips: crossTips,
  });

  return steps;
}

function buildDocTips(
  answers: IntakeAnswers,
  t: (key: string) => string
): string[] {
  const tips: string[] = [];
  const isCitizen = answers.citizenship === "citizen";

  if (isCitizen) {
    tips.push(t("docCitizenshipProof"));
  } else {
    tips.push(t("docImmigrationProof"));
  }

  if (answers.ageGroup === "under-18") {
    tips.push(t("docParentId"));
    tips.push(t("docMinorAge"));
  }

  tips.push(t("docOriginals"));

  return tips;
}

function buildIdentityTips(
  answers: IntakeAnswers,
  t: (key: string) => string
): string[] {
  const tips: string[] = [];

  if (answers.availableDocs.includes("us-passport")) {
    tips.push(t("idPassport"));
  } else if (
    answers.availableDocs.includes("drivers-license") ||
    answers.availableDocs.includes("state-id")
  ) {
    tips.push(t("idDriversLicense"));
  } else if (answers.availableDocs.includes("birth-certificate")) {
    tips.push(t("idBirthCert"));
  } else {
    tips.push(t("idAlternative"));
  }

  tips.push(t("idMustBeCurrent"));

  return tips;
}
