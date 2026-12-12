import { useTranslation } from 'react-i18next';
import SEO from '../components/SEO';
import { seoFor } from '../seo/pages'; 

export default function TerapiProgrami() {
  const { t } = useTranslation();

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "MedicalProcedure",
    "name": "İşitsel Rehabilitasyon Programı",
    "description": "İşitme kaybı olan bireyler için kişiselleştirilmiş işitsel rehabilitasyon ve terapi programları. İşitme cihazı kullanımını destekleme ve iletişim becerilerini geliştirme.",
    "procedureType": "Rehabilitation",
    "bodyLocation": "Ear",
    "medicalSpecialty": "Otolaryngology" // Kulak Burun Boğaz
  };

  return (
    <>
      <SEO {...seoFor("/terapi-programi")} structuredData={structuredData} />
      <div className="min-h-screen bg-mist relative overflow-hidden">
        {/* Main Content */}
        <section id="isitme-rehabilitasyonu" className="max-w-6xl mx-auto my-12 bg-white rounded-xl shadow-md text-gray-800 p-8 md:p-12">
          <h1 className="text-3xl font-semibold text-blue-900 border-l-4 border-blue-900 pl-3 mb-6">
            {t("therapyPage.title")}
          </h1>

          <div className="flex flex-col lg:flex-row gap-8 items-start">
            {/* Text Column */}
            <div className="flex-1 space-y-6">
              <p>{t("therapyPage.paragraph1")}</p>
              <p>{t("therapyPage.paragraph2")}</p>
              <p>{t("therapyPage.paragraph3")}</p>
              <p>{t("therapyPage.paragraph4")}</p>
              <span className="text-red-700 font-semibold block">
                {t("therapyPage.warning")}
              </span>
            </div>

            {/* Image Column */}
            <div className="flex-1 flex justify-end">
              <img loading="lazy" decoding="async"
                src="/images/kid.webp"
                alt={t("therapyPage.imageAlt")}
                className="max-w-full h-auto rounded-lg shadow-md"
              />
            </div>
          </div>
        </section>
      </div> 
    </>
  );
}
