// Signup reporting is daily; explicit presenter/pre-order alerts remain immediate.
// The owner's address comes from the server's OWNER_EMAIL setting, so it never appears in the code.
const OWNER_EMAIL = (process.env["OWNER_EMAIL"] ?? "").toLowerCase();

export async function notifyOwner(data: { kind: "signup" | "presenter" | "preorder"; email: string; name?: string; source?: string; message?: string }, idempotencyKey?: string) {
  if (data.kind === "signup" || (OWNER_EMAIL && data.email.toLowerCase() === OWNER_EMAIL)) return;
  try {
    const { sendTemplateEmail } = await import("@/lib/email-templates/send-email");
    await sendTemplateEmail("owner-alert", "guide@midlife-mystic.com", { senderName: "The Mystic Method", templateData: data, ...(idempotencyKey ? { idempotencyKey } : {}) });
  } catch (error) {
    console.error("owner alert failed", error);
  }
}
