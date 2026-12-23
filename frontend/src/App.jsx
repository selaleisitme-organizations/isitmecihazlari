import { BrowserRouter } from "react-router-dom";

import AppRoutes from "./AppRoutes.jsx";
import KvkkPopup from "./components/KvkkPopup.jsx";
import SpecialDayPopup from "./components/SpecialDayPopup";
import Snow from "./components/Snow";

function App() {
  return (
    <>
      {/* KVKK popup (appears on all pages) */}
      <KvkkPopup />

      {/* Special‑day popup (shows once per session on configured dates) */}
      <SpecialDayPopup />

      {/* Snowfall, every year 6 Dec – 1 Jan */}
      <Snow />

      {/* Main Router */}
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </>
  );
}

export default App;
