import { useEffect, useState } from "react";
import "./Snow.css";

/**
 * Winter snow: light snowfall on every page, and a layer of snow on the home
 * page "Randevu Al" button (the snow-cap class).
 *
 * It comes back every year: it turns itself on and off by date in the
 * visitor's browser, so the prerendered HTML never carries it and nothing has
 * to be changed or removed between seasons.
 */

// Every year from 6 December to the end of 1 January (1 January included).
// To change the season, change these two dates (month is 1–12).
const SEASON_START = { month: 12, day: 6 };
const SEASON_LAST_DAY = { month: 1, day: 1 };

function isSnowSeason(now = new Date()) {
  const month = now.getMonth() + 1;
  const day = now.getDate();
  const inDecember = month === SEASON_START.month && day >= SEASON_START.day;
  const inJanuary = month === SEASON_LAST_DAY.month && day <= SEASON_LAST_DAY.day;
  return inDecember || inJanuary;
}

/** False while prerendering and on first render, then true in season. */
export function useSnowSeason() {
  const [active, setActive] = useState(false);
  useEffect(() => {
    setActive(isSnowSeason());
  }, []);
  return active;
}

function Flakes() {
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
    <div className="snow" aria-hidden="true">
      {flakes.map((f) => (
        <i
          key={f.id}
          className="snow-flake"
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

/** Snowfall on all pages. Rendered once in App. */
export default function Snow() {
  const active = useSnowSeason();
  return active ? <Flakes /> : null;
}
