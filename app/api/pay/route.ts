import { demoConfig } from "../../../lib/demo-config.ts";

export async function POST() {
  const paymentToken = demoConfig.mockPaymentsToken;

  if (!paymentToken) {
    return Response.json(
      { ok: false, error: "Payment is not configured" },
      { status: 500 },
    );
  }

  return Response.json({ ok: true, status: "paid" }, { status: 200 });
}
