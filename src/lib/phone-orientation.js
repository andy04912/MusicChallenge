import { useEffect, useState } from "react";
import { installedMode } from "./pwa.js";

// The notice covers everything, so both signals must agree. An open keyboard can
// make a portrait viewport wider than tall, and some devices misreport their
// orientation while the page is clearly portrait.
export function isPhone(win = window) {
  return (
    !!win.matchMedia?.("(pointer: coarse)").matches &&
    Math.min(win.screen.width, win.screen.height) < 600
  );
}
export function isLandscapePhone(win = window) {
  if (!isPhone(win) || win.innerWidth <= win.innerHeight) return false;
  const type = win.screen.orientation?.type;
  return type
    ? type.startsWith("landscape")
    : Math.abs(win.orientation ?? 0) === 90;
}
// Installed apps may lock the orientation. Browsers and iOS refuse, so the
// rotate notice remains the fallback.
async function lockPortrait() {
  try {
    await screen.orientation.lock("portrait");
  } catch {
    /* Unsupported or not allowed here. */
  }
}
export default function useLandscapePhone(enabled = true) {
  const [landscape, setLandscape] = useState(
    () => enabled && isLandscapePhone(),
  );
  useEffect(() => {
    const update = () => setLandscape(enabled && isLandscapePhone());
    update();
    if (!enabled) return;
    if (isPhone() && installedMode()) void lockPortrait();
    const orientation = window.screen.orientation;
    orientation?.addEventListener?.("change", update);
    window.addEventListener("orientationchange", update);
    window.addEventListener("resize", update);
    return () => {
      orientation?.removeEventListener?.("change", update);
      window.removeEventListener("orientationchange", update);
      window.removeEventListener("resize", update);
    };
  }, [enabled]);
  return landscape;
}
