import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { stripe } from "@/lib/stripe";
import {
  encodeOrderPayloadForMetadata,
  isValidOrderRequestPayload,
  type OrderRequestItem,
} from "@/lib/order";
import { calculateShippingCost } from "@/lib/shipping";

function describeItem(item: OrderRequestItem): string {
  const parts = [
    item.bottles > 0 ? `${item.bottles} bottle(s)` : null,
    item.boxes > 0 ? `${item.boxes} box(es)` : null,
  ].filter(Boolean);
  return parts.join(" + ") || `${item.bottlesTotal} bottle(s)`;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (!isValidOrderRequestPayload(body)) {
      return NextResponse.json(
        { error: "Invalid order request." },
        { status: 400 }
      );
    }

    const origin =
      request.headers.get("origin") ?? (await headers()).get("origin");
    if (!origin) {
      return NextResponse.json(
        { error: "Unable to determine site origin." },
        { status: 400 }
      );
    }

    // Recompute shipping server-side from the trusted country + quantity
    // rather than the client-supplied value, so it can't be tampered with.
    const totalBottles = body.items.reduce(
      (sum, item) => sum + item.bottlesTotal,
      0
    );
    const shippingCost = calculateShippingCost(
      body.customer.country,
      totalBottles
    );
    const verifiedBody = { ...body, shippingCost };

    const shippingLineItem =
      shippingCost > 0
        ? [
            {
              price_data: {
                currency: "eur",
                product_data: { name: "Shipping" },
                unit_amount: Math.round(shippingCost * 100),
              },
              quantity: 1,
            },
          ]
        : [];

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      customer_email: body.customer.email,
      line_items: [
        ...body.items.map((item) => ({
          price_data: {
            currency: "eur",
            product_data: {
              name: `${item.name}${item.vintage ? ` (${item.vintage})` : ""}`,
              description: describeItem(item),
            },
            unit_amount: Math.round(item.lineTotal * 100),
          },
          quantity: 1,
        })),
        ...shippingLineItem,
      ],
      success_url: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/checkout`,
      metadata: encodeOrderPayloadForMetadata(verifiedBody),
    });

    if (!session.url) {
      return NextResponse.json(
        { error: "Failed to create checkout session." },
        { status: 502 }
      );
    }

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error("Stripe checkout session error:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
