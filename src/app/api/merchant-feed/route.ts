import { wines } from "@/data/wines";
import { getWineContent } from "@/data/wineContent";
import { absoluteUrl, siteConfig } from "@/lib/seo";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function cdata(value: string): string {
  return `<![CDATA[${value}]]>`;
}

/**
 * Google Merchant Center product feed (RSS 2.0 + google: namespace).
 * Regenerated on every request from the live wine catalog, so price,
 * availability (inStock) and images always match the site — no manual
 * re-upload needed. Point the Merchant Center feed URL at /api/merchant-feed.
 */
export async function GET() {
  const items = wines
    .map((wine) => {
      const content = getWineContent(wine.slug, "es");
      const title = content.name;
      const description =
        content.tastingNotes?.trim() ||
        content.taste?.trim() ||
        content.aroma?.trim() ||
        content.classification;

      return `
    <item>
      <g:id>${escapeXml(wine.id)}</g:id>
      <title>${cdata(title)}</title>
      <description>${cdata(description)}</description>
      <link>${absoluteUrl(`/wines/${wine.slug}`)}</link>
      <g:image_link>${absoluteUrl(wine.image)}</g:image_link>
      <g:availability>${wine.inStock ? "in_stock" : "out_of_stock"}</g:availability>
      <g:price>${wine.price.toFixed(2)} EUR</g:price>
      <g:condition>new</g:condition>
      <g:brand>${escapeXml(siteConfig.name)}</g:brand>
      <g:identifier_exists>no</g:identifier_exists>
      <g:google_product_category>Food, Beverages &amp; Tobacco &gt; Beverages &gt; Alcoholic Beverages &gt; Wine</g:google_product_category>
    </item>`;
    })
    .join("");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
  <channel>
    <title>${escapeXml(siteConfig.name)} — Product Feed</title>
    <link>${siteConfig.url}</link>
    <description>Georgian wine catalog for Google Merchant Center</description>
    ${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
