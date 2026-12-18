import "server-only";

/**
 * Lead capture (price alerts + newsletter). Forwards to LEADS_WEBHOOK_URL when set
 * (Zapier, Make, GoHighLevel, Klaviyo, etc.), otherwise logs to the server console.
 */
export async function captureLead(kind: "price_alert" | "newsletter", data: Record<string, unknown>) {
  const payload = { kind, ...data, createdAt: new Date().toISOString() };
  const url = process.env.LEADS_WEBHOOK_URL;
  if (!url) {
    console.info("[lead]", JSON.stringify(payload));
    return;
  }
  const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
  if (!res.ok) throw new Error(`Lead webhook failed: ${res.status}`);
}
