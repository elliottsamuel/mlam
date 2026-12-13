import { track } from "@/lib/track";

/** Site-wide engagement capture: page views, time on page, every tap on a control, media plays, and where visitors leave. */
export function startAutoTrack() {
  let path = location.pathname;
  let entered = Date.now();
  let active = 0;
  let lastActive = Date.now();
  const visible = () => document.visibilityState === "visible";
  const tick = () => { if (visible()) active += Date.now() - lastActive; lastActive = Date.now(); };

  const leave = (reason: string) => {
    tick();
    track("page_exit", { page: path, seconds: Math.round((Date.now() - entered) / 1000), active_seconds: Math.round(active / 1000), reason });
  };
  const enter = () => {
    path = location.pathname; entered = Date.now(); active = 0; lastActive = Date.now();
    track("page_view", { page: path });
  };
  enter();

  const label = (el: Element) =>
    ((el.getAttribute("data-track") || el.getAttribute("aria-label") || (el as HTMLElement).innerText || el.getAttribute("title") || "") as string)
      .replace(/\s+/g, " ").trim().slice(0, 80);

  const onClick = (e: MouseEvent) => {
    const el = (e.target as Element | null)?.closest("button, a, [role=button], [role=radio], [role=tab], [role=checkbox], input[type=checkbox], input[type=radio], summary, label");
    if (!el) return;
    const props: Record<string, string> = { page: location.pathname, kind: el.tagName.toLowerCase(), label: label(el) || "(unlabeled)" };
    const href = el.getAttribute("href"); if (href) props["href"] = href.slice(0, 120);
    track("tap", props);
  };
  const onFocus = (e: FocusEvent) => {
    const el = e.target as HTMLElement;
    if (el.matches?.("input:not([type=checkbox]):not([type=radio]), textarea")) track("field_focus", { page: location.pathname, field: el.getAttribute("name") || el.getAttribute("aria-label") || el.getAttribute("placeholder")?.slice(0, 60) || el.id || "field" }, true);
  };
  const onPlay = (e: Event) => {
    const el = e.target as HTMLMediaElement;
    if (el.tagName === "AUDIO" || (el.tagName === "VIDEO" && !el.muted)) track("media_play", { page: location.pathname, kind: el.tagName.toLowerCase(), src: (el.currentSrc || "").split("/").pop()?.slice(0, 60) || "" });
  };

  document.addEventListener("click", onClick, true);
  document.addEventListener("focusin", onFocus, true);
  document.addEventListener("play", onPlay, true);
  document.addEventListener("visibilitychange", () => { if (visible()) lastActive = Date.now(); else { tick(); leave("hidden"); } });
  addEventListener("pagehide", () => leave("closed"));

  return (newPath: string) => { if (newPath === path) return; leave("navigated"); enter(); };
}
