"use client";
import { useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";

/**
 * Saleshub visit tracking. Posts a page view to our own /api/track (first-party, so ad blockers leave it alone), which
 * forwards it to Saleshub. A visit from a link Saleshub sent carries the lead token as ?t= (or ?lt=); we keep it in a
 * cookie so later visits without the parameter still tie back to the lead.
 *
 * Tracks the free training pages, the resources (blogs and tools), the webinar page, and any page when a lead token is
 * known. Everything else is left alone. Watch progress: call window.saleshubWatch(25 | 50 | 75 | 100) from the player.
 */
const TRACKED = [/^\/freetraining/, /^\/resources\//, /^\/ai-design-webinar/];
const COOKIE_TOKEN = "xw_lt"; const COOKIE_VISITOR = "xw_vid"; const YEAR = 60 * 60 * 24 * 365;

const getCookie = (name: string) => document.cookie.split("; ").find((c) => c.startsWith(name + "="))?.slice(name.length + 1) ?? null;
const setCookie = (name: string, value: string) => { document.cookie = `${name}=${encodeURIComponent(value)}; Max-Age=${YEAR}; Path=/; SameSite=Lax${location.protocol === "https:" ? "; Secure" : ""}`; };
const visitorId = () => { let v = getCookie(COOKIE_VISITOR); if (!v) { v = (crypto.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`); setCookie(COOKIE_VISITOR, v); } return decodeURIComponent(v); };
const post = (body: Record<string, unknown>) => {
  const json = JSON.stringify(body);
  if (navigator.sendBeacon) { try { if (navigator.sendBeacon("/api/track", new Blob([json], { type: "application/json" }))) return; } catch { /* fall through */ } }
  fetch("/api/track", { method: "POST", body: json, headers: { "content-type": "application/json" }, keepalive: true }).catch(() => {});
};

declare global { interface Window { saleshubWatch?: (pct: 25 | 50 | 75 | 100) => void } }

export default function SaleshubTracker() {
  const pathname = usePathname(); const search = useSearchParams();
  useEffect(() => {
    const fromUrl = search.get("t") || search.get("lt");
    if (fromUrl && /^[a-f0-9]{16,64}$/i.test(fromUrl)) setCookie(COOKIE_TOKEN, fromUrl);
    const token = fromUrl || (getCookie(COOKIE_TOKEN) ? decodeURIComponent(getCookie(COOKIE_TOKEN)!) : null);
    window.saleshubWatch = (pct) => { if (token) post({ watch: true, token, pct }); };
    if (!token && !TRACKED.some((re) => re.test(pathname))) return;
    const utm: Record<string, string> = {}; search.forEach((v, k) => { if (/^utm_/i.test(k)) utm[k.toLowerCase()] = v; });
    const url = new URL(location.href); url.hash = ""; ["t", "lt"].forEach((k) => url.searchParams.delete(k));
    post({ url: url.toString(), visitor_id: visitorId(), token, utm, referrer: document.referrer || null });
  }, [pathname, search]);
  return null;
}
