"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export default function QuickPage() {
  const t = useTranslations("Quick");

  return (
    <main className="px-4 py-8 sm:py-12 max-w-2xl mx-auto">
      <h1 className="text-2xl sm:text-3xl font-bold mb-2">{t("title")}</h1>
      <p className="text-slate-500 mb-8">{t("subtitle")}</p>

      {/* Request type cards */}
      <div className="space-y-4 mb-8">
        {/* Replacement */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
          <h2 className="font-bold text-lg text-teal-800 mb-2">
            {t("replacementTitle")}
          </h2>
          <p className="text-slate-600 text-sm mb-4">
            {t("replacementDesc")}
          </p>
          <div className="space-y-2 text-sm">
            <p>
              <span className="font-medium">{t("onlineLabel")}:</span>{" "}
              <a
                href="https://www.ssa.gov/myaccount/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-teal-700 underline hover:text-teal-900"
              >
                {t("ssaMyAccount")}
              </a>{" "}
              {t("replacementOnlineNote")}
            </p>
            <p>
              <span className="font-medium">{t("inPersonLabel")}:</span>{" "}
              <a
                href="https://secure.ssa.gov/ICON/main.jsp"
                target="_blank"
                rel="noopener noreferrer"
                className="text-teal-700 underline hover:text-teal-900"
              >
                {t("findOffice")}
              </a>
            </p>
            <p>
              <span className="font-medium">{t("formLabel")}:</span>{" "}
              <a
                href="https://www.ssa.gov/forms/ss-5.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="text-teal-700 underline hover:text-teal-900"
              >
                {t("ss5Form")}
              </a>
            </p>
            <p>
              <span className="font-medium">{t("costLabel")}:</span>{" "}
              {t("free")}
            </p>
            <p>
              <span className="font-medium">{t("timeLabel")}:</span>{" "}
              {t("processingTime")}
            </p>
          </div>
        </div>

        {/* Name Change */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
          <h2 className="font-bold text-lg text-teal-800 mb-2">
            {t("nameChangeTitle")}
          </h2>
          <p className="text-slate-600 text-sm mb-4">
            {t("nameChangeDesc")}
          </p>
          <div className="space-y-2 text-sm">
            <p>
              <span className="font-medium">{t("requiredDocsLabel")}:</span>{" "}
              {t("nameChangeDocs")}
            </p>
            <p>
              <span className="font-medium">{t("howLabel")}:</span>{" "}
              {t("nameChangeHow")}
            </p>
          </div>
        </div>

        {/* First Time */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
          <h2 className="font-bold text-lg text-teal-800 mb-2">
            {t("firstTimeTitle")}
          </h2>
          <p className="text-slate-600 text-sm mb-4">
            {t("firstTimeDesc")}
          </p>
          <div className="space-y-2 text-sm">
            <p>
              <span className="font-medium">{t("requiredDocsLabel")}:</span>{" "}
              {t("firstTimeDocs")}
            </p>
            <p>
              <span className="font-medium">{t("howLabel")}:</span>{" "}
              {t("firstTimeHow")}
            </p>
          </div>
        </div>
      </div>

      {/* Need more help? */}
      <div className="text-center">
        <p className="text-slate-500 mb-4">{t("moreHelp")}</p>
        <Link
          href="/intake"
          className="inline-block bg-teal-800 text-white font-semibold px-8 py-3 rounded-lg hover:bg-teal-700 transition-colors"
        >
          {t("guidedLink")}
        </Link>
      </div>
    </main>
  );
}
