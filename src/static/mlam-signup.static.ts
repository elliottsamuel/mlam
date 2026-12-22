// Static build (midlife-mystic.com/mlam): there is no server, so sign-ups go straight to the Kit form.
const KIT_FORM_ID = "10309781";

async function toKit(email: string, from: string) {
  const url = `https://app.kit.com/forms/${KIT_FORM_ID}/subscriptions`;
  const body = () => { const f = new FormData(); f.append("email_address", email); f.append("fields[signup_source]", from); return f; };
  try { await fetch(url, { method: "POST", headers: { Accept: "application/json" }, body: body() }); }
  catch { await fetch(url, { method: "POST", mode: "no-cors", body: body() }); } // Kit still records it
}

export async function submitMlamSignup({ data }: { data: { email: string; formId?: string; source?: string } }) {
  await toKit(data.email.toLowerCase(), [data.formId || "mlam", data.source].filter(Boolean).join(" · "));
  return { saved: true, sent: true, returning: false };
}
