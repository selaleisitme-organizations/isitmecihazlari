import { useState } from "react";
import { useTranslation } from "react-i18next";

// Other corner widgets (the new year greeting card) wait for this popup:
// they look for the data-kvkk-popup element and listen for this event.
export const KVKK_CLOSED_EVENT = "kvkk:closed";

// Closing it is remembered on this device, so it does not come back on every page. The notice itself stays
// available from the footer of every page.
const KVKK_SEEN_KEY = "kvkkNoticeClosed";

// localStorage throws when the visitor blocks all site data; then the popup just doesn't remember closing.
function readClosed() {
  try {
    return localStorage.getItem(KVKK_SEEN_KEY) === "true";
  } catch {
    return false;
  }
}

function rememberClosed() {
  try {
    localStorage.setItem(KVKK_SEEN_KEY, "true");
  } catch {
    // ignore
  }
}

export default function KvkkPopup() {
  const { t } = useTranslation();
  const [visible, setVisible] = useState(() => !readClosed());

  if (!visible) return null;

  const close = () => {
    rememberClosed();
    setVisible(false);
    // lets other corner widgets take this corner
    window.dispatchEvent(new Event(KVKK_CLOSED_EVENT));
  };

  return (
    // On phones: a slim strip directly above the contact bar (68px), so the page stays usable.
    <div
      data-kvkk-popup
      className="fixed inset-x-2 bottom-[76px] z-40 rounded-xl border border-gray-200 bg-white p-3 shadow-2xl md:inset-x-auto md:bottom-6 md:left-6 md:w-[320px] md:rounded-2xl md:p-5"
    >
      <h2 className="mb-2 hidden text-lg font-bold text-blue-900 md:block">{t("kvkk.title")}</h2>
      <p className="mb-2 text-xs leading-snug text-gray-700 md:mb-4 md:text-sm">{t("kvkk.text")}</p>
      <div className="flex items-center justify-between gap-3">
        <a
          href="/kvk.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="py-1.5 text-sm font-semibold text-blue-900 underline underline-offset-4 hover:text-blue-700"
        >
          {t("kvkk.details")}
        </a>
        <button
          type="button"
          onClick={close}
          className="cursor-pointer rounded-lg bg-blue-900 px-5 py-1.5 text-sm font-semibold text-white transition hover:bg-blue-800 md:py-2"
        >
          {t("kvkk.accept")}
        </button>
      </div>
    </div>
  );
}
