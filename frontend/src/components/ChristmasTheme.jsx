import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { KVKK_CLOSED_EVENT } from "./KvkkPopup";
import "./ChristmasTheme.css";

/**
 * New year (Mutlu Yıllar) theme: snow, a greeting card, a Santa hat on the
 * top bar logo, a red-white stripe with string lights under the home page
 * header, and snow on the "Randevu Al" button.
 *
 * It comes back every year: it turns itself on and off by date in the
 * visitor's browser, so the prerendered HTML never carries it and nothing has
 * to be changed or removed between seasons. Separate from SpecialDayPopup,
 * which still shows its own 1 January message on top of this theme.
 */

// Every year from 6 December to the end of 1 January (1 January included).
// To change the season, change these two dates (month is 1–12).
const SEASON_START = { month: 12, day: 6 };
const SEASON_LAST_DAY = { month: 1, day: 1 };

export function isChristmasSeason(now = new Date()) {
  const month = now.getMonth() + 1;
  const day = now.getDate();
  const inDecember = month === SEASON_START.month && day >= SEASON_START.day;
  const inJanuary = month === SEASON_LAST_DAY.month && day <= SEASON_LAST_DAY.day;
  return inDecember || inJanuary;
}

/** False while prerendering and on first render, then true in season. */
export function useChristmasSeason() {
  const [active, setActive] = useState(false);
  useEffect(() => {
    setActive(isChristmasSeason());
  }, []);
  return active;
}

const GREETING_SEEN_KEY = "newYearGreetingClosed";

// sessionStorage throws when the visitor blocks all site data; never let that
// take the page down. Without storage the card just doesn't remember closing.
function readClosed() {
  try {
    return sessionStorage.getItem(GREETING_SEEN_KEY) === "true";
  } catch {
    return false;
  }
}

function rememberClosed() {
  try {
    sessionStorage.setItem(GREETING_SEEN_KEY, "true");
  } catch {
    // ignore
  }
}

// The KVKK popup sits in the same corner. Wait for it only while it is on screen,
// so the card still appears if the popup is later hidden or removed.
function kvkkOnScreen() {
  return document.querySelector("[data-kvkk-popup]") !== null;
}

function Snow() {
  const [flakes] = useState(() => {
    const count = window.innerWidth < 640 ? 25 : 45;
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      size: 3 + Math.random() * 5,
      left: Math.random() * 100,
      opacity: 0.55 + Math.random() * 0.45,
      drift: Math.round(Math.random() * 60 - 30),
      duration: 9 + Math.random() * 10,
      delay: -Math.random() * 18,
    }));
  });

  return (
    <div className="xmas-snow" aria-hidden="true">
      {flakes.map((f) => (
        <i
          key={f.id}
          className="xmas-flake"
          style={{
            width: f.size,
            height: f.size,
            left: `${f.left}vw`,
            opacity: f.opacity,
            "--drift": `${f.drift}px`,
            animationDuration: `${f.duration}s`,
            animationDelay: `${f.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

function Greeting() {
  const { t } = useTranslation();
  const [kvkkClosed, setKvkkClosed] = useState(() => !kvkkOnScreen());
  const [closed, setClosed] = useState(readClosed);

  useEffect(() => {
    const onKvkkClosed = () => setKvkkClosed(true);
    window.addEventListener(KVKK_CLOSED_EVENT, onKvkkClosed);
    return () => window.removeEventListener(KVKK_CLOSED_EVENT, onKvkkClosed);
  }, []);

  if (closed || !kvkkClosed) return null;

  const close = () => {
    rememberClosed();
    setClosed(true);
  };

  return (
    <div className="xmas-greeting" role="status">
      <div className="xmas-greeting-top">
        <span className="xmas-greeting-tree" aria-hidden="true">🎄</span>
        <div>
          <div className="xmas-greeting-title">{t("christmasTheme.title")}</div>
          <div className="xmas-greeting-sub">{t("christmasTheme.message")}</div>
        </div>
        <button
          type="button"
          className="xmas-greeting-close"
          onClick={close}
          aria-label={t("christmasTheme.close")}
        >
          ×
        </button>
      </div>
      <div className="xmas-greeting-row">
        <span aria-hidden="true">👂</span>
        <span>
          {t("christmasTheme.reminder")}
          <br />
          <a href="/randevu" className="xmas-greeting-btn">
            {t("christmasTheme.button")}
          </a>
        </span>
      </div>
    </div>
  );
}

/** Site-wide part: snow and the greeting card. Rendered once in App. */
export default function ChristmasTheme() {
  const active = useChristmasSeason();
  if (!active) return null;
  return (
    <>
      <Snow />
      <Greeting />
    </>
  );
}

/** Santa hat worn by the tulip of the top bar logo; place it inside the logo's positioned box. */
export function SantaHat() {
  const active = useChristmasSeason();
  if (!active) return null;
  return (
    <svg className="xmas-hat" viewBox="0 0 60 44" aria-hidden="true">
      <path d="M6 33 C 7 17, 18 3, 33 2 C 45 2, 53 9, 54 20 C 50 16, 46 15, 43 17 C 47 23, 50 28, 51 33 Z" fill="#c0504d" />
      <path d="M43 17 C 40 12, 35 9, 29 8 C 35 8, 41 10, 46 16 Z" fill="#8f3431" opacity=".55" />
      <rect x="2" y="30" width="54" height="12" rx="6" fill="#fff" />
      <circle cx="54" cy="21" r="5.5" fill="#fff" />
    </svg>
  );
}

const LIGHT_COLORS = ["r", "y", "g", "w"];

/** Red-white stripe with string lights hanging under it; place right after the header. */
export function HeaderLights() {
  const active = useChristmasSeason();
  if (!active) return null;
  return (
    <div className="xmas-stripe-wrap" aria-hidden="true">
      <div className="xmas-stripe" />
      <div className="xmas-lights">
        {Array.from({ length: 24 }, (_, i) => (
          <i key={i} className={`xmas-light xmas-light-${LIGHT_COLORS[i % 4]}`} />
        ))}
      </div>
    </div>
  );
}
