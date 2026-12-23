import { NextResponse } from "next/server";

/** First-party relay for Saleshub visit tracking: page views to /api/in/view, watch progress to /api/in/watch. */
const SALESHUB = (process.env.SALESHUB_URL ?? "https://sales.xperiencewave.com").replace(/\/+$/, "");

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) return new NextResponse(null, { status: 204 });
  const watch = body.watch === true;
  if (watch && (!body.token || !body.pct)) return new NextResponse(null, { status: 204 });
  if (!watch && !body.visitor_id) return new NextResponse(null, { status: 204 });
  const payload = watch ? { token: body.token, pct: body.pct } : { url: body.url, visitor_id: body.visitor_id, token: body.token ?? null, utm: body.utm ?? {}, referrer: body.referrer ?? null };
  try {
    await fetch(`${SALESHUB}${watch ? "/api/in/watch" : "/api/in/view"}`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(payload), signal: AbortSignal.timeout(4000) });
  } catch { /* tracking never breaks the page */ }
  return new NextResponse(null, { status: 204 });
}
