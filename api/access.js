// Vercel function: the 6-digit code lives only in the ACCESS_CODE environment variable.
import { timingSafeEqual } from "node:crypto";

export default async function handler(req, res) {
  const expected = process.env.ACCESS_CODE ?? "", code = String(req.body?.code ?? "");
  if (req.method !== "POST") return res.status(405).json({ error: "POST only" });
  if (!/^\d{6}$/.test(expected)) return res.status(503).json({ error: "Access code is not configured" });
  if (/^\d{6}$/.test(code) && timingSafeEqual(Buffer.from(code), Buffer.from(expected))) return res.status(200).json({ id: "guest", name: "Guest", role: "designer" });
  await new Promise(done => setTimeout(done, 1500));
  return res.status(401).json({ error: "Wrong code" });
}
