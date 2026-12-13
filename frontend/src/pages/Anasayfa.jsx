import { useState, useEffect } from 'react';
import { AudioLines, Award, Baby, BatteryCharging, BellRing, Bluetooth, Bone, Brain, Check, ChevronLeft, ChevronRight, Clock, Ear, EyeOff, Headphones, Heart, HeartHandshake, Hourglass, Mail, MapPin, MessageCircle, Orbit, Phone, ShieldCheck, Smile, Stethoscope, TrendingUp, Users, Volume2, Wrench } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import SEO from '../components/SEO';
import { Link } from 'react-router-dom';
import { HeaderLights, useChristmasSeason } from '../components/ChristmasTheme';
import CompanyName from '../components/CompanyName';
import FaqAccordion from '../components/FaqAccordion';
import WhatsAppIcon from '../components/WhatsAppIcon';
import { ADDRESS, EMAILS, MAPS_URL, PHONE_DISPLAY, PHONE_LINK, whatsappLink } from '../contact';
import { BUSINESS, seoFor } from '../seo/pages';

// Device types people recognise, with texts from nedenBiz in locales/*.json. No brand or model names.
const DEVICE_TYPES = [
  { key: 'inEar', image: '/images/products/CicDouble.webp', icon: EyeOff },
  { key: 'behindEar', image: '/images/products/btecihaz6.jpeg', icon: Ear },
  { key: 'rechargeable', image: '/images/products/RLi8.webp', icon: BatteryCharging },
  { key: 'bluetooth', image: '/images/products/SR_Li_8.webp', icon: Bluetooth },
];

const ICON_TILE = 'flex flex-none items-center justify-center rounded-xl bg-mist text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-white';
const SERVICE_ICONS = [AudioLines, MessageCircle, Stethoscope, Wrench];
const PROBLEM_ICONS = [BellRing, Hourglass, Volume2, Orbit, Bone, Baby];
const BENEFIT_ICONS = [Brain, HeartHandshake, Smile];

export default function Anasayfa() {
  const { t } = useTranslation();
  const christmasSeason = useChristmasSeason();
  const [currentTestImage, setCurrentTestImage] = useState(0);
  const [currentHeaderImage, setCurrentHeaderImage] = useState(0);
  const [currentCarouselIndex, setCurrentCarouselIndex] = useState(0);
  const [currentLocationImage, setCurrentLocationImage] = useState(0);

  const testImages = [
    '/images/hastaTest.webp', 
    '/images/HearingTest.webp', 
  ];
  // Photos of the center's storefront; each one opens the location in Google Maps.
  const locationImages = [
    '/images/LocationSign.webp',
    '/images/Location2.webp',
  ];
  const nextLocationImage = () => setCurrentLocationImage((i) => (i + 1) % locationImages.length);
  const prevLocationImage = () => setCurrentLocationImage((i) => (i - 1 + locationImages.length) % locationImages.length);

  const headerImages = [
    '/images/anasayfaBigPic.webp',
    '/images/hastaTest.webp',
    '/images/waterfall.webp'
  ];
  
  const carouselImages = [
    '/images/H1.webp',
    '/images/H2.webp',
    '/images/H3.webp',
    '/images/H4.webp',
    '/images/H5.webp',
  ];
  const slideInterval = 5000;

  // Header image rotation
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentHeaderImage(prev => (prev + 1) % headerImages.length);
    }, slideInterval);
    return () => clearInterval(timer);
  }, []);
  
  // Test images rotation
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestImage(prevIndex => (prevIndex + 1) % testImages.length);
    }, slideInterval);
    return () => clearInterval(timer);
  }, [testImages.length]);

  // Carousel rotation
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentCarouselIndex(prev => (prev + 1) % carouselImages.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  // Manuel Slide
  const nextTestImage = () => {
    setCurrentTestImage(prevIndex => (prevIndex + 1) % testImages.length);
  };

  const prevTestImage = () => {
    setCurrentTestImage(prevIndex => (prevIndex - 1 + testImages.length) % testImages.length);
  };

  // The clinic record lives in seo/pages.js, shared with the build-time HTML of every page.

const diseasesData = t("anasayfa.diseases.items", { returnObjects: true });
const diseases = Array.isArray(diseasesData) ? diseasesData : [];

const faqsData = t("anasayfa.faqs.items", { returnObjects: true });
const faqs = Array.isArray(faqsData) ? faqsData : [];

// Business and FAQ structured data for search engines and AI systems.
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    BUSINESS,
    ...(faqs.length > 0
      ? [{
          "@type": "FAQPage",
          "mainEntity": faqs
            .filter(
              (faq) =>
                typeof faq.question === "string" &&
                typeof faq.answer === "string" &&
                faq.question.trim() &&
                faq.answer.trim()
            )
            .map((faq) => ({
              "@type": "Question",
              "name": faq.question,
              "acceptedAnswer": {
                "@type": "Answer",
                "text": faq.answer
              }
            }))
        }]
      : [])
  ]
};

  const servicesData = t("anasayfa.about.services", { returnObjects: true });
  const services = Array.isArray(servicesData) ? servicesData : [];

  const benefitsData = t("anasayfa.hearingDevices.benefits", { returnObjects: true });
  const benefits = Array.isArray(benefitsData) ? benefitsData : [];

  const sgkStepsData = t("sgkPage.steps", { returnObjects: true });
  const sgkSteps = Array.isArray(sgkStepsData) ? sgkStepsData : [];

  return (
    <>
  <SEO {...seoFor("/")} structuredData={structuredData} />
      <div className="min-h-screen bg-white relative">
        <div className="relative">
          {/* Background Elements */}
          <div className="fixed inset-0 -z-10 overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
          </div>

          {/* HEADER */}
          <header className="relative overflow-hidden bg-linear-to-b from-mist to-white">
            <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-8 sm:px-6 lg:grid-cols-[1.45fr_1fr] lg:gap-8 lg:py-14 xl:grid-cols-[745px_1fr]">
              <div className="text-center lg:text-start">
                <h1 className="text-[6.6vw] font-extrabold leading-snug text-brand sm:text-[1.75rem] lg:text-[1.5rem] xl:text-[2rem]">
                  <CompanyName legal withLocation pillClassName="border-blue-200 bg-white text-brand-2" />
                </h1>
                <p className="mt-4 text-xl font-semibold text-gray-800 sm:text-2xl">{t("anasayfa.title")}</p>
                <p className="mt-3 text-lg leading-relaxed text-gray-600 sm:text-xl">
                  <strong className="text-brand">{t("anasayfa.heroQuestion")}</strong> {t("anasayfa.heroSubtitle")}
                </p>

                <ul className="mt-5 flex flex-wrap justify-center gap-x-6 gap-y-2 lg:justify-start">
                  {[["experience", Award], ["sgk", ShieldCheck]].map(([badge, Icon]) => (
                    <li key={badge} className="flex items-center gap-2 text-lg font-semibold text-brand">
                      <Icon className="h-6 w-6 text-accent" aria-hidden="true" />
                      {t(`anasayfa.badges.${badge}`)}
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row lg:justify-start">
                  <Link to="/randevu" className={`${christmasSeason ? 'xmas-snowcap ' : ''}group bg-accent text-white font-bold py-4 px-8 rounded-lg transition-colors hover:bg-accent-2 flex items-center justify-center gap-2 shadow-md`}>
                    {t("anasayfa.bottomCta.button")}
                    <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition rtl:rotate-180" aria-hidden="true" />
                  </Link>
                  <Link to="/online-test" className="group flex items-center justify-center gap-2 rounded-lg border-2 border-brand bg-white px-8 py-4 font-bold text-brand transition-colors hover:bg-brand hover:text-white">
                    <Headphones className="h-5 w-5 " aria-hidden="true" />
                    {t("anasayfa.freeTestButton")}
                  </Link>
                </div>

                <a href={PHONE_LINK} className="group mt-6 inline-flex items-center gap-3 rounded-lg text-blue-900">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand text-white">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="text-start">
                    <span className="block text-sm text-gray-600">{t("navigation.callUs")}</span>
                    <span dir="ltr" className="block text-xl font-bold group-hover:underline">{PHONE_DISPLAY}</span>
                  </span>
                </a>
              </div>

              {/* Image Slideshow */}
              <div className="relative mx-auto w-full max-w-[520px] pb-4 pe-4">
                <span aria-hidden="true" className="absolute bottom-0 end-0 h-[calc(100%-1rem)] w-[calc(100%-1rem)] rounded-2xl bg-brand" />
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-brand shadow-lg lg:aspect-[1/1]">
                {headerImages.map((image, index) => (
                  <img
                    key={image}
                    src={image}
                    alt=""
                    className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-in-out ${
                      currentHeaderImage === index ? 'opacity-100' : 'opacity-0'
                    } ${index === 0 ? 'brightness-150 object-[57%_50%]' : ''}`}
                  />
                ))}
              </div>
              </div>
            </div>
          </header>

          {/* New year stripe + string lights (every year 6 Dec – 1 Jan) */}
          <HeaderLights />

          {/* Stats Section */}
          <section className="bg-brand py-10 text-white">
            <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-4 lg:grid-cols-[1fr_1fr_1fr_auto]">
              {[
                { icon: Users, label: t("anasayfa.stats.satisfiedPatients"), value: t("anasayfa.stats.patientsValue") },
                { icon: Award, label: t("anasayfa.stats.successRate"), value: t("anasayfa.stats.successValue") },
                { icon: TrendingUp, label: t("anasayfa.stats.yearsExperience"), value: t("anasayfa.stats.experienceValue") },
                { icon: Heart, label: t("anasayfa.stats.healthProfessional"), value: t("anasayfa.stats.healthProfessionalName") }
              ].map((stat, i) => (
                <div key={i} className="group flex flex-col items-center gap-3 text-center md:flex-row md:text-start">
                  <span className="flex h-14 w-14 flex-none items-center justify-center rounded-xl bg-white/10 text-gold">
                    <stat.icon className="h-7 w-7" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-2xl font-extrabold leading-tight">{stat.value}</span>
                    <span className="block text-white/75">{stat.label}</span>
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* About Section */}
          <section className="overflow-hidden py-16 bg-cream">
            <div className="max-w-6xl mx-auto px-4">
              <div className="grid md:grid-cols-2 gap-16 items-center">
                <div>
                  <h2 className="text-4xl font-bold text-blue-900 mb-6">{t("anasayfa.about.title")}</h2>
                  <p className="text-lg text-gray-700 mb-4 leading-relaxed">
                    {t("anasayfa.about.paragraph1")}
                  </p>
                  <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                    {t("anasayfa.about.paragraph2")}
                  </p>

                  <p className="text-lg font-semibold text-gray-900 mb-4">
                    {t("anasayfa.about.servicesIntro")}
                  </p>
                  <ul className="grid gap-3 sm:grid-cols-2">
                    {services.map((item, i) => {
                      const Icon = SERVICE_ICONS[i] ?? Check;
                      return (
                        <li key={item} className="group flex items-center gap-3 rounded-xl border border-gray-200 bg-white p-3 font-semibold text-brand shadow-sm">
                          <span className={`${ICON_TILE} h-10 w-10`}>
                            <Icon className="h-5 w-5" aria-hidden="true" />
                          </span>
                          {item}
                        </li>
                      );
                    })}
                  </ul>

                  <p className="text-lg text-gray-700 mt-6 leading-relaxed">
                    {t("anasayfa.about.closing")}
                  </p>
                </div>

                {/* image */}
                <div className="relative">
                <span aria-hidden="true" className="absolute -bottom-4 -end-4 h-full w-full rounded-2xl bg-brand" />
                <div className="relative h-96 rounded-2xl shadow-lg overflow-hidden">
                  <img loading="lazy" decoding="async"
                    src="/images/NedenSelale.webp"
                    alt={t("anasayfa.about.imageAlt")}
                    className="object-cover w-full h-full "
                  />
                </div>
                </div>
              </div>
            </div>
          </section>

          {/* Device types */}
          <section className="py-16 bg-white">
            <div className="max-w-6xl mx-auto px-4">
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold text-blue-900">{t("nedenBiz.technologyTitle")}</h2>
              </div>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {DEVICE_TYPES.map(({ key, image, icon: Icon }) => (
                  <Link
                    key={key}
                    to="/urun-katalogu"
                    className="group relative flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-mist transition duration-300 hover:border-blue-300 hover:shadow-lg"
                  >
                    <img
                      loading="lazy"
                      decoding="async"
                      src={image}
                      alt=""
                      className="h-48 w-full object-contain p-4 mix-blend-multiply transition duration-500 group-hover:scale-105"
                    />
                    <span className="relative -mb-6 ms-6 flex h-12 w-12 items-center justify-center rounded-xl bg-brand text-white">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <span className="block flex-1 bg-white p-6 pt-10">
                      <span className="mb-2 block text-xl font-bold text-blue-900">{t(`nedenBiz.${key}Title`)}</span>
                      <span className="block leading-relaxed text-gray-600">{t(`nedenBiz.${key}Description`)}</span>
                    </span>
                  </Link>
                ))}
              </div>
              <div className="mt-10 text-center">
                <Link to="/urun-katalogu" className="group inline-flex items-center gap-2 rounded-lg bg-brand px-8 py-3 font-bold text-white transition-colors hover:bg-brand-2">
                  {t("anasayfa.deviceTypes.button")}
                  <ChevronRight className="h-5 w-5 transition group-hover:translate-x-1 rtl:rotate-180" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </section>

          {/* SGK process in five steps; the same texts as /odeme-planlari */}
          <section className="bg-mist py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className="text-center mb-14">
                <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-brand px-4 py-1.5 font-semibold text-white">
                  <Check className="h-4 w-4" aria-hidden="true" />
                  {t("anasayfa.sgk.eyebrow")}
                </p>
                <h2 className="text-4xl font-bold text-brand">{t("sgkPage.stepsTitle")}</h2>
              </div>
              <ol className="relative grid gap-8 lg:grid-cols-5 lg:gap-5">
                {/* The line joining the numbers: down the side on phones, across the top on desktop */}
                <span aria-hidden="true" className="absolute start-6 top-6 bottom-6 w-0.5 bg-blue-300 lg:inset-x-[10%] lg:bottom-auto lg:h-0.5 lg:w-auto" />
                {sgkSteps.map((step, index) => (
                  <li key={step.title} className="group relative flex gap-5 lg:flex-col lg:items-center lg:text-center">
                    <span className="flex h-12 w-12 flex-none items-center justify-center rounded-full border-4 border-mist bg-brand text-lg font-bold text-white">
                      {index + 1}
                    </span>
                    <div className="flex-1 rounded-2xl bg-white p-5 shadow-sm transition duration-300 group-hover:shadow-xl">
                      <h3 className="mb-2 text-lg font-bold text-gray-900">{step.title}</h3>
                      <p className="leading-relaxed text-gray-600">{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <div className="mt-12 text-center">
                <Link to="/odeme-planlari" className="group inline-flex items-center gap-2 rounded-lg bg-brand px-8 py-3 font-bold text-white transition-colors hover:bg-brand-2">
                  {t("anasayfa.sgk.button")}
                  <ChevronRight className="h-5 w-5 transition group-hover:translate-x-1 rtl:rotate-180" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </section>

          {/* Diseases Section */}
          <section className="bg-white py-16">
            <div className="max-w-6xl mx-auto px-4">
              <div className="text-center mb-16">
                <h2 className="text-4xl font-bold text-blue-900 mb-4">{t("anasayfa.diseases.sectionTitle")}</h2>
                <p className="text-gray-600 text-lg">{t("anasayfa.diseases.sectionSubtitle")}</p>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                {diseases.map((disease, idx) => (
                  <div
                    key={idx}
                    className="group relative"
                  >
                    <div className="relative h-full rounded-2xl border border-gray-200 border-t-4 border-t-brand bg-white p-7 transition-shadow duration-300 group-hover:shadow-lg">
                      <span className={`${ICON_TILE} mb-4 h-12 w-12`}>
                        {(() => { const Icon = PROBLEM_ICONS[idx] ?? Ear; return <Icon className="h-6 w-6" aria-hidden="true" />; })()}
                      </span>
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">{disease.name}</h3>
                      {disease.shortDesc && (
                        <p className="text-sm text-blue-900 font-semibold mb-3">{disease.shortDesc}</p>
                      )}
                      <p className="text-gray-600 mb-6">{disease.description}</p>

                      {disease.symptoms && Array.isArray(disease.symptoms) && (
                        <div className="space-y-2 border-t border-gray-100 pt-4">
                          <p className="font-semibold text-gray-900">{t("anasayfa.diseases.symptomsTitle")}:</p>
                          {disease.symptoms.map((symptom, i) => (
                            <p key={i} className="text-gray-600 flex items-start gap-2">
                              <span className="font-bold text-brand-2">✓</span>
                              <span>{symptom}</span>
                            </p>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Image Carousel Section */}
          <section className="py-10 bg-brand overflow-hidden">
            <div className="w-full">
              <div className="relative h-[min(460px,95vw)] flex items-center justify-center">
                {carouselImages.map((image, index) => {
                  const offset = (index - currentCarouselIndex + carouselImages.length) % carouselImages.length;
                  const isCurrent = offset === 0;
                  
                  let translateX = 0;
                  let scale = 0.7;
                  let opacity = 0.4;
                  let zIndex = 0;
                  
                  if (isCurrent) {
                    translateX = 0;
                    scale = 1;
                    opacity = 1;
                    zIndex = 30;
                  } else if (offset === 1) {
                    translateX = 450;
                    scale = 0.85;
                    opacity = 0.6;
                    zIndex = 20;
                  } else if (offset === carouselImages.length - 1) {
                    translateX = -450;
                    scale = 0.85;
                    opacity = 0.6;
                    zIndex = 20;
                  } else if (offset === 2) {
                    translateX = 800;
                    scale = 0.7;
                    opacity = 0.3;
                    zIndex = 10;
                  } else if (offset === carouselImages.length - 2) {
                    translateX = -800;
                    scale = 0.7;
                    opacity = 0.3;
                    zIndex = 10;
                  } else {
                    opacity = 0;
                  }
                  
                  return (
                    <div
                      key={index}
                      className="absolute left-1/2 top-1/2 transition-all duration-700 ease-in-out"
                      style={{
                        transform: `translate(calc(-50% + ${translateX}px), -50%) scale(${scale})`,
                        opacity: opacity,
                        zIndex: zIndex
                      }}
                    >
                      <div className={`rounded-2xl overflow-hidden shadow-2xl ${isCurrent ? 'ring-4 ring-white' : ''}`}>
                        <img loading="lazy" decoding="async"
                          src={image}
                          alt={`${t("anasayfa.carousel.imageAlt")} ${index + 1}`}
                          className="w-[min(400px,80vw)] h-[min(400px,80vw)] max-w-none object-cover"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
              
              {/* Carousel indicators */}
              <div className="flex justify-center gap-2 mt-2">
                {carouselImages.map((_, index) => (
      <button
  key={index}
  onClick={() => setCurrentCarouselIndex(index)}
  className="w-11 h-11 inline-flex items-center justify-center"
  aria-label={`${t("anasayfa.carousel.imageAlt")} ${index + 1}`}
>
  <span
    className={`h-3 rounded-full transition-all duration-300 ${
      currentCarouselIndex === index
        ? 'bg-white w-8'
        : 'bg-white/40 w-3 hover:bg-white/70'
    }`}
  />
</button>
                ))}
              </div>
            </div>
          </section>

          {/* Importance of Hearing Devices Section */}
          <section className="py-16 bg-cream">
            <div className="max-w-6xl mx-auto px-6 text-center">
              <h2 className="text-4xl font-bold text-blue-900 mb-6">
                {t("anasayfa.hearingDevices.title")}
              </h2>
              <p className="text-lg text-gray-700 max-w-3xl mx-auto mb-10">
                {t("anasayfa.hearingDevices.description")}
              </p>

              <div className="grid md:grid-cols-3 gap-10">
                {benefits.map((benefit, i) => (
                  <div key={i} className="group rounded-2xl border border-gray-200 bg-white p-8 transition-shadow duration-300 hover:shadow-lg">
                    <span className={`${ICON_TILE} mx-auto mb-4 h-16 w-16`}>
                      {(() => { const Icon = BENEFIT_ICONS[i] ?? Heart; return <Icon className="h-8 w-8" aria-hidden="true" />; })()}
                    </span>
                    <h3 className="text-2xl font-bold text-brand mb-2">{benefit.title}</h3>
                    <p className="text-gray-600">{benefit.description}</p>
                  </div>
                ))}
              </div>

              <div className="mt-10">
                <p className="text-gray-700 text-lg max-w-3xl mx-auto">
                  <strong>{t("anasayfa.hearingDevices.closingTitle")} </strong> 
                  {t("anasayfa.hearingDevices.closingText")}
                </p>
              </div>
            </div>
          </section>

          {/* Test Section */}
          <section id="ucretsiz-test" className="py-16 bg-white">
            <div className="max-w-6xl mx-auto px-6">
              <div className="grid md:grid-cols-2 gap-12 items-center">
                {/* Image Carousel */}
                <div className="order-2 md:order-1 relative h-[440px] rounded-2xl shadow-lg overflow-hidden">
                  {testImages.map((image, index) => (
                    <img loading="lazy" decoding="async"
                      key={index}
                      src={image}
                      alt={`${t("anasayfa.hearingTest.imageAlt")} ${index + 1}`}
                      className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-in-out ${
                        currentTestImage === index ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                  ))}

                  <button
                    onClick={prevTestImage}
                    className="absolute left-2 top-1/2 transform -translate-y-1/2 z-10 p-2 bg-black/40 text-white hover:bg-black/60 rounded-full transition"
                    aria-label={t("anasayfa.hearingTest.previousImage")}
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button
                    onClick={nextTestImage}
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 z-10 p-2 bg-black/40 text-white hover:bg-black/60 rounded-full transition"
                    aria-label={t("anasayfa.hearingTest.nextImage")}
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                  
                  <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2 z-10">
                    {testImages.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentTestImage(index)}
                        className={`w-6 h-6 rounded-full transition-all duration-300 ${
                          currentTestImage === index ? 'bg-white scale-110' : 'bg-gray-400 opacity-60'
                        }`}
                        aria-label={`${t("anasayfa.hearingTest.imageAlt")} ${index + 1}`}
                      ></button>
                    ))}
                  </div>
                </div>

                {/* Text Content */}
                <div className="order-1 md:order-2 text-center md:text-left">
                  <h2 className="text-4xl font-bold text-blue-900 mb-6">
                    {t("anasayfa.hearingTest.title")}
                  </h2>
                  <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                    {t("anasayfa.hearingTest.description")}
                  </p>

                  <div className="flex flex-col sm:flex-row md:flex-col lg:flex-row gap-4">
                    <Link
                      to="/randevu"
                      className="bg-accent hover:bg-accent-2 text-white font-bold py-4 px-6 rounded-lg transition-colors inline-flex items-center justify-center gap-2 text-lg shadow-md"
                    >
                      {t("anasayfa.hearingTest.appointmentButton")}
                      <ChevronRight className="w-6 h-6 rtl:rotate-180" />
                    </Link>
                    <Link
                      to="/online-test"
                      className="group bg-white border-2 border-blue-900 hover:bg-blue-900 text-blue-900 hover:text-white font-bold py-4 px-6 rounded-lg transition-colors inline-flex items-center justify-center gap-2 text-lg shadow-md hover:shadow-2xl"
                    >
                      {t("anasayfa.hearingTest.startButton")}
                      <ChevronRight className="w-6 h-6 transition group-hover:translate-x-1 rtl:rotate-180" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Google reviews: a link to the live listing, no quoted reviews (patients' names and health details) */}
          <section className="bg-mist py-14">
            <div className="max-w-4xl mx-auto px-4">
              <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center sm:p-10">
                <span className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-mist text-brand">
                  <MessageCircle className="h-8 w-8" aria-hidden="true" />
                </span>
                <h2 className="mb-4 text-4xl font-bold text-blue-900">{t("nedenBiz.reviewsTitle")}</h2>
                <p className="mx-auto mb-8 max-w-2xl text-lg text-gray-700">{t("anasayfa.reviews.text")}</p>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-lg bg-brand px-8 py-4 text-lg font-bold text-white transition-colors hover:bg-brand-2"
                >
                  {t("anasayfa.reviews.button")}
                  <ChevronRight className="h-5 w-5 transition group-hover:translate-x-1 rtl:rotate-180" aria-hidden="true" />
                </a>
              </div>
            </div>
          </section>

          {/* FAQs Section */}
          <FaqAccordion items={faqs} />

          {/* Contact Section */}
          <section className="py-16 bg-brand text-white relative overflow-hidden">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 left-1/4 w-96 h-96 bg-white rounded-full mix-blend-screen filter blur-3xl"></div>
            </div>

            <div className="max-w-6xl mx-auto px-4 relative z-10">
              <div className="mb-14 text-center">
                <p className="mb-3 text-lg font-bold text-gold">{t("anasayfa.contact.title")}</p>
                <h2 className="text-[6.5vw] font-bold leading-relaxed sm:text-4xl">
                  <CompanyName legal withLocation pillClassName="border-white/40 text-blue-100" />
                </h2>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                {/* Left card */}
                <div className="bg-white text-blue-900 rounded-2xl p-6 sm:p-10 shadow-xl flex flex-col justify-center">
                  <h3 className="text-2xl font-bold mb-6">{t("anasayfa.contact.informationTitle")}</h3>

                  <div className="mb-6 grid gap-3 sm:grid-cols-2">
                    <a href={PHONE_LINK} aria-label={`${t("navigation.callUs")}: ${PHONE_DISPLAY}`} className="flex items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-brand px-4 py-3 text-lg font-bold text-white transition-colors hover:bg-brand-2">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                      <span dir="ltr">{PHONE_DISPLAY}</span>
                    </a>
                    <a href={whatsappLink(t("anasayfa.whatsapp.message"))} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 rounded-lg bg-green-700 px-4 py-3 font-bold text-white transition-colors hover:bg-green-800">
                      <WhatsAppIcon className="h-5 w-5 flex-none" />
                      {t("anasayfa.contact.whatsapp")}
                    </a>
                  </div>

                  <dl className="space-y-5">
                    <div className="flex gap-4">
                      <MapPin className="mt-1 h-6 w-6 flex-none text-blue-700" aria-hidden="true" />
                      <div>
                        <dt className="font-semibold text-gray-600">{t("anasayfa.contact.addressLabel")}</dt>
                        <dd>
                          <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="group block">
                            <span lang="tr" dir="ltr" className="block text-lg font-bold group-hover:underline">{ADDRESS}</span>
                            <span className="mt-1 inline-flex items-center gap-1 font-semibold text-blue-700 underline underline-offset-4">
                              {t("anasayfa.contact.directions")}
                              <ChevronRight className="h-4 w-4 transition group-hover:translate-x-1 rtl:rotate-180" aria-hidden="true" />
                            </span>
                          </a>
                        </dd>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <Mail className="mt-1 h-6 w-6 flex-none text-blue-700" aria-hidden="true" />
                      <div>
                        <dt className="font-semibold text-gray-600">{t("anasayfa.contact.emailLabel")}</dt>
                        {EMAILS.map((email) => (
                          <dd key={email}>
                            <a href={`mailto:${email}`} dir="ltr" className="block text-lg font-bold break-all hover:underline">{email}</a>
                          </dd>
                        ))}
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <Clock className="mt-1 h-6 w-6 flex-none text-blue-700" aria-hidden="true" />
                      <div>
                        <dt className="font-semibold text-gray-600">{t("anasayfa.contact.hoursLabel")}</dt>
                        <dd className="text-lg font-bold">
                          {t("anasayfa.contact.workingDays")}, <span className="whitespace-nowrap">{t("anasayfa.contact.workingHours")}</span>
                        </dd>
                      </div>
                    </div>
                  </dl>
                </div>

                {/* Right card: location photos. Pressing a photo opens Google Maps;
                    the arrows and dots sit outside the link so they only change the photo. */}
                <div dir="ltr" className="relative h-96 md:h-full rounded-2xl overflow-hidden shadow-xl transform hover:scale-105 transition duration-300">
                  <a
                    href={MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group absolute inset-0 block"
                  >
                    {locationImages.map((image, index) => (
                      <img loading="lazy" decoding="async"
                        key={image}
                        src={image}
                        alt={`${t("anasayfa.contact.mapAlt")} ${index + 1}`}
                        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-in-out ${
                          currentLocationImage === index ? 'opacity-100' : 'opacity-0'
                        }`}
                      />
                    ))}
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                      <span className="text-white text-xl font-bold">
                        📍 {t("anasayfa.contact.mapButton")}
                      </span>
                    </div>
                  </a>

                  <button
                    type="button"
                    onClick={prevLocationImage}
                    className="absolute left-3 top-1/2 -translate-y-1/2 z-10 p-3 bg-black/50 text-white rounded-full shadow-lg transition duration-200 hover:bg-black/75 hover:scale-125 active:scale-110 focus:outline-none focus-visible:ring-4 focus-visible:ring-white/70"
                    aria-label={t("anasayfa.hearingTest.previousImage")}
                  >
                    <ChevronLeft className="w-8 h-8" />
                  </button>
                  <button
                    type="button"
                    onClick={nextLocationImage}
                    className="absolute right-3 top-1/2 -translate-y-1/2 z-10 p-3 bg-black/50 text-white rounded-full shadow-lg transition duration-200 hover:bg-black/75 hover:scale-125 active:scale-110 focus:outline-none focus-visible:ring-4 focus-visible:ring-white/70"
                    aria-label={t("anasayfa.hearingTest.nextImage")}
                  >
                    <ChevronRight className="w-8 h-8" />
                  </button>

                  <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex z-10">
                    {locationImages.map((image, index) => (
                      <button
                        type="button"
                        key={image}
                        onClick={() => setCurrentLocationImage(index)}
                        aria-label={`${t("anasayfa.contact.mapAlt")} ${index + 1}`}
                        className="group/dot p-3 focus:outline-none"
                      >
                        <span
                          className={`block h-3 rounded-full shadow transition-all duration-300 group-hover/dot:scale-125 ${
                            currentLocationImage === index ? 'bg-white w-6' : 'w-3 bg-white/60 group-hover/dot:bg-white'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Bottom CTA Section */}
          <section className="bg-cream py-14">
            <div className="max-w-4xl mx-auto px-4 text-center">
              <h2 className="text-4xl font-bold text-brand mb-4">{t("anasayfa.bottomCta.title")}</h2>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                {t("anasayfa.bottomCta.description")}
              </p>
              <Link
                to="/randevu"
                className="group bg-accent text-white hover:bg-accent-2 font-bold py-4 px-12 rounded-lg transition-colors inline-flex items-center gap-2 text-lg shadow-lg" 
              >
                {t("anasayfa.bottomCta.button")}
                <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition" />
              </Link>
            </div>
          </section>
        </div>

      </div>
    </>
  );
}
