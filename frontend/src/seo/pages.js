// One place for every page's search snippet. The pages read it through the SEO component (browser), and
// scripts/prerender.mjs writes the same tags into each page's HTML at build time, so crawlers that do not run
// JavaScript (Bing, ChatGPT, link previews) see the real title, description and canonical.
//
// The build needs every export below (SITE_URL, SITE_NAME, DEFAULT_OG_IMAGE, PAGES, NOT_FOUND, BUSINESS, seoFor):
// scripts/prerender.mjs and src/entry-server.jsx import them. Removing one breaks every deploy.
//
// Wording rules (owner, 2026-11-25): no device brand or model names (medical device advertising rules), no
// superlatives or guarantees, no try-before-you-buy, and the clinic test is not called free. The online test
// on this site is free, so it may say so. The clinic is SGK-contracted (confirmed 2026-11-25).

export const SITE_URL = "https://www.selaleisitme.com";
export const SITE_NAME = "Selale İşitme Cihazları";
// The company name (owner, 2026-12-12), written with a plain S. "Sarıyer" is the location, never part of the name, and the
// company is not called "İşitme Merkezi" or "İşitme Cihazı Merkezi".
export const COMPANY_NAME = "SELALE İŞİTME CİHAZLARI";
export const COMPANY_SUFFIX = "San. ve Tic. AŞ.";
export const DEFAULT_OG_IMAGE = "/images/anasayfaBigPic.jpeg";

export const PAGES = {
  "/": {
    title: "Selale İşitme Cihazları | Sarıyer'de İşitme Cihazı ve İşitme Testi",
    description:
      "SGK anlaşmalı işitme merkezi. Sarıyer'de işitme testi, kulağınıza özel kalıpla işitme cihazı uygulaması, bakım ve adaptasyon takibi. ☎ 0532 275 24 14",
    ogImage: DEFAULT_OG_IMAGE,
  },
  "/randevu": {
    title: "İşitme Testi Randevusu | Selale İşitme Cihazları, Sarıyer",
    description: "Sarıyer'de, Selale İşitme Cihazları'nda işitme testi ve değerlendirme için online randevu talebinizi oluşturun.",
  },
  "/urun-katalogu": {
    title: "İşitme Cihazı Modelleri | Selale İşitme Cihazları, Sarıyer",
    description:
      "Kanal içi, kulak arkası, şarjlı ve Bluetooth işitme cihazı tiplerinin özelliklerini inceleyin; size uygun tipi testten sonra birlikte seçelim.",
    ogImage: "/images/products/SR_Li_8.png",
  },
  "/kulak-kalibi": {
    title: "İşitme Cihazı Aksesuarları ve Kalıp | Selale İşitme Cihazları",
    description:
      "İşitme cihazı pilleri, kulak uçları, filtreler ve hortumlar; kulağınızdan ölçü alarak hazırladığımız size özel kalıp. ☎ 0532 275 24 14",
  },
  "/terapi-programi": {
    title: "İşitsel Rehabilitasyon ve Kulak Çınlaması | Selale İşitme Cihazları",
    description:
      "İşitme cihazına alışmayı destekleyen işitsel rehabilitasyon, kulak çınlaması programı ve kişiye özel takip süreci. Randevu: 0532 275 24 14",
    ogImage: "/images/kid.png",
  },
  "/odeme-planlari": {
    title: "SGK Anlaşmalı İşitme Cihazı ve Ödeme | Selale İşitme Cihazları",
    description:
      "SGK anlaşmalı merkezimizde SGK katkısıyla işitme cihazı alma süreci ve ödeme seçenekleri. Ayrıntılar için Sarıyer merkezimizi arayın.",
  },
  "/audio-servis": {
    title: "İşitme Cihazı Telefon Uygulamaları | Selale İşitme Cihazları",
    description:
      "İşitme cihazınızı telefondan yönetin: ses ve program ayarı, pil durumu, kayıp cihazı bulma. Kurulumda yardımcı oluyoruz.",
    ogImage: "/images/products/hearing-aid-app.jpg",
  },
  "/hakkimizda": {
    title: "Hakkımızda | Selale İşitme Cihazları, Sarıyer",
    description:
      "Selale İşitme Cihazları; Sarıyer'de işitme değerlendirmesi, kulağa özel kalıp, işitme cihazı uygulaması ve satış sonrası bakımla hizmet verir.",
  },
  "/isitme-testi": {
    title: "Sarıyer'de İşitme Testi | Selale İşitme Cihazları",
    description:
      "Kliniğimizde işitme testi: nasıl yapılır, odyogram nasıl okunur, ne zaman test yaptırmalı. Ayrıntılı testler ücretlidir; bilgi için arayın. ☎ 0532 275 24 14",
  },
  "/online-test": {
    title: "Ücretsiz Online İşitme Testi | Selale İşitme Cihazları",
    description:
      "Birkaç dakikalık ücretsiz online işitme testiyle işitmenizi kontrol edin; sonucu merkezimizde ayrıntılı testle değerlendirelim.",
    ogImage: "/images/IC.png",
  },
};

export const NOT_FOUND = {
  title: "Sayfa bulunamadı | Selale İşitme Cihazları",
  description: "Aradığınız sayfa bulunamadı. Anasayfaya dönebilir ya da bizi arayabilirsiniz: 0532 275 24 14",
};

// The clinic as Google's local results know it. Read by the home page and written into every page's HTML.
export const BUSINESS = {
  "@context": "https://schema.org",
  "@type": "MedicalBusiness",
  "@id": `${SITE_URL}/#business`,
  name: SITE_NAME,
  legalName: `${COMPANY_NAME} ${COMPANY_SUFFIX}`,
  alternateName: "Şelale İşitme Cihazları", // the spelling on the shop sign and the Google listing; not shown on the page
  description:
    "Selale İşitme Cihazları, İstanbul Sarıyer'de hizmet veren SGK anlaşmalı bir işitme merkezidir. İşitme değerlendirmesi, işitme cihazı uygulaması, kulağa özel kalıp, cihaz bakım ve onarımı, adaptasyon takibi ve işitsel rehabilitasyon hizmetleri sunar.",
  url: `${SITE_URL}/`,
  telephone: "+905322752414",
  email: "selaleisitme@gmail.com",
  image: `${SITE_URL}/images/logo-s.png`,
  logo: `${SITE_URL}/images/logo-s.png`,
  hasMap: "https://maps.app.goo.gl/BXqB7sb4okM2u4hD9",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Merkez Mahallesi, Şehit Mithat Yılmaz Caddesi No:47 D:7",
    addressLocality: "Sarıyer",
    postalCode: "34396",
    addressRegion: "İstanbul",
    addressCountry: "TR",
  },
  // From the Google Business Profile listing, so the map pin and this page agree.
  geo: { "@type": "GeoCoordinates", latitude: 41.1691916, longitude: 29.0552123 },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:00",
      closes: "18:00",
    },
  ],
  areaServed: [
    { "@type": "City", name: "İstanbul" },
    { "@type": "AdministrativeArea", name: "Sarıyer" },
  ],
  medicalSpecialty: "Audiology",
  availableService: [
    { "@type": "Service", name: "İşitme değerlendirmesi", url: `${SITE_URL}/isitme-testi` },
    { "@type": "Service", name: "İşitme cihazı uygulaması" },
    { "@type": "Service", name: "Kulağa özel kalıp", url: `${SITE_URL}/kulak-kalibi` },
    { "@type": "Service", name: "İşitme cihazı bakım ve onarımı" },
    { "@type": "Service", name: "İşitsel rehabilitasyon" },
  ],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+905322752414",
    contactType: "customer service",
    availableLanguage: ["Turkish"],
  },
  knowsAbout: [
    "İşitme cihazları",
    "İşitme değerlendirmesi",
    "İşitsel rehabilitasyon",
    "İşitme cihazı bakımı",
    "İşitme sağlığı",
  ],
};

export function seoFor(path) {
  return PAGES[path] ?? NOT_FOUND;
}
