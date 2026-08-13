const OG_IMAGE =
  /<meta[^>]+property=["']og:image(?::secure_url)?["'][^>]+content=["']([^"']+)["']/i;
const OG_IMAGE_ALT =
  /<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image(?::secure_url)?["']/i;

export async function fetchOgImage(url: string): Promise<string | null> {
  try {
    const res = await fetch(url, {
      next: { revalidate: 86400 },
      headers: { "User-Agent": "Mozilla/5.0 (compatible; PortfolioBot/1.0)" },
      signal: AbortSignal.timeout(8000),
    });

    if (!res.ok) return null;

    const html = await res.text();
    const match = html.match(OG_IMAGE) ?? html.match(OG_IMAGE_ALT);
    if (!match?.[1]) return null;

    const imageUrl = match[1];
    return imageUrl.startsWith("http")
      ? imageUrl
      : new URL(imageUrl, url).href;
  } catch {
    return null;
  }
}
