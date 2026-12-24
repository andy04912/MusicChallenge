import { useEffect, useState } from "react";
import { CheckIcon } from "@phosphor-icons/react";
import "./PartyReady.css";

const secondsUntil = (time) =>
  Math.max(0, Math.ceil((time - Date.now()) / 1000));
function useCountdown(time) {
  const [, tick] = useState(0);
  const left = time === null ? null : secondsUntil(time);
  useEffect(() => {
    if (time === null || !secondsUntil(time)) return;
    const timer = setInterval(() => {
      tick((value) => value + 1);
      if (!secondsUntil(time)) clearInterval(timer);
    }, 250);
    return () => clearInterval(timer);
  }, [time]);
  return left;
}
// The server decides when a song may start; this only mirrors its countdown.
export default function PartyReady({
  ready,
  readyCount,
  total,
  forceAt = null,
  showReady = true,
  disabled = false,
  onReady,
  onForce,
  children,
}) {
  const left = useCountdown(forceAt);
  return (
    <div className="party-gather">
      {showReady && (
        <button
          type="button"
          className={`primary ${ready ? "is-ready" : ""}`}
          disabled={disabled || ready}
          onClick={onReady}
        >
          {ready ? (
            <>
              <CheckIcon aria-hidden="true" weight="bold" /> 已準備
            </>
          ) : (
            "準備"
          )}
        </button>
      )}
      <button
        type="button"
        className="party-force"
        disabled={disabled || !ready || left !== 0}
        onClick={onForce}
      >
        強制開始{left ? `（${left} 秒）` : ""}
      </button>
      <p className="party-gather-note" role="status">
        {readyCount} / {total} 位玩家已準備
      </p>
      {children && <p className="party-gather-note">{children}</p>}
    </div>
  );
}
