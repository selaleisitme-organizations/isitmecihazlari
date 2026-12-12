import { AudioLines, CalendarCheck, Ear, HeartHandshake, Headphones, House, LayoutGrid, ShieldCheck, Smartphone, Users } from "lucide-react";

// Every page of the site, in menu order. Labels are keys in locales/*.json; barLabel is a shorter text for the desktop
// top bar where the full one does not fit.
export const HOME = { to: "/", label: "navigation.home", icon: House };
const BOOKING = { to: "/randevu", icon: CalendarCheck, label: "navigation.appointment" };

const PAGES = [
  { to: "/isitme-testi", icon: AudioLines, label: "navigation.hearingTest", barLabel: "navigation.hearingTestShort" },
  { to: "/urun-katalogu", icon: LayoutGrid, label: "navigation.productCatalog" },
  { to: "/kulak-kalibi", icon: Ear, label: "navigation.earMould" },
  { to: "/odeme-planlari", icon: ShieldCheck, label: "navigation.sgk", barLabel: "navigation.sgkShort" },
  { to: "/hakkimizda", icon: Users, label: "navigation.about" },
];

/** Shown in the desktop top bar, next to the booking button. */
export const MAIN_LINKS = [HOME, ...PAGES];

/** Under "Daha Fazla" in the desktop top bar. */
export const MORE_LINKS = [
  { to: "/online-test", icon: Headphones, label: "navigation.freeHearingTest" },
  { to: "/terapi-programi", icon: HeartHandshake, label: "navigation.rehabilitation" },
  { to: "/audio-servis", icon: Smartphone, label: "navigation.phoneApp" },
];

/** The full list: mobile menu and footer. */
export const NAV_LINKS = [HOME, BOOKING, ...PAGES, ...MORE_LINKS];
