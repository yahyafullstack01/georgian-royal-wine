import "server-only";

import type Stripe from "stripe";
import { stripe } from "@/lib/stripe";
import {
  decodeOrderPayloadFromMetadata,
  formatCustomerConfirmationEmail,
  formatStaffOrderEmail,
} from "@/lib/order";
import { getNotificationEmail, isMailConfigured, sendMail } from "@/lib/mail";
import { buildInvoiceNumber, generateInvoicePdf } from "@/lib/invoice";

const FULFILLED_FLAG = "order_emailed";

export interface FulfillResult {
  email: string;
  subtotal: number;
  shippingCost: number;
  total: number;
  transactionId: string;
  currency: string;
  items: { name: string; price: number; quantity: number }[];
}

/**
 * Sends the staff + customer order emails for a paid checkout session, exactly
 * once. Uses the session's own Stripe metadata as the idempotency lock (set
 * after sending) so the success-page confirm call and the webhook — which run
 * as separate, possibly concurrent serverless invocations — never double-send.
 */
export async function fulfillCheckoutSession(
  session: Stripe.Checkout.Session
): Promise<FulfillResult | null> {
  if (session.payment_status !== "paid") return null;

  const metadata = (session.metadata ?? null) as Record<string, string> | null;
  const payload = decodeOrderPayloadFromMetadata(metadata);
  if (!payload) return null;

  const paymentIntentId =
    typeof session.payment_intent === "string"
      ? session.payment_intent
      : (session.payment_intent?.id ?? session.id);

  const result: FulfillResult = {
    email: payload.customer.email,
    subtotal: payload.subtotal,
    shippingCost: payload.shippingCost,
    total: payload.subtotal + payload.shippingCost,
    transactionId: paymentIntentId,
    currency: (session.currency ?? "eur").toUpperCase(),
    items: payload.items.map((item) => ({
      name: item.name,
      price: item.bottlesTotal > 0 ? item.lineTotal / item.bottlesTotal : item.lineTotal,
      quantity: item.bottlesTotal,
    })),
  };

  if (metadata?.[FULFILLED_FLAG] === "true") {
    return result;
  }

  // Claim the lock first so a concurrent call sees it immediately. Stripe
  // metadata updates aren't atomic compare-and-swap, so a tiny race window
  // remains, but it only risks a rare duplicate email, never a missed one.
  await stripe.checkout.sessions.update(session.id, {
    metadata: { ...metadata, [FULFILLED_FLAG]: "true" },
  });

  const notifyEmail = getNotificationEmail();
  if (isMailConfigured() && notifyEmail) {
    const staffEmail = formatStaffOrderEmail(payload);
    const customerEmail = formatCustomerConfirmationEmail(payload);

    const invoiceNumber = buildInvoiceNumber(paymentIntentId, new Date());
    let invoiceAttachment;
    let invoiceError: string | undefined;
    try {
      const pdf = await generateInvoicePdf(payload, {
        invoiceNumber,
        date: new Date(),
      });
      invoiceAttachment = {
        filename: `${invoiceNumber}.pdf`,
        content: pdf,
        contentType: "application/pdf",
      };
    } catch (error) {
      invoiceError = error instanceof Error ? error.message : String(error);
      console.error("Invoice PDF generation failed:", error);
    }

    // Vercel's log retention is short, so an invoice failure must be visible
    // from the email itself — not only the console — or it goes unnoticed
    // until a client asks for it days later.
    const failureNote = invoiceError
      ? `\n\n[SIN FACTURA — error al generar el PDF: ${invoiceError}]\n`
      : "";

    await sendMail({
      to: notifyEmail,
      replyTo: payload.customer.email,
      subject: invoiceAttachment
        ? `[PAID] ${staffEmail.subject}`
        : `[PAID] [SIN FACTURA] ${staffEmail.subject}`,
      text: `${staffEmail.text}${failureNote}`,
      html: failureNote
        ? `${staffEmail.html}<p style="color:#b91c1c;font-weight:bold;">${failureNote.trim()}</p>`
        : staffEmail.html,
      attachments: invoiceAttachment ? [invoiceAttachment] : undefined,
    });

    await sendMail({
      to: payload.customer.email,
      replyTo: notifyEmail,
      subject: customerEmail.subject,
      text: customerEmail.text,
      html: customerEmail.html,
    });
  } else {
    console.log("Paid order received (email not configured):", payload);
  }

  return result;
}
