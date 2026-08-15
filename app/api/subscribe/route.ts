import { BUTTONDOWN_SUBSCRIBE_URL } from "@/lib/site";

/**
 * Same-origin proxy for Buttondown signups so the client can read the
 * real outcome (Buttondown's embed endpoint returns 302 on success and
 * 400 for addresses it rejects, which an opaque no-cors POST can't see).
 */
export async function POST(req: Request) {
  const form = await req.formData().catch(() => null);
  const email = form?.get("email");
  if (typeof email !== "string" || !email.includes("@")) {
    return Response.json({ ok: false }, { status: 400 });
  }

  // Forward the subscriber's IP so Buttondown's anti-spam judges them,
  // not our (shared) server egress IP.
  const clientIp = req.headers.get("x-forwarded-for")?.split(",")[0].trim();

  const res = await fetch(BUTTONDOWN_SUBSCRIBE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      ...(clientIp ? { "X-Forwarded-For": clientIp } : {}),
    },
    body: new URLSearchParams({ email }).toString(),
    redirect: "manual",
  });

  const ok = res.status >= 200 && res.status < 400;
  return Response.json({ ok }, { status: ok ? 200 : 400 });
}
