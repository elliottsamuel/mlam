// Static build (midlife-mystic.com/mlam): team inquiries go to Formspree, which emails them on.
export async function submitTeamInquiry({ data }: { data: Record<string, unknown> }) {
  const res = await fetch("https://formspree.io/f/xzegdrar", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ ...data, _subject: `Team inquiry (Market like a Mystic): ${String(data["name"] ?? data["email"] ?? "")}`, _replyto: data["email"], source: "midlife-mystic.com/mlam" }),
  });
  if (!res.ok) throw new Error("Could not send inquiry");
  return { saved: true };
}
