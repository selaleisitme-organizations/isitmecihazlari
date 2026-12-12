import { useEffect } from "react";
import { Calendar, Phone } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link, Outlet, useLocation } from "react-router-dom";
import { PHONE_DISPLAY, PHONE_LINK, whatsappLink } from "../contact";
import Footer from "./Footer";
import TopBar from "./TopBar";
import WhatsAppIcon from "./WhatsAppIcon";

/** Phones only: call, WhatsApp and booking, always one tap away. */
function MobileContactBar() {
  const { t } = useTranslation();
  const item = "flex flex-col items-center justify-center gap-0.5 py-2 text-sm font-bold transition";

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid h-[68px] grid-cols-[1.2fr_1fr_1.1fr] border-t border-gray-200 bg-white shadow-[0_-4px_16px_rgba(15,23,42,0.12)] md:hidden">
      <a href={PHONE_LINK} aria-label={`${t("navigation.callUs")}: ${PHONE_DISPLAY}`} className={`${item} text-blue-900 active:bg-blue-50`}>
        <span className="flex items-center gap-1.5 text-base">
          <Phone className="h-5 w-5" aria-hidden="true" />
          {t("navigation.call")}
        </span>
        <span dir="ltr" className="text-[13px] whitespace-nowrap">{PHONE_DISPLAY}</span>
      </a>
      <a
        href={whatsappLink(t("anasayfa.whatsapp.message"))}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t("anasayfa.whatsapp.ariaLabel")}
        className={`${item} bg-green-700 text-white active:bg-green-800`}
      >
        <WhatsAppIcon className="h-6 w-6" />
        WhatsApp
      </a>
      <Link to="/randevu" className={`${item} bg-accent text-white active:bg-accent-2`}>
        <Calendar className="h-5 w-5" aria-hidden="true" />
        {t("navigation.bookShort")}
      </Link>
    </div>
  );
}

/** Everything the pages share: top bar, footer and the contact shortcuts. */
export default function SiteLayout() {
  const { t } = useTranslation();
  const { pathname } = useLocation();

  // The router keeps the scroll position between pages; start each page at its top.
  // Keep the braces: newer Chrome returns a Promise from scrollTo, and an effect that returns one blanks the whole site.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <TopBar />
      <Outlet />
      <Footer />
      <MobileContactBar />
      <a
        href={whatsappLink(t("anasayfa.whatsapp.message"))}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 hidden rounded-full bg-green-500 p-4 text-white shadow-lg transition hover:scale-110 hover:bg-green-600 md:block"
        aria-label={t("anasayfa.whatsapp.ariaLabel")}
      >
        <WhatsAppIcon className="h-8 w-8" />
      </a>
    </>
  );
}
