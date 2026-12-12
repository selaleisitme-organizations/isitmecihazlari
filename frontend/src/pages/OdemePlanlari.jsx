import SEO from '../components/SEO';
import { seoFor } from '../seo/pages';
import { useTranslation } from 'react-i18next';

export default function OdemePlanlari() {
  const { t } = useTranslation();
  const list = (key) => t(`sgkPage.${key}`, { returnObjects: true });

  return (
    <div className="min-h-screen bg-mist relative overflow-hidden">
      <SEO {...seoFor("/odeme-planlari")} />
      {/* Main Content */}
      <div className="py-16 px-4 md:px-12 bg-linear-to-br from-blue-50 to-blue-50 min-h-screen">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <h1 className="text-5xl md:text-6xl font-bold text-center mb-12 text-blue-900">
            {t("sgkPage.title")}
          </h1>
          
          <div className="w-full h-1 bg-linear-to-r from-transparent via-blue-900 to-transparent mb-12"></div>
          
          {/* Intro Text */}
          <p className="text-center mb-16 text-xl md:text-2xl text-blue-900 font-medium">
            {t("sgkPage.intro")}
          </p>

          {/* Info Cards */}
          <div className="space-y-8 mb-16">
            {/* Card 1 */}
            <div className="bg-white rounded-2xl shadow-lg p-8 flex items-start gap-6 hover:shadow-xl transition-shadow">
              <div className="shrink-0">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                  <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
              </div>
              <p className="text-lg text-gray-700 leading-relaxed flex-1">
                {t("sgkPage.informationCards.deviceEligibility")}
              </p>
              <div className="shrink-0">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                  <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
            </div>

            <div className="w-full h-px bg-linear-to-r from-transparent via-blue-200 to-transparent"></div>

            {/* Card 2 */}
            <div className="bg-white rounded-2xl shadow-lg p-8 flex items-start gap-6 hover:shadow-xl transition-shadow">
              <div className="shrink-0">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                  <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                </div>
              </div>
              <p className="text-lg text-gray-700 leading-relaxed flex-1">
                {t("sgkPage.informationCards.contributionDetails")}
              </p>
              <div className="shrink-0">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                  <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* SGK process, what to bring and notes (texts in locales/*.json under sgkPage) */}
          <section className="bg-white rounded-2xl shadow-lg p-8 mb-10" aria-labelledby="sgk-adimlar">
            <h2 id="sgk-adimlar" className="text-2xl md:text-3xl font-bold text-blue-900 mb-6">{t("sgkPage.stepsTitle")}</h2>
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

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            <section className="bg-white rounded-2xl shadow-lg p-8" aria-labelledby="sgk-getir">
              <h2 id="sgk-getir" className="text-xl font-bold text-blue-900 mb-4">{t("sgkPage.bringTitle")}</h2>
              <ul className="list-disc pl-6 space-y-2 text-gray-700 leading-relaxed">
                {list("bring").map((item) => <li key={item}>{item}</li>)}
              </ul>
            </section>
            <section className="bg-white rounded-2xl shadow-lg p-8" aria-labelledby="sgk-bilgi">
              <h2 id="sgk-bilgi" className="text-xl font-bold text-blue-900 mb-4">{t("sgkPage.notesTitle")}</h2>
              <ul className="list-disc pl-6 space-y-2 text-gray-700 leading-relaxed">
                {list("notes").map((item) => <li key={item}>{item}</li>)}
              </ul>
            </section>
          </div>

          {/* CTA Button */}
          <div className="text-center">
            <a
              href="https://wa.me/905322752414"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-blue-900 hover:bg-blue-800 text-white font-bold text-xl py-5 px-16 rounded-full transition transform hover:scale-105 shadow-xl"
            >
              {t("sgkPage.contactButton")}
            </a>
          </div>
        </div>
      </div>
    </div> 
  );
}
