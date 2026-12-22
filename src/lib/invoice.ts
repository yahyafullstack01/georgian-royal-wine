import "server-only";

import PDFDocument from "pdfkit";
import type { OrderRequestPayload } from "@/lib/order";
import { getWineContent } from "@/data/wineContent";

const VAT_RATE = 0.21; // Spain, standard rate

const ISSUER = {
  name: "STAS BUILDING SERVICIO SL.",
  addressLines: [
    "Calle Pico Revolcadores, 23 - 8 UR Ciudad QU",
    "Rojales (03170), Alicante/Alacant, España",
  ],
  taxId: "B16448961",
  phone: "+4917640332238",
  email: "sbs@sb-servicio.com",
  bankName: "Banco Sabadell",
  iban: "ES15 0081 0628 8100 0335 5039",
};

// PDFKit's standard fonts (Helvetica) can only encode WinAnsi/Latin-1
// characters. Any other script (Cyrillic, Greek, CJK, emoji, …) — which can
// show up here from a non-Spanish locale checkout — makes doc.text() throw
// and silently drops the whole invoice. Replace anything outside that range
// instead of risking a crash.
function safe(text: string): string {
  return text.replace(/[^\x20-\x7E -ÿ€]/g, "?");
}

function eur(amount: number): string {
  return amount.toLocaleString("es-ES", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }) + "€";
}

export function buildInvoiceNumber(paymentIntentId: string, date: Date): string {
  const yy = String(date.getFullYear()).slice(-2);
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const dd = String(date.getDate()).padStart(2, "0");
  const ref = paymentIntentId.replace(/\W/g, "").slice(-6).toUpperCase();
  return `F${yy}${mm}${dd}-${ref}`;
}

export async function generateInvoicePdf(
  payload: OrderRequestPayload,
  opts: { invoiceNumber: string; date: Date }
): Promise<Buffer> {
  const { customer, items, shippingCost } = payload;
  // Checkout charges the gross (VAT-included) line total, so the net base
  // and VAT amount are derived from it rather than added on top.
  const grossTotal =
    items.reduce((sum, item) => sum + item.lineTotal, 0) + shippingCost;
  const baseTotal = grossTotal / (1 + VAT_RATE);
  const vatTotal = grossTotal - baseTotal;

  const doc = new PDFDocument({ size: "A4", margin: 50 });
  const chunks: Buffer[] = [];
  doc.on("data", (chunk) => chunks.push(chunk));
  const done = new Promise<Buffer>((resolve) => {
    doc.on("end", () => resolve(Buffer.concat(chunks)));
  });

  doc.fontSize(22).font("Helvetica-Bold").text("Factura", 50, 50);

  doc.fontSize(10).font("Helvetica");
  doc.text(`Número  ${opts.invoiceNumber}`, 50, 90);
  doc.text(`Fecha  ${opts.date.toLocaleDateString("es-ES")}`, 50, 105);

  // Issuer (left) / client (right)
  const colLeftX = 50;
  const colRightX = 320;
  let y = 140;

  doc.font("Helvetica-Bold").text(ISSUER.name, colLeftX, y);
  doc.font("Helvetica");
  ISSUER.addressLines.forEach((line, i) => doc.text(line, colLeftX, y + 14 + i * 13));
  let ly = y + 14 + ISSUER.addressLines.length * 13;
  doc.text(ISSUER.taxId, colLeftX, ly);
  doc.text(ISSUER.phone, colLeftX, ly + 13);
  doc.text(ISSUER.email, colLeftX, ly + 26);

  doc.font("Helvetica-Bold").text("Cliente", colRightX, y);
  doc.font("Helvetica");
  const clientName = safe(
    customer.company?.trim()
      ? customer.company.trim()
      : `${customer.firstName} ${customer.lastName}`
  );
  doc.text(clientName, colRightX, y + 14, { width: 220 });
  const addr1 = [customer.address, customer.houseNumber].filter(Boolean).join(" ");
  const addr2 = customer.apartment?.trim() || "";
  const addr3 = `${customer.city}, ${customer.state} ${customer.zip}`.trim();
  const clientLines = [addr1, addr2, addr3, customer.country, customer.email, customer.phone]
    .filter(Boolean)
    .map(safe);
  clientLines.forEach((line, i) =>
    doc.text(line, colRightX, y + 30 + i * 13, { width: 220 })
  );

  // Items table
  const tableTop = 280;
  const col = { concept: 50, qty: 330, price: 390, total: 470 };

  doc.font("Helvetica-Bold").fontSize(9);
  doc.text("CONCEPTO", col.concept, tableTop);
  doc.text("UNIDADES", col.qty, tableTop);
  doc.text("PRECIO/UD", col.price, tableTop);
  doc.text("TOTAL", col.total, tableTop);
  doc
    .moveTo(50, tableTop + 14)
    .lineTo(545, tableTop + 14)
    .strokeColor("#cccccc")
    .stroke();

  doc.font("Helvetica").fontSize(9);
  let rowY = tableTop + 22;
  for (const item of items) {
    // The invoice is a Spanish tax document and must always show the
    // Spanish product name, regardless of which locale the customer
    // checked out in (item.name can be Russian/French/etc.).
    const esName = getWineContent(item.slug, "es")?.name ?? item.name;
    const title = safe(
      `${esName}${item.vintage ? ` (${item.vintage})` : ""}`
    );
    const qty = item.bottlesTotal;
    const unitPrice = qty > 0 ? item.lineTotal / qty : item.lineTotal;
    doc.text(title, col.concept, rowY, { width: 270 });
    doc.text(String(qty), col.qty, rowY);
    doc.text(eur(unitPrice), col.price, rowY);
    doc.text(eur(item.lineTotal), col.total, rowY);
    rowY += 20;
  }

  rowY += 6;
  doc
    .moveTo(330, rowY)
    .lineTo(545, rowY)
    .strokeColor("#cccccc")
    .stroke();
  rowY += 10;

  // Products and shipping are always shown as two separate totals, before
  // the combined VAT/grand-total block below.
  const productsTotal = items.reduce((sum, item) => sum + item.lineTotal, 0);
  doc.font("Helvetica").text("Subtotal productos", 330, rowY);
  doc.text(eur(productsTotal), col.total, rowY);
  rowY += 16;
  doc.text("Gastos de envío", 330, rowY);
  doc.text(shippingCost > 0 ? eur(shippingCost) : "Gratis", col.total, rowY);
  rowY += 16;

  rowY += 4;
  doc
    .moveTo(330, rowY)
    .lineTo(545, rowY)
    .strokeColor("#cccccc")
    .stroke();
  rowY += 10;

  doc.font("Helvetica").text("BASE IMPONIBLE", 330, rowY);
  doc.text(eur(baseTotal), col.total, rowY);
  rowY += 16;
  doc.text(`IVA ${Math.round(VAT_RATE * 100)}%`, 330, rowY);
  doc.text(eur(vatTotal), col.total, rowY);
  rowY += 16;
  doc.font("Helvetica-Bold").text("TOTAL", 330, rowY);
  doc.text(eur(grossTotal), col.total, rowY);

  rowY += 50;
  doc.font("Helvetica-Bold").fontSize(9).text(ISSUER.bankName, 50, rowY);
  doc.font("Helvetica").text(`IBAN: ${ISSUER.iban}`, 50, rowY + 14);

  doc.end();
  return done;
}
