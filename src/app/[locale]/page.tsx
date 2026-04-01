import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Home");

  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="bg-teal-800 text-white px-4 py-16 sm:py-24">
        <div className="max-w-2xl mx-auto text-center">
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight mb-4">
            {t("title")}
          </h1>
          <p className="text-lg sm:text-xl text-teal-100 mb-10 leading-relaxed">
            {t("subtitle")}
          </p>

          {/* Two paths */}
          <div className="grid sm:grid-cols-2 gap-4 max-w-xl mx-auto">
            <Link
              href="/quick"
              className="bg-white text-teal-800 rounded-xl p-6 text-left hover:bg-teal-50 transition-colors"
            >
              <p className="font-bold text-lg mb-1">{t("knowWhat")}</p>
              <p className="text-sm text-teal-600">{t("knowWhatDesc")}</p>
            </Link>
            <Link
              href="/intake"
              className="bg-teal-700 text-white rounded-xl p-6 text-left hover:bg-teal-600 transition-colors border border-teal-500"
            >
              <p className="font-bold text-lg mb-1">{t("needHelp")}</p>
              <p className="text-sm text-teal-200">{t("needHelpDesc")}</p>
            </Link>
          </div>
        </div>
      </section>

      {/* Why you might need this */}
      <section className="px-4 py-16 max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold text-center mb-12">
          {t("whyTitle")}
        </h2>
        <div className="grid sm:grid-cols-3 gap-6">
          {[
            { title: t("employment"), desc: t("employmentDesc") },
            { title: t("banking"), desc: t("bankingDesc") },
            { title: t("benefits"), desc: t("benefitsDesc") },
          ].map((item) => (
            <div key={item.title} className="text-center">
              <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
              <p className="text-slate-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Key facts */}
      <section className="bg-slate-50 px-4 py-16">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-4">
            {t("factsTitle")}
          </h2>
          <p className="text-center text-slate-600 mb-10">
            {t("factsSubtitle")}
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              t("fact1"),
              t("fact2"),
              t("fact3"),
              t("fact4"),
              t("fact5"),
              t("fact6"),
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 bg-white rounded-lg p-4 border border-slate-200"
              >
                <div className="w-2 h-2 bg-teal-600 rounded-full shrink-0" />
                <span className="text-slate-700">{item}</span>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              href="/intake"
              className="inline-block bg-teal-800 text-white font-semibold px-8 py-3 rounded-lg hover:bg-teal-700 transition-colors"
            >
              {t("getHelp")}
            </Link>
          </div>
        </div>
      </section>

      {/* Sister sites */}
      <section className="px-4 py-12">
        <div className="max-w-xl mx-auto text-center">
          <p className="text-slate-500 text-sm mb-4">{t("sisterTitle")}</p>
          <div className="grid sm:grid-cols-2 gap-4">
            <a
              href="https://mybirthcert.org"
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-blue-50 border border-blue-200 rounded-xl p-4 hover:border-blue-400 transition-colors"
            >
              <p className="font-bold text-blue-800">{t("sisterBirth")}</p>
              <p className="text-sm text-blue-600">{t("sisterBirthDesc")}</p>
            </a>
            <a
              href="https://mymarriagecert.org"
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-rose-50 border border-rose-200 rounded-xl p-4 hover:border-rose-400 transition-colors"
            >
              <p className="font-bold text-rose-800">{t("sisterMarriage")}</p>
              <p className="text-sm text-rose-600">
                {t("sisterMarriageDesc")}
              </p>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 px-4 py-8 text-center text-sm text-slate-500">
        <p className="mb-2">{t("footerDisclaimer")}</p>
        <p className="mb-4">{t("footerPrivacy")}</p>
        <div className="flex justify-center gap-4 text-slate-400">
          <Link href="/for-organizations" className="hover:text-slate-600">
            {t("footerOrgs")}
          </Link>
        </div>
      </footer>
    </main>
  );
}
