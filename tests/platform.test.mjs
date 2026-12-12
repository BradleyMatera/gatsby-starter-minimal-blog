import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { test } from "node:test";

const require = createRequire(import.meta.url);
const functions = "../netlify/functions/";

function isolate(t, name, implementation) {
  const id = require.resolve(functions + name);
  const previous = require.cache[id];
  require.cache[id] = { exports: implementation, loaded: true };
  t.after(() => {
    if (previous) require.cache[id] = previous;
    else delete require.cache[id];
  });
}

test("one-time checkout uses catalog cents, quantity and policy links without contacting Stripe", async t => {
  const product = { id: "demo", name: "Sample", active: true, currency: "USD", price_cents: 525 };
  isolate(t, "_db", { query: async () => ({ rows: [product] }) });
  const create = t.mock.fn(async () => ({ url: "https://example.invalid/checkout" }));
  isolate(t, "_stripe", { stripe: { checkout: { sessions: { create } } } });
  const { handler } = require(functions + "create_checkout_session");
  const event = { httpMethod: "POST", body: JSON.stringify({ product_id: product.id, quantity: 2 }) };
  const response = await handler(event);
  assert.equal(response.statusCode, 200);
  const [{ arguments: [session] }] = create.mock.calls;
  assert.equal(session.mode, "payment");
  assert.equal(session.line_items[0].quantity, 2);
  assert.equal(session.line_items[0].price_data.unit_amount, 525);
  assert.equal(session.line_items[0].price_data.currency, "usd");
  assert.equal(new URL(session.metadata.refund_policy_url).pathname, "/refund-policy/");
  product.active = false;
  assert.notEqual((await handler(event)).statusCode, 200);
  assert.equal(create.mock.callCount(), 1);
});

test("only website quotes create sales leads; support and professional inquiries need a message", async t => {
  const intake = t.mock.method(globalThis, "fetch", async () => ({ ok: true }));
  const send = t.mock.fn(async () => true);
  isolate(t, "_email", { sendContactNotification: send });
  const { handler } = require(functions + "contact-submit");
  const submit = fields => handler({
    httpMethod: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ name: "Sample", contact: "sample@example.invalid", ...fields }),
  });
  for (const topic of ["professional", "support", "general"]) {
    assert.equal((await submit({ topic })).statusCode, 400);
    assert.equal((await submit({ topic, goal: "Example request" })).statusCode, 200);
  }
  assert.equal(intake.mock.callCount(), 0);
  assert.equal((await submit({ business: "Example" })).statusCode, 200);
  assert.equal(intake.mock.callCount(), 1);
  assert.equal(send.mock.callCount(), 4);
});
