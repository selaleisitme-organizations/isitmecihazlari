import { AudioLines, CalendarCheck, HeartHandshake, Headphones, House, LayoutGrid, Package, ShieldCheck, Smartphone, Users } from "lucide-react";

// Every page of the site, in menu order. Labels are keys in locales/*.json; barLabel is a shorter text for the desktop
// top bar where the full one does not fit.
export const HOME = { to: "/", label: "navigation.home", icon: House };
const ABOUT = { to: "/hakkimizda", icon: Users, label: "navigation.about" };
const BOOKING = { to: "/randevu", icon: CalendarCheck, label: "navigation.appointment" };

// The two tests share one place in the desktop top bar: "İşitme Testi" opens a small menu with both.
const HEARING_TESTS = [
  { to: "/isitme-testi", icon: AudioLines, label: "navigation.hearingTest", barLabel: "navigation.hearingTestShort" },
  { to: "/online-test", icon: Headphones, label: "navigation.freeHearingTest" },
];

const PAGES = [
  { to: "/urun-katalogu", icon: LayoutGrid, label: "navigation.productCatalog" },
  { to: "/kulak-kalibi", icon: Package, label: "navigation.accessories" },
  { to: "/odeme-planlari", icon: ShieldCheck, label: "navigation.sgk", barLabel: "navigation.sgkShort" },
  { to: "/terapi-programi", icon: HeartHandshake, label: "navigation.rehabilitation", barLabel: "navigation.rehabilitationShort" },
  { to: "/audio-servis", icon: Smartphone, label: "navigation.phoneApp" },
];

/** Shown in the desktop top bar, next to the booking button. A link with children opens a small menu. */
export const MAIN_LINKS = [HOME, ABOUT, { ...HEARING_TESTS[0], children: HEARING_TESTS }, ...PAGES];

/** The full list: mobile menu and footer. */
export const NAV_LINKS = [HOME, ABOUT, BOOKING, ...HEARING_TESTS, ...PAGES];
