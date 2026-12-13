export const REPORT_TIME_ZONE = "America/Los_Angeles";
export const REPORT_TABLES = ["waitlist_signups", "delta_bridging_signups", "call_prep_shares", "daa_workshop_time_requests", "elite_applications", "experience_notes", "live_presenter_applications", "membership_votes", "pmf_course_preorders", "pmf_session_time_requests", "replay_notes", "show_contestant_applications", "mlam_call_signups"] as const;
export type ReportRow = Record<string, unknown>;
export interface ReportEvent { session_id: string; event_name: string; path: string | null; device: string | null; referrer: string | null; properties: Record<string, unknown>; created_at: string }
// The owner's own address comes from the server's OWNER_EMAIL setting, so it never appears in the code.
const ownerEmail = () => String((globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env?.["OWNER_EMAIL"] ?? "").trim().toLowerCase();
export function reportable(row: ReportRow, table: string) {
  const owner = ownerEmail();
  if (owner && String(row["email"] ?? "").trim().toLowerCase() === owner) return false;
  if (Object.values(row).some(v => typeof v === "string" && /internal verification|internal test|verification replay note/i.test(v))) return false;
  return table !== "replay_notes" || row["share_with_mystic"] === true || row["share_with_students"] === true;
}
// Two UTC checks cover both Pacific offsets; exactly one is in the midnight hour.
export function digestWindow(now: Date) {
  const parts = new Intl.DateTimeFormat("en-US", { timeZone: REPORT_TIME_ZONE, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", hourCycle: "h23" }).formatToParts(now);
  const part = (type: string) => parts.find(p => p.type === type)?.value ?? "";
  if (part("hour") !== "00") return null;
  const end = new Date(now); end.setUTCMinutes(0, 0, 0);
  return { start: new Date(end.getTime() - 86_400_000).toISOString(), end: end.toISOString(), previousStart: new Date(end.getTime() - 172_800_000).toISOString(), key: `${part("year")}-${part("month")}-${part("day")}` };
}
const VIEW_EVENTS = new Set(["homepage_view", "live_invitation_viewed", "callprep_view", "membership_view", "pmf_page_view", "app_viewed", "daa_page_view", "replays_view"]);
export function summarizeEvents(events: ReportEvent[]) {
  const pages = new Map<string, { views: number; sessions: Set<string>; completions: number; newCompletions: number }>();
  const sources = new Map<string, { sessions: Set<string>; completions: number }>();
  const devices = new Map<string, Set<string>>();
  const milestones: Record<string, number> = {};
  const visits = new Set<string>();
  for (const e of events) {
    milestones[e.event_name] = (milestones[e.event_name] ?? 0) + 1;
    const isView = VIEW_EVENTS.has(e.event_name);
    const isSignup = e.event_name === "signup_completed";
    const path = e.path || "unknown";
    const page = pages.get(path) ?? { views: 0, sessions: new Set<string>(), completions: 0, newCompletions: 0 };
    if (isView) { page.views++; page.sessions.add(e.session_id); visits.add(e.session_id); }
    if (isSignup) { page.completions++; if (e.properties["returning"] !== true) page.newCompletions++; }
    pages.set(path, page);
    const source = String(e.properties["channel"] || e.properties["visit_source"] || (path === "/live" ? e.properties["source"] || "ig-bio" : e.referrer || "direct / unknown"));
    const sourceStats = sources.get(source) ?? { sessions: new Set<string>(), completions: 0 };
    if (isView) sourceStats.sessions.add(e.session_id);
    if (isSignup) sourceStats.completions++;
    sources.set(source, sourceStats);
    if (isView) { const sessions = devices.get(e.device || "unknown") ?? new Set<string>(); sessions.add(e.session_id); devices.set(e.device || "unknown", sessions); }
  }
  return {
    visits: visits.size,
    views: [...pages.values()].reduce((n, p) => n + p.views, 0),
    pages: [...pages].filter(([, p]) => p.views || p.completions).map(([path, p]) => ({ path, views: p.views, visits: p.sessions.size, completions: p.completions, newCompletions: p.newCompletions, conversion: p.sessions.size ? `${(100 * p.completions / p.sessions.size).toFixed(1)}%` : "not available" })),
    sources: [...sources].filter(([, p]) => p.sessions.size || p.completions).map(([source, p]) => ({ source, visits: p.sessions.size, completions: p.completions, conversion: p.sessions.size ? `${(100 * p.completions / p.sessions.size).toFixed(1)}%` : "not available" })),
    devices: [...devices].map(([device, sessions]) => ({ device, visits: sessions.size })), milestones,
  };
}
export function submittedFields(row: ReportRow) {
  return Object.entries(row).filter(([key, value]) => !["id", "session_id", "created_at", "hidden", "avatar"].includes(key) && value !== null && value !== "").map(([key, value]) => ({ label: key.replaceAll("_", " "), value: typeof value === "object" ? JSON.stringify(value, null, 2) : String(value) }));
}