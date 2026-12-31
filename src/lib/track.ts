const SB_URL = "https://gnxytgyakfpplgbwnbij.supabase.co", SB_KEY = "sb_publishable_ZCNNbOQYQL9xx_wuzZUciA_BW7q6IH3";

const sent = new Set<string>();

export function sessionId() {
  try {
    let id = sessionStorage.getItem("mystic-session");
    if (!id) { id = crypto.randomUUID(); sessionStorage.setItem("mystic-session", id); }
    return id;
  } catch { return "anonymous"; }
}

/** An anonymous id kept on this browser, and which visit this is (a new visit after 30 minutes away), so returning visitors can be counted. */
function browserVisit(): { browser: string; visit_n: number; kit_subscriber?: string } {
  try {
    let b = localStorage.getItem("mystic-browser");
    if (!b) { b = crypto.randomUUID(); localStorage.setItem("mystic-browser", b); }
    const now = Date.now(), last = Number(localStorage.getItem("mystic-last") || 0);
    let n = Number(localStorage.getItem("mystic-visits") || 0);
    if (!n || now - last > 30 * 60 * 1000) { n += 1; localStorage.setItem("mystic-visits", String(n)); }
    localStorage.setItem("mystic-last", String(now));
    // Kit adds ck_subscriber_id to links in emails: remember it on this browser, so later visits link to the same subscriber
    const ck = new URLSearchParams(location.search).get("ck_subscriber_id")?.replace(/\D/g, "").slice(0, 20);
    if (ck) localStorage.setItem("mystic-kit", ck);
    const kit = localStorage.getItem("mystic-kit");
    return { browser: b, visit_n: n, ...(kit ? { kit_subscriber: kit } : {}) };
  } catch { return { browser: "unknown", visit_n: 0 }; }
}

const OPT_OUT = "mystic-notrack";
/** Visiting any page with ?notrack stops tracking on this browser; ?track resumes. */
export function isTrackingOptedOut() {
  try {
    const q = new URLSearchParams(location.search);
    if (q.has("notrack")) localStorage.setItem(OPT_OUT, "1");
    if (q.has("track")) localStorage.removeItem(OPT_OUT);
    return localStorage.getItem(OPT_OUT) === "1";
  } catch { return false; }
}

/** Where this visit came from: `?ref=` wins, otherwise a recognised referrer. Remembered for the browser session. */
export function visitSource(): string | null {
  try {
    const q = new URLSearchParams(location.search); const ref = (q.get("ref") || q.get("utm_source"))?.trim().toLowerCase().replace(/[^a-z0-9_-]/g, "").slice(0, 40);
    if (ref) { sessionStorage.setItem("mystic-source", ref); return ref; }
    const stored = sessionStorage.getItem("mystic-source");
    if (stored) return stored;
    if (/(^|\.)substack\.com$/.test(document.referrer ? new URL(document.referrer).hostname : "")) {
      sessionStorage.setItem("mystic-source", "substack"); return "substack";
    }
  } catch { /* ignore */ }
  return null;
}

/** Fire-and-forget anonymous event. `once` dedupes per page session. */
export function track(event: string, properties: Record<string, string | number | boolean> = {}, once = false) {
  if (typeof window === "undefined") return;
  if (isTrackingOptedOut()) return;
  if (!/(^|\.)marketlikeamystic\.com$/.test(location.hostname)) return; // only the live site: copies elsewhere and local previews stay out of the numbers
  const key = event + JSON.stringify(properties);
  if (once) { if (sent.has(key)) return; sent.add(key); }
  const source = visitSource();
  const q = new URLSearchParams(location.search);
  const utm: Record<string, string> = {};
  for (const k of ["utm_source", "utm_medium", "utm_campaign", "ck_subscriber_id"]) { const v = q.get(k); if (v) utm[k === "ck_subscriber_id" ? "from_email" : k] = k === "ck_subscriber_id" ? "1" : v.slice(0, 60); }
  const row = {
    visit: sessionId(),
    event: "mlam_" + event,
    version: "mlam",
    signed_in: false,
    props: { ...properties, ...utm, ...browserVisit(), ...(source ? { visit_source: source } : {}), path: location.pathname, referrer: document.referrer ? new URL(document.referrer).hostname : "" },
    device: innerWidth < 768 ? "mobile" : innerWidth < 1100 ? "tablet" : "desktop",
  };
  void fetch(SB_URL + "/rest/v1/app_events", { method: "POST", keepalive: true, headers: { apikey: SB_KEY, Authorization: "Bearer " + SB_KEY, "Content-Type": "application/json", Prefer: "return=minimal" }, body: JSON.stringify(row) }).catch(() => {});
}
