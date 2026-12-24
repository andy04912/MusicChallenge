import { DeviceRotateIcon } from "@phosphor-icons/react";
import useLandscapePhone from "../lib/phone-orientation.js";
import "./RotateNotice.css";

// Covers the page instead of replacing it, so the current game stays mounted.
export default function RotateNotice({ enabled = true }) {
  const landscape = useLandscapePhone(enabled);
  if (!landscape) return null;
  return (
    <div className="rotate-notice" role="alert">
      <DeviceRotateIcon aria-hidden="true" />
      <strong>請把手機轉直</strong>
      <p>轉回直向就能繼續，進度不會消失。</p>
    </div>
  );
}
