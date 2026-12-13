import { useEffect, useRef, useState } from "react";
import { Calendar, ChevronDown, Clock, House, MapPin, Menu, Phone, X } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ADDRESS, MAPS_URL, PHONE_DISPLAY, PHONE_LINK } from "../contact";
import { MAIN_LINKS, NAV_LINKS } from "../navigation";
import { SantaHat } from "./ChristmasTheme";
import LanguageSwitcher from "./LanguageSwitcher";

const desktopLink = ({ isActive }) =>
  `group flex flex-col items-center gap-1 whitespace-nowrap border-b-2 px-[5px] py-1.5 text-[13px] font-semibold min-[1440px]:px-3 min-[1440px]:text-[13.5px] transition-colors duration-200 ${
    isActive ? "border-gold text-white" : "border-transparent text-white/80 hover:border-white/40 hover:text-white"
  }`;

const panelLink = ({ isActive }) =>
  `flex items-center gap-2 rounded-lg px-4 py-3 font-semibold transition ${
    isActive ? "bg-mist text-brand" : "text-brand hover:bg-mist"
  }`;

/** A top bar link that also opens a small menu with the pages under it. */
function LinkWithMenu({ link }) {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  return (
    <div
      className="relative"
      onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
    >
      <Link
        to={link.to}
        aria-expanded={open}
        onClick={() => setOpen(false)}
        className={desktopLink({ isActive: link.children.some((child) => child.to === pathname) })}
      >
        <link.icon className="h-5 w-5 text-gold" aria-hidden="true" />
        <span className="flex items-center gap-0.5">
          {t(link.barLabel ?? link.label)}
          <ChevronDown className={`h-3.5 w-3.5 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden="true" />
        </span>
      </Link>
      {open && (
        <div className="absolute start-0 top-full w-64 pt-2">
          <div className="rounded-xl border border-gray-100 bg-white p-2 shadow-xl">
            {link.children.map((child) => (
              <NavLink key={child.to} to={child.to} className={panelLink} onClick={() => setOpen(false)}>
                <child.icon className="h-5 w-5 text-brand-2" aria-hidden="true" />
                {t(child.label)}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/** Top of every page: address and hours strip (desktop), logo, links, the phone number and the booking button. */
export default function TopBar() {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef(null);

  useEffect(() => setMenuOpen(false), [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e) => {
      if (e.key !== "Escape") return;
      setMenuOpen(false);
      menuButton.current?.focus();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <>
      <div className="hidden bg-brand-dark text-sm text-white/90 lg:block">
        <div className="mx-auto flex max-w-[90rem] items-center justify-between gap-6 px-6 py-1.5">
          <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 underline-offset-4 hover:underline">
            <MapPin className="h-4 w-4 flex-none" aria-hidden="true" />
            <span lang="tr" dir="ltr">{ADDRESS}</span>
          </a>
          <span className="ms-auto flex items-center gap-2 whitespace-nowrap">
            <Clock className="h-4 w-4 flex-none" aria-hidden="true" />
            {t("anasayfa.contact.workingDays")}, {t("anasayfa.contact.workingHours")}
          </span>
          <LanguageSwitcher />
        </div>
      </div>

      <header className="sticky top-0 z-50 border-b-2 border-gold/60 bg-brand shadow-md">
        <div className="mx-auto flex max-w-[90rem] items-center justify-between gap-3 px-4 py-2 sm:px-6">
          <Link to="/" className="relative block flex-none" aria-label={t("navigation.home")}>
            <SantaHat />
            <img src="/images/logo-s-light.png" alt="Selale İşitme Cihazları" className="h-14 w-auto sm:h-16" />
          </Link>

          <nav className="hidden items-center xl:flex" aria-label={t("navigation.menu")}>
            {MAIN_LINKS.map((link) =>
              link.children ? (
                <LinkWithMenu key={link.to} link={link} />
              ) : (
                <NavLink key={link.to} to={link.to} end className={desktopLink}>
                  <link.icon className="h-5 w-5 text-gold" aria-hidden="true" />
                  {t(link.barLabel ?? link.label)}
                </NavLink>
              )
            )}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Phones and tablets: the way home without opening the menu. The narrowest phones have it in the menu only. */}
            {pathname !== "/" && (
              <Link
                to="/"
                aria-label={t("navigation.home")}
                className="rounded-lg border border-white/30 p-2.5 text-white max-[374px]:hidden xl:hidden"
              >
                <House className="h-6 w-6" aria-hidden="true" />
              </Link>
            )}
            <div className="lg:hidden">
              <LanguageSwitcher />
            </div>
            <a
              href={PHONE_LINK}
              aria-label={`${t("navigation.callUs")}: ${PHONE_DISPLAY}`}
              className="group hidden items-center gap-2 whitespace-nowrap rounded-lg bg-accent px-4 py-2.5 font-bold text-white transition-colors hover:bg-accent-2 md:flex xl:max-[1439px]:px-3 xl:max-[1439px]:text-[15px]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span dir="ltr">{PHONE_DISPLAY}</span>
            </a>
            <Link
              to="/randevu"
              className="hidden items-center gap-2 whitespace-nowrap rounded-lg bg-accent px-5 py-2.5 font-bold text-white transition-colors hover:bg-accent-2 md:flex xl:max-[1439px]:px-3 xl:max-[1439px]:text-[15px]"
            >
              <Calendar className="h-4 w-4" aria-hidden="true" />
              {t("navigation.bookShort")}
            </Link>
            <button
              ref={menuButton}
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? t("navigation.closeMenu") : t("navigation.menu")}
              className="cursor-pointer rounded-lg bg-accent p-2.5 text-white transition hover:bg-accent-2 xl:hidden"
            >
              {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav
            className="absolute inset-x-0 top-full max-h-[calc(100dvh-9rem)] overflow-y-auto border-t border-gray-200 bg-white p-3 shadow-xl md:max-h-[calc(100dvh-5rem)] xl:hidden"
            aria-label={t("navigation.menu")}
          >
            <div className="mx-auto grid max-w-3xl gap-1 sm:grid-cols-2">
              {NAV_LINKS.map((link) => (
                <NavLink key={link.to} to={link.to} end className={panelLink} onClick={() => setMenuOpen(false)}>
                  <link.icon className="h-5 w-5 text-brand-2" aria-hidden="true" />
                  {t(link.label)}
                </NavLink>
              ))}
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
