import { getTranslations, setRequestLocale } from "next-intl/server";

export default async function ForOrganizationsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("ForOrgs");

  return (
    <main className="px-4 py-8 sm:py-12 max-w-3xl mx-auto">
      <h1 className="text-2xl sm:text-3xl font-bold mb-2">{t("title")}</h1>
      <p className="text-slate-500 mb-10">{t("subtitle")}</p>

      {/* What this tool does */}
      <section className="mb-12">
        <h2 className="text-xl font-bold mb-4">{t("whatTitle")}</h2>
        <div className="bg-teal-50 border border-teal-200 rounded-xl p-6">
          <ul className="space-y-3 text-teal-800">
            <li>{t("what1")}</li>
            <li>{t("what2")}</li>
            <li>{t("what3")}</li>
            <li>{t("what4")}</li>
          </ul>
        </div>
      </section>

      {/* Who uses this */}
      <section className="mb-12">
        <h2 className="text-xl font-bold mb-4">{t("whoTitle")}</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { title: t("whoShelters"), desc: t("whoSheltersDesc") },
            { title: t("whoLegalAid"), desc: t("whoLegalAidDesc") },
            { title: t("whoReentry"), desc: t("whoReentryDesc") },
            { title: t("whoImmigration"), desc: t("whoImmigrationDesc") },
          ].map((item) => (
            <div
              key={item.title}
              className="bg-white border border-slate-200 rounded-xl p-5"
            >
              <h3 className="font-semibold mb-1">{item.title}</h3>
              <p className="text-sm text-slate-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Sister sites */}
      <section className="mb-12">
        <h2 className="text-xl font-bold mb-4">{t("sisterTitle")}</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <a
            href="https://mybirthcert.org"
            target="_blank"
            rel="noopener noreferrer"
            className="block bg-blue-50 border border-blue-200 rounded-xl p-5 hover:border-blue-400 transition-colors"
          >
            <p className="font-bold text-blue-800">{t("sisterBirth")}</p>
            <p className="text-sm text-blue-600">{t("sisterBirthDesc")}</p>
          </a>
          <a
            href="https://mymarriagecert.org"
            target="_blank"
            rel="noopener noreferrer"
            className="block bg-rose-50 border border-rose-200 rounded-xl p-5 hover:border-rose-400 transition-colors"
          >
            <p className="font-bold text-rose-800">{t("sisterMarriage")}</p>
            <p className="text-sm text-rose-600">{t("sisterMarriageDesc")}</p>
          </a>
        </div>
      </section>

      {/* Help us improve */}
      <section className="bg-slate-50 rounded-xl p-6 border border-slate-200">
        <h2 className="text-xl font-bold mb-2">{t("contributeTitle")}</h2>
        <p className="text-slate-600 mb-4">{t("contributeDesc")}</p>
        <a
          href="https://github.com/gralston/social"
          target="_blank"
          rel="noopener noreferrer"
          className="text-teal-700 hover:text-teal-900 font-medium underline"
        >
          {t("contributeLink")}
        </a>
      </section>
    </main>
  );
}
