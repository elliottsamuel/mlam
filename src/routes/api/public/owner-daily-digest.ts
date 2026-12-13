import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { authenticateCronRequest } from "@/integrations/supabase/cron-auth";
import { digestWindow, REPORT_TABLES, REPORT_TIME_ZONE, reportable, submittedFields, summarizeEvents } from "@/lib/owner-digest";
import type { ReportEvent, ReportRow } from "@/lib/owner-digest";

export const Route = createFileRoute("/api/public/owner-daily-digest")({
  server: { handlers: { POST: async ({ request }) => {
    const authFailure = await authenticateCronRequest(request);
    if (authFailure) return authFailure;
    const parsed = z.object({ kind: z.literal("daily") }).strict().safeParse(await request.json().catch(() => null));
    if (!parsed.success) return Response.json({ error: "Invalid request" }, { status: 400 });
    const window = digestWindow(new Date());
    if (!window) return Response.json({ skipped: true, reason: "Outside Pacific midnight" });
    try {
      const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
      const read = async (table: typeof REPORT_TABLES[number] | "site_events", start: string) => {
        const rows: ReportRow[] = [];
        for (let offset = 0; ; offset += 1000) {
          const { data, error } = await supabaseAdmin.from(table).select("*").gte("created_at", start).lt("created_at", window.end).order("created_at").order("id").range(offset, offset + 999);
          if (error) throw new Error("Reporting query failed");
          rows.push(...(data ?? []) as ReportRow[]);
          if (!data || data.length < 1000) return rows;
        }
      };
      const [sets, eventRows] = await Promise.all([
        Promise.all(REPORT_TABLES.map(async table => ({ table, rows: (await read(table, table === "waitlist_signups" || table === "delta_bridging_signups" ? window.previousStart : window.start)).filter(row => reportable(row, table)) }))),
        read("site_events", window.previousStart),
      ]);
      // Remove identifiable creator/test sessions as well as their individual rows.
      const excludedSessions = new Set(eventRows.filter(row => !reportable(row, "site_events")).map(row => String(row["session_id"])));
      const events = eventRows.filter(row => !excludedSessions.has(String(row["session_id"]))).map(row => ({ ...row, properties: row["properties"] && typeof row["properties"] === "object" ? row["properties"] : {} })) as unknown as ReportEvent[];
      const current = (row: ReportRow) => String(row["created_at"]) >= window.start;
      const signupSets = sets.filter(s => s.table === "waitlist_signups" || s.table === "delta_bridging_signups");
      const signupRows = signupSets.flatMap(s => s.rows.filter(current));
      const metrics = summarizeEvents(events.filter(e => e.created_at >= window.start));
      const previousMetrics = summarizeEvents(events.filter(e => e.created_at < window.start));
      const format = (time: string) => new Date(time).toLocaleString("en-US", { timeZone: REPORT_TIME_ZONE, weekday: "short", month: "short", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit", timeZoneName: "short" });
      const period = `${format(window.start)} to ${format(window.end)} (prior 24 hours)`;
      const { sendTemplateEmail } = await import("@/lib/email-templates/send-email");
      const result = await sendTemplateEmail("owner-daily-digest", "guide@midlife-mystic.com", {
        senderName: "The Mystic Method", idempotencyKey: `owner-daily-digest-${window.key}`,
        templateData: { period, metrics, previous: { visits: previousMetrics.visits, views: previousMetrics.views, signups: signupSets.reduce((n, s) => n + s.rows.filter(row => !current(row)).length, 0) }, signups: signupRows.length, uniqueEmails: new Set(signupRows.map(r => String(r["email"]).trim().toLowerCase())).size,
          forms: sets.map(s => ({ name: s.table.replaceAll("_", " "), entries: s.rows.filter(current).map(row => ({ time: format(String(row["created_at"])), fields: submittedFields(row) })) })),
        },
      });
      return Response.json({ sent: result.sent, ...(result.sent ? {} : { reason: result.reason }) });
    } catch {
      console.error("Daily owner digest could not be sent");
      return Response.json({ error: "Daily report failed" }, { status: 500 });
    }
  } } },
});