import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { ADDRESS, EMAILS, MAPS_URL, PHONE_DISPLAY, PHONE_LINK, whatsappLink } from "../contact";
import { NAV_LINKS } from "../navigation";
import { COMPANY_NAME, COMPANY_SUFFIX } from "../seo/pages";
import CompanyName from "./CompanyName";
import WhatsAppIcon from "./WhatsAppIcon";

const link = "underline-offset-4 transition hover:text-white hover:underline";

export default function Footer() {
  const { t } = useTranslation();

  return (
    // The bottom padding on phones keeps the last lines clear of the fixed contact bar.
    <footer className="bg-brand pb-24 text-white/75 md:pb-0">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-2 lg:grid-cols-[1.3fr_1.4fr_1fr]">
        <div>
          <img src="/images/logo-s-light.png" alt="" className="mb-5 h-24 w-auto" />
          <p className="text-lg font-bold leading-relaxed text-white">
            <CompanyName legal withLocation pillClassName="border-white/30 text-white/80" />
          </p>
          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative mt-5 block h-40 max-w-sm overflow-hidden rounded-xl"
          >
            <img
              loading="lazy"
              decoding="async"
              src="/images/LocationSign.webp"
              alt={t("anasayfa.contact.mapAlt")}
              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
            <span className="absolute inset-x-0 bottom-0 flex items-center gap-2 bg-brand/85 px-4 py-3 font-semibold text-white">
              <MapPin className="h-5 w-5" aria-hidden="true" />
              {t("anasayfa.contact.mapButton")}
            </span>
          </a>
        </div>

        <nav aria-label={t("footer.pages")}>
          <h2 className="mb-4 text-lg font-bold text-white">{t("footer.pages")}</h2>
          <ul className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
            {NAV_LINKS.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className={link}>{t(item.label)}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="mb-4 text-lg font-bold text-white">{t("footer.contact")}</h2>
          <ul className="space-y-4">
            <li>
              <a href={PHONE_LINK} className={`flex items-center gap-3 text-lg font-bold text-white ${link}`}>
                <Phone className="h-5 w-5 flex-none" aria-hidden="true" />
                <span dir="ltr">{PHONE_DISPLAY}</span>
              </a>
            </li>
            <li>
              <a href={whatsappLink(t("anasayfa.whatsapp.message"))} target="_blank" rel="noopener noreferrer" className={`flex items-center gap-3 ${link}`}>
                <WhatsAppIcon className="h-5 w-5 flex-none" />
                {t("anasayfa.contact.whatsapp")}
              </a>
            </li>
            <li>
              <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className={`flex items-start gap-3 ${link}`}>
                <MapPin className="mt-1 h-5 w-5 flex-none" aria-hidden="true" />
                <span lang="tr" dir="ltr">{ADDRESS}</span>
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="mt-1 h-5 w-5 flex-none" aria-hidden="true" />
              <span>
                {EMAILS.map((email) => (
                  <a key={email} href={`mailto:${email}`} dir="ltr" className={`block break-all ${link}`}>{email}</a>
                ))}
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Clock className="mt-1 h-5 w-5 flex-none" aria-hidden="true" />
              <span>
                {t("anasayfa.contact.workingDays")}
                <br />
                {t("anasayfa.contact.workingHours")}
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-5 text-sm md:pr-28 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} <span lang="tr" dir="ltr">{COMPANY_NAME} {COMPANY_SUFFIX}</span> {t("footer.rights")}
          </p>
          <p className="flex flex-wrap gap-x-6 gap-y-2">
            <a href="/kvk.pdf" target="_blank" rel="noopener noreferrer" className={link}>{t("footer.privacy")}</a>
            <a href={encodeURI("/hasta-aydınlatma-metni.pdf")} target="_blank" rel="noopener noreferrer" className={link}>{t("footer.patientNotice")}</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
