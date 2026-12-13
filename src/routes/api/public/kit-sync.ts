import { createFileRoute } from "@tanstack/react-router";
import { authenticateCronRequest } from "@/integrations/supabase/cron-auth";

const KIT = "https://api.convertkit.com/v3";
const SITE_TAG = "Mystic Method Site Signup";
const MEMBERSHIP_TAG = "Mystic Method Membership Interest";

async function tagId(secret: string, name: string): Promise<number> {
  const res = await fetch(`${KIT}/tags?api_secret=${encodeURIComponent(secret)}`);
  if (!res.ok) throw new Error(`Kit tags failed [${res.status}]: ${await res.text()}`);
  const { tags } = (await res.json()) as { tags: { id: number; name: string }[] };
  const found = tags.find((t) => t.name === name);
  if (found) return found.id;
  const created = await fetch(`${KIT}/tags`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ api_secret: secret, tag: { name } }),
  });
  if (!created.ok) throw new Error(`Kit tag create failed [${created.status}]: ${await created.text()}`);
  return ((await created.json()) as { id: number }).id;
}

async function subscribe(secret: string, tag: number, email: string) {
  const res = await fetch(`${KIT}/tags/${tag}/subscribe`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ api_secret: secret, email }),
  });
  if (!res.ok) console.error(`Kit subscribe failed [${res.status}]: ${await res.text()}`);
  return res.ok;
}

/** Copies recent site emails into Kit with tags. Kit tagging is idempotent, so overlapping windows are safe. */
export const Route = createFileRoute("/api/public/kit-sync")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const authFailure = await authenticateCronRequest(request);
        if (authFailure) return authFailure;
        const secret = process.env["KIT_API_SECRET"];
        if (!secret) return Response.json({ error: "Kit not configured" }, { status: 500 });
        const body = (await request.json().catch(() => ({}))) as { minutes?: number };
        const minutes = Math.min(Math.max(Number(body.minutes) || 30, 1), 60 * 24 * 365);
        const since = new Date(Date.now() - minutes * 60_000).toISOString();
        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        const [site, votes, elite] = await Promise.all([
          supabaseAdmin.from("waitlist_signups").select("email").gte("created_at", since),
          supabaseAdmin.from("membership_votes").select("email").gte("created_at", since).not("email", "is", null),
          supabaseAdmin.from("elite_applications").select("email").gte("created_at", since),
        ]);
        const clean = (rows: { email: string | null }[] | null) =>
          [...new Set((rows ?? []).map((r) => r.email?.trim().toLowerCase()).filter((e): e is string => !!e && e.includes("@")))];
        const siteEmails = clean(site.data);
        const memberEmails = clean([...(votes.data ?? []), ...(elite.data ?? [])]);
        let ok = 0;
        if (siteEmails.length) {
          const id = await tagId(secret, SITE_TAG);
          for (const e of siteEmails) if (await subscribe(secret, id, e)) ok++;
        }
        if (memberEmails.length) {
          const id = await tagId(secret, MEMBERSHIP_TAG);
          for (const e of memberEmails) if (await subscribe(secret, id, e)) ok++;
        }
        return Response.json({ site: siteEmails.length, membership: memberEmails.length, ok });
      },
    },
  },
});
