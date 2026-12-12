import { BrowserRouter } from "react-router-dom";

import AppRoutes from "./AppRoutes.jsx";
import KvkkPopup from "./components/KvkkPopup.jsx";
import SpecialDayPopup from "./components/SpecialDayPopup";
import ChristmasTheme from "./components/ChristmasTheme";

function App() {
  return (
    <>
      {/* KVKK popup (appears on all pages) */}
      <KvkkPopup />

      {/* Special‑day popup (shows once per session on configured dates) */}
      <SpecialDayPopup />

      {/* New year theme: snow + greeting card, every year 6 Dec – 1 Jan */}
      <ChristmasTheme />

      {/* Main Router */}
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </>
  );
}

export default App;
