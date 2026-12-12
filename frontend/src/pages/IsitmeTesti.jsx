import { Check, Headphones } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import SEO from '../components/SEO';
import { seoFor } from '../seo/pages';

// "Kliniğimizde İşitme Testi": what the in-clinic test involves and when to have one. Texts in locales/*.json under
// hearingTestPage. Price wording (owner, 2026-11-28): detailed
// tests are paid; the page does not say whether the basic test is free.
export default function IsitmeTesti() {
  const { t } = useTranslation();
  const list = (key) => t(`hearingTestPage.${key}`, { returnObjects: true });

  return (
    <>
      <SEO {...seoFor("/isitme-testi")} />
      <div className="min-h-screen bg-mist relative overflow-hidden">
        <main className="max-w-5xl mx-auto my-12 px-6 bg-white rounded-xl shadow-md text-gray-800 p-8 md:p-12">
          <p className="text-sm font-semibold tracking-widest uppercase text-blue-700 mb-3">{t("hearingTestPage.eyebrow")}</p>
          <h1 className="text-3xl md:text-4xl font-extrabold text-blue-900 border-l-4 border-blue-900 pl-4 mb-8">
            {t("hearingTestPage.title")}
          </h1>
          <p className="text-lg leading-relaxed text-gray-700 mb-12">{t("hearingTestPage.intro")}</p>

          <section className="mb-12" aria-labelledby="test-ne-zaman">
            <h2 id="test-ne-zaman" className="text-2xl font-bold text-blue-900 mb-4">{t("hearingTestPage.signsTitle")}</h2>
            <ul className="space-y-3">
              {list("signs").map((sign) => (
                <li key={sign} className="flex gap-3 text-gray-800 leading-relaxed">
                  <Check className="w-5 h-5 mt-1 flex-none text-blue-900" aria-hidden="true" />
                  <span>{sign}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="mb-12" aria-labelledby="test-nasil">
            <h2 id="test-nasil" className="text-2xl font-bold text-blue-900 mb-6 flex items-center gap-2">
              <Headphones className="w-6 h-6" aria-hidden="true" />
              {t("hearingTestPage.stepsTitle")}
            </h2>
            <ol className="space-y-5">
              {list("steps").map((step, index) => (
                <li key={step.title} className="flex gap-4">
                  <span className="flex-none w-9 h-9 rounded-full bg-blue-900 text-white font-bold flex items-center justify-center">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">{step.title}</h3>
                    <p className="text-gray-700 leading-relaxed">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className="mb-12" aria-labelledby="test-odyogram">
            <h2 id="test-odyogram" className="text-2xl font-bold text-blue-900 mb-4">{t("hearingTestPage.resultTitle")}</h2>
            <p className="text-lg leading-relaxed text-gray-700">{t("hearingTestPage.resultText")}</p>
          </section>

          <section className="mb-12" aria-labelledby="test-gelirken">
            <h2 id="test-gelirken" className="text-2xl font-bold text-blue-900 mb-4">{t("hearingTestPage.bringTitle")}</h2>
            <ul className="list-disc pl-6 space-y-2 text-gray-700 leading-relaxed">
              {list("bring").map((item) => <li key={item}>{item}</li>)}
            </ul>
            <p className="mt-6 rounded-lg border-l-4 border-blue-900 bg-blue-50 p-4 text-gray-800">{t("hearingTestPage.priceNote")}</p>
          </section>

          <section className="mb-12 rounded-xl border border-gray-200 bg-gray-50 p-6" aria-labelledby="test-online">
            <h2 id="test-online" className="text-xl font-bold text-blue-900 mb-2">{t("hearingTestPage.onlineTitle")}</h2>
            <p className="text-gray-700 mb-4">{t("hearingTestPage.onlineText")}</p>
            <a href="/online-test" className="inline-block px-5 py-3 rounded-lg border border-blue-900 text-blue-900 font-semibold transition hover:scale-105 hover:bg-blue-900 hover:text-white hover:shadow-lg">
              {t("hearingTestPage.onlineButton")}
            </a>
          </section>

          <section className="rounded-xl bg-blue-900 text-white p-8 text-center">
            <h2 className="text-2xl font-bold mb-3">{t("hearingTestPage.ctaTitle")}</h2>
            <p className="text-blue-100 mb-6">{t("hearingTestPage.ctaText")}</p>
            <div className="flex flex-wrap justify-center gap-3">
              <a href="/randevu" className="px-6 py-3 rounded-lg bg-white text-blue-900 font-semibold">
                {t("hearingTestPage.ctaButton")}
              </a>
              <a href="tel:+905322752414" className="px-6 py-3 rounded-lg border border-white font-semibold">
                {t("hearingTestPage.ctaPhone")}
              </a>
            </div>
          </section>
        </main>
      </div>
    </>
  );
}
