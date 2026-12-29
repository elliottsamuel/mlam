const SB_URL = "https://gnxytgyakfpplgbwnbij.supabase.co", SB_KEY = "sb_publishable_ZCNNbOQYQL9xx_wuzZUciA_BW7q6IH3";

const sent = new Set<string>();

export function sessionId() {
  try {
    let id = sessionStorage.getItem("mystic-session");
    if (!id) { id = crypto.randomUUID(); sessionStorage.setItem("mystic-session", id); }
    return id;
  } catch { return "anonymous"; }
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
    const ref = new URLSearchParams(location.search).get("ref")?.trim().toLowerCase().replace(/[^a-z0-9_-]/g, "").slice(0, 40);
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
    props: { ...properties, ...utm, ...(source ? { visit_source: source } : {}), path: location.pathname, referrer: document.referrer ? new URL(document.referrer).hostname : "" },
    device: innerWidth < 768 ? "mobile" : innerWidth < 1100 ? "tablet" : "desktop",
  };
  void fetch(SB_URL + "/rest/v1/app_events", { method: "POST", keepalive: true, headers: { apikey: SB_KEY, Authorization: "Bearer " + SB_KEY, "Content-Type": "application/json", Prefer: "return=minimal" }, body: JSON.stringify(row) }).catch(() => {});
}
