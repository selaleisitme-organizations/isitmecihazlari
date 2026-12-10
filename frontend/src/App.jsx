import { BrowserRouter } from "react-router-dom";
import { useEffect, useRef } from "react";

import AppRoutes from "./AppRoutes.jsx";
import KvkkPopup from "./components/KvkkPopup.jsx";
import LanguageSwitcher from "./components/LanguageSwitcher";
import SpecialDayPopup from "./components/SpecialDayPopup";
import ChristmasTheme from "./components/ChristmasTheme";
import { trackAppointmentReferral } from "./appointmentReferrals";

function App() {
  const trackedEntry = useRef(false);
  useEffect(() => {
    const { origin, pathname, search, hash } = window.location;
    const bookingPage = pathname === '/randevu' || pathname === '/randevu/';
    const managementPage = pathname === '/randevu-yonet' || pathname === '/randevu-yonet/';
    const taggedBooking = bookingPage && new URLSearchParams(search).get('ref');
    const cancellation = bookingPage && new URLSearchParams(hash.slice(1)).has('iptal');
    if (trackedEntry.current || taggedBooking || cancellation || managementPage || document.referrer.startsWith(`${origin}/`)) return;
    trackedEntry.current = true;
    trackAppointmentReferral();
  }, []);

  return (
    <>
      {/* KVKK popup (appears on all pages) */}
      <KvkkPopup />

      {/* Special‑day popup (shows once per session on configured dates) */}
      <SpecialDayPopup />

      {/* New year theme: snow + greeting card, every year 6 Dec – 1 Jan */}
      <ChristmasTheme />

      {/* Floating language switcher (top‑right corner, all pages) */}
      <div style={{ position: "fixed", top: 16, right: 110, zIndex: 9999 }}>
        <LanguageSwitcher />
      </div>

      {/* Main Router */}
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </>
  );
}

export default App;
