const SITEMAP_CONTENT = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://app.inventashif.tech/</loc></url>
  <url><loc>https://app.inventashif.tech/download</loc></url>
  <url><loc>https://app.inventashif.tech/help</loc></url>
  <url><loc>https://app.inventashif.tech/trust</loc></url>
  <url><loc>https://app.inventashif.tech/privacy-policy</loc></url>
  <url><loc>https://app.inventashif.tech/terms-of-service</loc></url>
</urlset>
`;

export const dynamic = "force-static";

export function GET() {
  return new Response(SITEMAP_CONTENT, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
}
