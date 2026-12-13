import { useEffect, useState } from "react";
import { CALL_CHANGE_AT, getNextCall } from "@/lib/call-schedule";

/** Stable first render for hydration; refresh at the deadline and after backgrounding. */
export function useNextCall() {
  const [call, setCall] = useState(() => getNextCall(CALL_CHANGE_AT - 1));
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const update = () => {
      clearTimeout(timer);
      const next = getNextCall();
      setCall(next);
      // Recheck at expiry even if the tab stays open, and at historical schedule handoffs.
      const remaining = next.expiresAt ? next.expiresAt + 1 - Date.now() : 60_000;
      timer = setTimeout(update, Math.max(1, Math.min(remaining, 60_000)));
    };
    update();
    window.addEventListener("focus", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("focus", update);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);
  return call;
}