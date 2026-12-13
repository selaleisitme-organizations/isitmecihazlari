import { Check, Ear } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import SEO from '../components/SEO';
import { seoFor } from '../seo/pages';

// "Aksesuarlar": photos of the accessories, then "Kulağınıza Özel Kalıp", the clinic's main difference from other
// centres (a mould made from an impression of the patient's ear instead of a ready-made, numbered dome). Texts live in
// locales/*.json under accessoriesPage and earMouldPage. The address stays /kulak-kalibi, as Google knows it.
// No device brand or model names, also not inside the photos (medical device advertising rules): they were painted out.
const PHOTOS = [
  ["pil-1", "batteries"], ["pil-2", "batteries"], ["hoparlor-1", "receiver"], ["hoparlor-2", "receiver"],
  ["kulak-ucu-1", "earTip"], ["kulak-ucu-2", "earTip"], ["kulak-ucu-3", "earTip"],
  ["mantar-1", "earTip"], ["mantar-2", "earTip"], ["mantar-3", "earTip"],
  ["filtre-1", "filter"], ["filtre-2", "filter"], ["filtre-3", "filter"], ["filtre-4", "filter"],
  ["hortum-1", "tube"], ["hortum-2", "tube"], ["hortum-3", "tube"], ["hortum-4", "tube"],
  ["adaptor", "adaptor"], ["boynuz", "earhook"], ["klips", "clip"],
];

export default function KulakKalibi() {
  const { t } = useTranslation();
  const list = (key) => t(`earMouldPage.${key}`, { returnObjects: true });

  return (
    <>
      <SEO {...seoFor("/kulak-kalibi")} />
      <div className="min-h-screen bg-mist relative overflow-hidden">
        <main className="max-w-5xl mx-auto my-12 px-6 bg-white rounded-xl shadow-md text-gray-800 p-8 md:p-12">
          <p className="text-sm font-semibold tracking-widest uppercase text-blue-700 mb-3">{t("earMouldPage.eyebrow")}</p>
          <h1 className="text-3xl md:text-4xl font-extrabold text-blue-900 border-l-4 border-blue-900 pl-4 mb-8">
            {t("accessoriesPage.title")}
          </h1>

          <ul className="mb-16 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {PHOTOS.map(([file, name]) => (
              <li key={file} className="aspect-square rounded-xl border border-gray-200 bg-white p-3 transition-shadow hover:shadow-md">
                <img
                  src={`/images/accessories/${file}.webp`}
                  alt={t(`accessoriesPage.photos.${name}`)}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full rounded-lg object-contain"
                />
              </li>
            ))}
          </ul>

          <h2 className="text-2xl md:text-3xl font-extrabold text-blue-900 mb-4">{t("earMouldPage.title")}</h2>
          <p className="text-lg leading-relaxed text-gray-700 mb-12">{t("earMouldPage.intro")}</p>

          <section className="mb-12" aria-labelledby="kalip-nedir">
            <h2 id="kalip-nedir" className="text-2xl font-bold text-blue-900 mb-4 flex items-center gap-2">
              <Ear className="w-6 h-6" aria-hidden="true" />
              {t("earMouldPage.whatTitle")}
            </h2>
            <p className="text-lg leading-relaxed text-gray-700">{t("earMouldPage.whatText")}</p>
          </section>

          <section className="mb-12" aria-labelledby="kalip-fark">
            <h2 id="kalip-fark" className="text-2xl font-bold text-blue-900 mb-6">{t("earMouldPage.compareTitle")}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-xl border border-gray-200 bg-gray-50 p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4">{t("earMouldPage.readyTitle")}</h3>
                <ul className="space-y-3">
                  {list("readyPoints").map((point) => (
                    <li key={point} className="text-gray-700 leading-relaxed">{point}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border-2 border-blue-900 bg-blue-50 p-6">
                <h3 className="text-xl font-bold text-blue-900 mb-4">{t("earMouldPage.customTitle")}</h3>
                <ul className="space-y-3">
                  {list("customPoints").map((point) => (
                    <li key={point} className="flex gap-3 text-gray-800 leading-relaxed">
                      <Check className="w-5 h-5 mt-1 flex-none text-blue-900" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section className="mb-12" aria-labelledby="kalip-surec">
            <h2 id="kalip-surec" className="text-2xl font-bold text-blue-900 mb-6">{t("earMouldPage.stepsTitle")}</h2>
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

          <section className="mb-12" aria-labelledby="kalip-cihaz">
            <h2 id="kalip-cihaz" className="text-2xl font-bold text-blue-900 mb-4">{t("earMouldPage.devicesTitle")}</h2>
            <p className="text-lg leading-relaxed text-gray-700">{t("earMouldPage.devicesText")}</p>
          </section>

          <section className="mb-12" aria-labelledby="kalip-bakim">
            <h2 id="kalip-bakim" className="text-2xl font-bold text-blue-900 mb-4">{t("earMouldPage.careTitle")}</h2>
            <ul className="list-disc pl-6 space-y-2 text-gray-700 leading-relaxed">
              {list("carePoints").map((point) => <li key={point}>{point}</li>)}
            </ul>
          </section>

          <section className="rounded-xl bg-blue-900 text-white p-8 text-center">
            <h2 className="text-2xl font-bold mb-3">{t("earMouldPage.ctaTitle")}</h2>
            <p className="text-blue-100 mb-6">{t("earMouldPage.ctaText")}</p>
            <div className="flex flex-wrap justify-center gap-3">
              <a href="/randevu" className="px-6 py-3 rounded-lg bg-white text-blue-900 font-semibold">
                {t("earMouldPage.ctaButton")}
              </a>
              <a href="tel:+905322752414" className="px-6 py-3 rounded-lg border border-white font-semibold">
                {t("earMouldPage.ctaPhone")}
              </a>
            </div>
          </section>
        </main>
      </div>
    </>
  );
}
