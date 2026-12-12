import { Target, Zap, Heart } from 'lucide-react';
import SEO from '../components/SEO';
import { seoFor } from '../seo/pages';
import { useTranslation } from 'react-i18next';

export default function Hakkimizda() { 
  const { t } = useTranslation();

  return (
    <>
    <SEO {...seoFor("/hakkimizda")} />
    <div className="min-h-screen bg-mist relative overflow-hidden">
      {/* Ana İçerik */}
      <section id="hakkimizda-icerik" className="max-w-6xl mx-auto my-12 px-6 bg-white rounded-xl shadow-md text-gray-800 p-8 md:p-12">
        <h1 className="text-3xl md:text-4xl font-extrabold text-blue-900 border-l-4 border-blue-900 pl-4 mb-10">
          {t("aboutPage.title")}
        </h1>
        <p className="text-lg leading-relaxed text-gray-700 mb-10">
          {t("aboutPage.intro")}
        </p>

        {/* 1. KURUCU PROFİLİ VE FOTOĞRAF */}
        <div className="flex flex-col md:flex-row items-center gap-8 mb-12 border-b pb-8 border-gray-100">
          <div className="flex flex-col items-center">
            <div className="relative h-96 rounded-2xl shadow-2xl overflow-hidden mb-4">
              <img loading="lazy" decoding="async"
                src="/images/Hakkimizda.webp" 
                alt={t("aboutPage.founderPhotoAlt")}
                className="object-cover w-full h-full transition-transform duration-500 hover:scale-105"
              />
            </div>
            <h3 className="text-2xl font-bold text-blue-800">{t("aboutPage.founderName")}</h3>
          </div>
          
          <div className="flex-1 text-center md:text-left">
            <h3 className="text-2xl font-bold text-blue-800 mb-5">{t("aboutPage.founderMessageTitle")}</h3>
            <p className="text-lg leading-relaxed italic text-gray-700">
              {t("aboutPage.founderMessage")}
            </p>
          </div>
        </div>

        {/* 2. VİZYONUMUZ VE MİSYONUMUZ */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start mb-12 border-b pb-8 border-gray-100">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-blue-900 mb-4 flex items-center gap-2">
              <Zap className="w-6 h-6 text-blue-900" />
              {t("aboutPage.missionTitle")}
            </h3>
            <p className="text-lg leading-relaxed text-gray-700">
              {t("aboutPage.missionText")}
            </p>
          </div>
          
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-blue-900 mb-4 flex items-center gap-2">
              <Target className="w-6 h-6 text-blue-900" />
              {t("aboutPage.visionTitle")}
            </h3>
            <p className="text-lg leading-relaxed text-gray-700">
              {t("aboutPage.visionText")}
            </p>
          </div>
        </div>

        {/* 3. TEMEL DEĞERLERİMİZ */}
        <div className="mt-8">
          <h3 className="text-2xl font-bold text-blue-900 mb-6 flex items-center gap-2">
            <Heart className="w-6 h-6 text-red-600" />
            {t("aboutPage.valuesTitle")}
          </h3>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <li className="p-4 bg-blue-50 rounded-xl shadow-md border-t-4 border-blue-500 hover:shadow-lg transition">
              <strong className="text-blue-700 block mb-1">{t("aboutPage.technologyValue")}</strong> 
              <p className="text-sm text-gray-600">{t("aboutPage.technologyDescription")}</p>
            </li>
            <li className="p-4 bg-blue-50 rounded-xl shadow-md border-t-4 border-blue-500 hover:shadow-lg transition">
              <strong className="text-blue-700 block mb-1">{t("aboutPage.trustValue")}</strong> 
              <p className="text-sm text-gray-600">{t("aboutPage.trustDescription")}</p>
            </li>
            <li className="p-4 bg-blue-50 rounded-xl shadow-md border-t-4 border-blue-500 hover:shadow-lg transition">
              <strong className="text-blue-700 block mb-1">{t("aboutPage.personalizedValue")}</strong> 
              <p className="text-sm text-gray-600">{t("aboutPage.personalizedDescription")}</p>
            </li>
          </ul>
        </div>
      </section>
    </div>
    </>
  );
}
