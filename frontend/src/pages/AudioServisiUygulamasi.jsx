import { useTranslation } from 'react-i18next';
import SEO from '../components/SEO';
import { seoFor } from '../seo/pages';

export default function AudioServis() {
  const { t } = useTranslation();
  

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "İşitme Cihazı Mobil Uygulamaları",
    "applicationCategory": "HealthApplication",
    "operatingSystem": ["iOS", "Android"],
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "TRY"
    },
    "description": "İşitme cihazlarınızı akıllı telefonunuzdan kontrol edin. Ses ayarları, program değiştirme, kayıp cihaz bulma ve daha fazlası.",
    "featureList": [
      "Uzaktan kumanda",
      "Ses düzeyi ayarı",
      "Program değiştirme",
      "Batarya seviyesi görüntüleme",
      "Kayıp cihaz bulma",
      "Bluetooth bağlantısı",
      "Müzik ve telefon aktarımı"
    ],
    "provider": {
      "@type": "MedicalBusiness",
      "name": "Selale İşitme Cihazları"
    }
  };

  const app1Features = t("audioServis.app1.features", { returnObjects: true }) || [];
  const app2Features = t("audioServis.app2.features", { returnObjects: true }) || [];
  const app3Features = t("audioServis.app3.features", { returnObjects: true }) || [];

  return (
    <>
      <SEO {...seoFor("/audio-servis")} structuredData={structuredData} />

      <div className="min-h-screen bg-mist relative overflow-hidden">
        {/* Main Content */}
        <div className="py-16 px-4 md:px-12 text-gray-800 max-w-7xl mx-auto">
          <h1 className="text-5xl font-bold text-center mb-8 text-blue-900">{t("audioServis.title")}</h1>
          <p className="text-lg text-center mb-16 max-w-3xl mx-auto">
            {t("audioServis.intro")}
          </p>

          {/* App 1 */}
          <div className="grid md:grid-cols-2 gap-10 items-center mb-24 border-b border-gray-100 pb-12">
            <div>
              <img loading="lazy" decoding="async"
                src="/images/products/hearing-aid-app.jpg"
                alt={t("audioServis.app1.imageAlt")}
                className="rounded-lg shadow-lg mx-auto w-full max-w-md object-cover"
              />
            </div>

            <div className="space-y-5">
              <h2 className="text-3xl font-bold text-blue-900">{t("audioServis.app1.title")}</h2>
              <p className="text-gray-600 text-lg">
                {t("audioServis.app1.description")}
              </p>
              <h3 className="text-xl font-semibold">{t("audioServis.app1.featuresTitle")}</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                {Array.isArray(app1Features) && app1Features.map((feat, i) => (
                  <li key={i}>{feat}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* App 2 */}
          <div className="grid md:grid-cols-2 gap-10 items-center mb-24 border-b border-gray-100 pb-12">
            <div className="md:order-2">
              <img loading="lazy" decoding="async"
                src="/images/products/wp2.jpg"
                alt={t("audioServis.app2.imageAlt")}
                className="rounded-lg shadow-lg mx-auto w-full max-w-md object-cover"
              />
            </div>

            <div className="space-y-6 md:order-1">
              <h2 className="text-3xl font-bold text-blue-900">{t("audioServis.app2.title")}</h2>
              <p className="text-gray-600 text-lg">
                {t("audioServis.app2.description")}
              </p>
              
              <h3 className="text-xl font-semibold">{t("audioServis.app2.featuresTitle")}</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                {Array.isArray(app2Features) && app2Features.map((feat, i) => (
                  <li key={i}>{feat}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* App 3 */}
          <div className="grid md:grid-cols-2 gap-10 items-center mb-24">
            <div>
              <img loading="lazy" decoding="async"
                src="/images/products/hearing-aid-app.jpg"
                alt={t("audioServis.app3.imageAlt")}
                className="rounded-lg shadow-lg mx-auto w-full max-w-md object-cover"
              />
            </div>

            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-blue-900">{t("audioServis.app3.title")}</h2>
              <p className="text-gray-600 text-lg">
                {t("audioServis.app3.description")}
              </p>
              
              <h3 className="text-xl font-semibold">{t("audioServis.app3.featuresTitle")}</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                {Array.isArray(app3Features) && app3Features.map((feat, i) => (
                  <li key={i}>{feat}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div> 
    </>
  );
}
