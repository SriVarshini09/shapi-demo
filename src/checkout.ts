const STRIPE = "https://api.stripe.com";

export async function openCheckout(priceId: string, returnUrl: string): Promise<string> {
  const res = await fetch(`${STRIPE}/v1/checkout/sessions`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.STRIPE_SECRET_KEY ?? "sk_test_demo"}`,
      "Content-Type": "application/x-www-form-urlencoded",
      "Stripe-Version": "2026-03-25.dahlia",
    },
    body: new URLSearchParams({
      mode: "payment",
      ui_mode: "embedded_page",
      "line_items[0][price]": priceId,
      "line_items[0][quantity]": "1",
      return_url: `${returnUrl}?session_id={CHECKOUT_SESSION_ID}`,
    }),
  });
  if (!res.ok) throw new Error(`Stripe checkout session failed with ${res.status}`);
  const body = (await res.json()) as { client_secret: string };
  return body.client_secret;
}
