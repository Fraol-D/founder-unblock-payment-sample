import assert from "node:assert/strict";
import test from "node:test";
import { POST } from "../app/api/pay/route.ts";

test("POST /api/pay returns 200 and paid status", async () => {
  const response = await POST();
  const body = await response.json();

  assert.equal(response.status, 200);
  assert.equal(body.status, "paid");
});
