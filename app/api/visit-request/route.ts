import { NextResponse } from "next/server";
import { isVisitRequestEmailConfigured, sendClientVisitRequestEmail, sendOwnerVisitRequestEmail } from "@/lib/notifications/visit-request-email";
import { isOwnerSmsConfigured, sendClientVisitRequestSms, sendOwnerVisitRequestSms } from "@/lib/notifications/visit-request-sms";
import { visitRequestRateLimit } from "@/lib/visit-request/rate-limit";
import { visitRequestReference } from "@/lib/visit-request/reference";
import { validateVisitRequestTiming, visitRequestSchema } from "@/lib/validation/visit-request";
import type { VisitRequestApiResponse } from "@/types/form";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function response(body: VisitRequestApiResponse, status = 200) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > 20_000) return response({ ok: false, message: "This request is too large." }, 413);

  const rateLimit = visitRequestRateLimit(request);
  if (!rateLimit.allowed) {
    return NextResponse.json(
      { ok: false, message: "Too many requests were submitted from this connection. Please try again shortly." } satisfies VisitRequestApiResponse,
      { status: 429, headers: { "Cache-Control": "no-store", "Retry-After": String(rateLimit.retryAfterSeconds) } },
    );
  }

  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return response({ ok: false, message: "We could not read this request. Please check the form and try again." }, 400);
  }

  const parsed = visitRequestSchema.safeParse(raw);
  if (!parsed.success) {
    return response({ ok: false, message: parsed.error.issues[0]?.message || "Please check the highlighted fields." }, 400);
  }

  const input = parsed.data;
  const timingError = validateVisitRequestTiming(input);
  if (timingError) return response({ ok: false, message: timingError }, 400);

  // Never claim a visit request was accepted unless at least one owner notification path is configured.
  if (!isVisitRequestEmailConfigured() && !isOwnerSmsConfigured()) {
    return response({ ok: false, message: "Online visit requests are not configured yet. Please use the booking or call option instead." }, 503);
  }

  const reference = visitRequestReference(input.requestId);
  const ownerDeliveries = await Promise.allSettled([
    sendOwnerVisitRequestEmail(input, reference),
    sendOwnerVisitRequestSms(input, reference),
  ]);
  const ownerDelivered = ownerDeliveries.some((result) => result.status === "fulfilled" && result.value.sent);

  if (!ownerDelivered) {
    console.error("visit-request owner delivery failed", ownerDeliveries.map((item) => item.status));
    return response({ ok: false, message: "We could not safely deliver your request to Vetifaction. Please use the booking or call option instead." }, 502);
  }

  const clientDeliveries = await Promise.allSettled([
    sendClientVisitRequestEmail(input, reference),
    sendClientVisitRequestSms(input, reference),
  ]);
  const emailSent = clientDeliveries[0]?.status === "fulfilled" && clientDeliveries[0].value.sent;
  const smsSent = clientDeliveries[1]?.status === "fulfilled" && clientDeliveries[1].value.sent;

  return response({
    ok: true,
    reference,
    message: "Your visit request has been received for review.",
    confirmations: { email: emailSent, sms: smsSent },
  });
}
