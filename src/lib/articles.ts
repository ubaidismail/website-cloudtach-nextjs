export interface Article {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content?: string;
  image: string;
  author: string;
  published_at: string;
}

/** Only the hosts allowed in next.config.ts can be resized; any other image is served as it is. */
export function canOptimizeImage(src: string): boolean {
  return src.startsWith("https://portal.cloudtach.com/storage/");
}

function getArticleApiBaseUrl(): string | null {
  const baseUrl = process.env.ARTICLE_API_URL?.trim().replace(/\/+$/, "");
  if (!baseUrl) {
    console.error("ARTICLE_API_URL environment variable is not configured.");
    return null;
  }
  return baseUrl;
}

/** Strips unsafe tags, inline event handlers, and scriptable URLs from article HTML. */
export function sanitizeArticleHtml(html: string): string {
  return html
    .replace(/<\s*(script|style|iframe|object|embed|svg|math|form|input|button|textarea|select|meta|link|base)[^>]*>[\s\S]*?<\s*\/\s*\1\s*>/gi, "")
    .replace(/<\s*(script|style|iframe|object|embed|svg|math|form|input|button|textarea|select|meta|link|base)\b[^>]*\/?>/gi, "")
    .replace(/\s+on[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(/\s+(href|src|xlink:href)\s*=\s*(?:"\s*(?:javascript|vbscript|data):[^"]*"|'\s*(?:javascript|vbscript|data):[^']*'|(?:javascript|vbscript|data):[^\s>]+)/gi, ' $1="#"');
}

export function formatArticleDate(isoDate?: string): string {
  if (!isoDate) return "";
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return "";
  return parsed.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function estimateReadMinutes(html?: string): number {
  if (!html) return 2;
  const words = html.replace(/<[^>]+>/g, " ").trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

export async function getArticles(perPage = 6): Promise<Article[]> {
  const baseUrl = getArticleApiBaseUrl();
  if (!baseUrl) return [];

  try {
    const res = await fetch(`${baseUrl}/articles?per_page=${perPage}`, {
      next: { revalidate: 300 },
    });

    if (!res.ok) {
      console.error(`Failed to load articles (${res.status})`);
      return [];
    }

    const json = await res.json();

    if (!Array.isArray(json?.data)) {
      console.error("Unexpected articles response:", json);
      return [];
    }

    return json.data;
  } catch (error) {
    console.error("Failed to fetch articles:", error);
    return [];
  }
}

export async function getArticle(slug: string): Promise<Article | null> {
  const baseUrl = getArticleApiBaseUrl();
  if (!baseUrl) return null;

  try {
    const res = await fetch(`${baseUrl}/articles/${encodeURIComponent(slug)}`, {
      next: { revalidate: 300 },
    });

    if (res.status === 404) return null;
    if (!res.ok) {
      console.error(`Failed to load article (${res.status})`);
      return null;
    }

    const json = await res.json();
    return json?.data ?? null;
  } catch (error) {
    console.error(`Failed to fetch article ${slug}:`, error);
    return null;
  }
}
