import { getDb } from "./db";
import { articles } from "../drizzle/schema";
import { eq, isNull, not, and, ne } from "drizzle-orm";
import { load } from "cheerio";

/**
 * Parse XML RSS feed using regex (Node.js compatible)
 */
function parseRSSFeed(xmlText: string): Array<{ title: string; link: string; description: string; pubDate: string; creator: string }> {
  const items: Array<{ title: string; link: string; description: string; pubDate: string; creator: string }> = [];

  // Extract all <item> blocks
  const itemRegex = /<item>([\s\S]*?)<\/item>/g;
  let match;

  while ((match = itemRegex.exec(xmlText)) !== null) {
    const itemContent = match[1];

    // Extract fields using regex
    const titleMatch = itemContent.match(/<title[^>]*>([^<]+)<\/title>/);
    const linkMatch = itemContent.match(/<link[^>]*>([^<]+)<\/link>/);
    const descMatch = itemContent.match(/<description[^>]*>([^<]+)<\/description>/);
    const pubDateMatch = itemContent.match(/<pubDate[^>]*>([^<]+)<\/pubDate>/);
    const creatorMatch = itemContent.match(/<creator[^>]*>([^<]+)<\/creator>/);

    if (titleMatch && linkMatch) {
      items.push({
        title: titleMatch[1]?.trim() || "",
        link: linkMatch[1]?.trim() || "",
        description: descMatch ? descMatch[1]?.trim() || "" : "",
        pubDate: pubDateMatch ? pubDateMatch[1]?.trim() || "" : "",
        creator: creatorMatch ? creatorMatch[1]?.trim() || "Gonçalo Nascimento Rodrigues" : "Gonçalo Nascimento Rodrigues",
      });
    }
  }

  return items;
}

/**
 * Fetch articles from Out of the Box (author-specific feed)
 */
export async function fetchOutOfTheBoxArticles(): Promise<
  Array<{ title: string; excerpt: string; url: string; source: string; author: string; publishedAt: Date }>
> {
  try {
    const feedUrl = "https://outofthebox.pt/author/goncalo-nascimento-rodrigues/feed/";
    const response = await fetch(feedUrl, { signal: AbortSignal.timeout(10000) });
    
    if (!response.ok) {
      console.error(`[Out of the Box] HTTP ${response.status}`);
      return [];
    }

    const text = await response.text();
    const items = parseRSSFeed(text);

    const articles: Array<{
      title: string;
      excerpt: string;
      url: string;
      source: string;
      author: string;
      publishedAt: Date;
    }> = items.map((item) => ({
      title: item.title,
      excerpt: item.description.substring(0, 200),
      url: item.link,
      source: "Out of the Box",
      author: item.creator,
      publishedAt: item.pubDate ? new Date(item.pubDate) : new Date(),
    }));

    console.log(`[Out of the Box] Fetched ${articles.length} articles`);
    return articles;
  } catch (error) {
    console.error("[Out of the Box] Error fetching articles:", error);
    return [];
  }
}

/**
 * Fetch articles from Doutor Finanças (author-specific)
 */
export async function fetchDoutorFinancasArticles(): Promise<
  Array<{ title: string; excerpt: string; url: string; source: string; author: string; publishedAt: Date }>
> {
  try {
    const authorUrl = "https://www.doutorfinancas.pt/autor/goncalo-nascimento-rodrigues/";
    const response = await fetch(authorUrl, { signal: AbortSignal.timeout(10000) });

    if (!response.ok) {
      console.error(`[Doutor Finanças] HTTP ${response.status}`);
      return [];
    }

    const html = await response.text();
    const $ = load(html);
    const articles: Array<{
      title: string;
      excerpt: string;
      url: string;
      source: string;
      author: string;
      publishedAt: Date;
    }> = [];

    // Look for article links specifically in the author page
    // Filter out navigation links and focus on article URLs
    const urls = new Set<string>();

    $('a[href*="/artigo/"]').each((_, el) => {
      const href = $(el).attr("href");
      const text = $(el).text()?.trim() || "";
      
      // Filter out navigation links - they typically have short text or common words
      const isShortText = text.length < 15;
      const isNavLink = ["home", "sobre", "contacto", "login", "ver", "mais", "voltar", "menu", "artigos", "compra", "crédito", "investimentos", "seguros", "família", "emprego", "impostos"].some(kw => text.toLowerCase().includes(kw));
      
      if (href && !isShortText && !isNavLink && !urls.has(href)) {
        urls.add(href);
        const fullUrl = href.startsWith("http") ? href : "https://www.doutorfinancas.pt" + href;

        articles.push({
          title: text.substring(0, 200),
          excerpt: "",
          url: fullUrl,
          source: "Doutor Finanças",
          author: "Gonçalo Nascimento Rodrigues",
          publishedAt: new Date(),
        });
      }
    });

    console.log(`[Doutor Finanças] Fetched ${articles.length} articles`);
    return articles;
  } catch (error) {
    console.error("[Doutor Finanças] Error fetching articles:", error);
    return [];
  }
}

/**
 * Fetch articles from Massimo Forte
 */
export async function fetchMassimoForteArticles(): Promise<
  Array<{ title: string; excerpt: string; url: string; source: string; author: string; publishedAt: Date }>
> {
  try {
    const baseUrl = "https://massimoforte.com/blog/";
    const response = await fetch(baseUrl, { signal: AbortSignal.timeout(10000) });

    if (!response.ok) {
      console.error(`[Massimo Forte] HTTP ${response.status}`);
      return [];
    }

    const html = await response.text();
    const $ = load(html);
    const articles: Array<{
      title: string;
      excerpt: string;
      url: string;
      source: string;
      author: string;
      publishedAt: Date;
    }> = [];

    // Look for links containing "goncalo-nascimento-rodrigues"
    const urls = new Set<string>();

    $('a[href*="goncalo-nascimento-rodrigues"]').each((_, el) => {
      const href = $(el).attr("href");
      const title = $(el).text() || $(el).find("h2, h3, .title").text();

      if (href && !urls.has(href)) {
        urls.add(href);
        const fullUrl = href.startsWith("http") ? href : "https://massimoforte.com" + href;

        articles.push({
          title: title.trim().substring(0, 200) || fullUrl.split("/").pop()?.replace(/-/g, " ") || "Artigo",
          excerpt: "",
          url: fullUrl,
          source: "Outros",
          author: "Gonçalo Nascimento Rodrigues",
          publishedAt: new Date(),
        });
      }
    });

    console.log(`[Massimo Forte] Fetched ${articles.length} articles`);
    return articles;
  } catch (error) {
    console.error("[Massimo Forte] Error fetching articles:", error);
    return [];
  }
}

/**
 * Fetch articles from imoVirtual
 */
export async function fetchImoVirtualArticles(): Promise<
  Array<{ title: string; excerpt: string; url: string; source: string; author: string; publishedAt: Date }>
> {
  try {
    const baseUrl = "https://www.imovirtual.com/noticias/";
    const response = await fetch(baseUrl, { signal: AbortSignal.timeout(10000) });

    if (!response.ok) {
      console.error(`[imoVirtual] HTTP ${response.status}`);
      return [];
    }

    const html = await response.text();
    const $ = load(html);
    const articles: Array<{
      title: string;
      excerpt: string;
      url: string;
      source: string;
      author: string;
      publishedAt: Date;
    }> = [];

    // Look for articles mentioning Gonçalo
    const urls = new Set<string>();

    $('a[href*="goncalo"], a[href*="gonçalo"]').each((_, el) => {
      const href = $(el).attr("href");
      const title = $(el).text() || $(el).find("h2, h3, .title").text();

      if (href && title && !urls.has(href)) {
        urls.add(href);
        const fullUrl = href.startsWith("http") ? href : "https://www.imovirtual.com" + href;

        articles.push({
          title: title.trim().substring(0, 200),
          excerpt: "",
          url: fullUrl,
          source: "Outros",
          author: "Gonçalo Nascimento Rodrigues",
          publishedAt: new Date(),
        });
      }
    });

    // Also check for known article
    if (html.toLowerCase().includes("afina") && html.toLowerCase().includes("bolha")) {
      const knownUrl = "https://www.imovirtual.com/noticias/destaques/afina-vivemos-em-bolha-imobiliaria/";
      if (!urls.has(knownUrl)) {
        articles.push({
          title: "Afina: vivemos em bolha imobiliária?",
          excerpt: "",
          url: knownUrl,
          source: "Outros",
          author: "Gonçalo Nascimento Rodrigues",
          publishedAt: new Date(),
        });
      }
    }

    console.log(`[imoVirtual] Fetched ${articles.length} articles`);
    return articles;
  } catch (error) {
    console.error("[imoVirtual] Error fetching articles:", error);
    return [];
  }
}

/**
 * Fetch articles from Idealista
 */
export async function fetchIdealstaArticles(): Promise<
  Array<{ title: string; excerpt: string; url: string; source: string; author: string; publishedAt: Date }>
> {
  try {
    const baseUrl = "https://www.idealista.pt/news/";
    const response = await fetch(baseUrl, { signal: AbortSignal.timeout(10000) });

    if (!response.ok) {
      console.error(`[Idealista] HTTP ${response.status}`);
      return [];
    }

    const html = await response.text();
    const $ = load(html);
    const articles: Array<{
      title: string;
      excerpt: string;
      url: string;
      source: string;
      author: string;
      publishedAt: Date;
    }> = [];

    // Look for links containing "goncalo"
    const urls = new Set<string>();

    $('a[href*="goncalo"], a[href*="gonçalo"]').each((_, el) => {
      const href = $(el).attr("href");
      const title = $(el).text() || $(el).find("h2, h3, .title").text();

      if (href && title && !urls.has(href)) {
        urls.add(href);
        const fullUrl = href.startsWith("http") ? href : "https://www.idealista.pt" + href;

        articles.push({
          title: title.trim().substring(0, 200),
          excerpt: "",
          url: fullUrl,
          source: "Outros",
          author: "Gonçalo Nascimento Rodrigues",
          publishedAt: new Date(),
        });
      }
    });

    console.log(`[Idealista] Fetched ${articles.length} articles`);
    return articles;
  } catch (error) {
    console.error("[Idealista] Error fetching articles:", error);
    return [];
  }
}

/**
 * Get all articles from database
 */
export async function getAllArticles(limit: number = 100, offset: number = 0) {
  const database = await getDb();
  if (!database) {
    console.warn("[Database] Cannot get articles: database not available");
    return { articles: [], total: 0 };
  }

  try {
    const result = await database
      .select()
      .from(articles)
      .where(not(isNull(articles.author)))
      .limit(limit)
      .offset(offset);

    const total = await database
      .select()
      .from(articles)
      .where(not(isNull(articles.author)));

    return { articles: result, total: total.length };
  } catch (error) {
    console.error("[Database] Error getting articles:", error);
    return { articles: [], total: 0 };
  }
}

/**
 * Get articles by source
 */
export async function getArticlesBySource(source: string, limit: number = 100, offset: number = 0) {
  const database = await getDb();
  if (!database) {
    console.warn("[Database] Cannot get articles: database not available");
    return { articles: [], total: 0 };
  }

  try {
    // Handle "other" filter to group non-standard sources
    let whereClause;
    if (source === "other") {
      // Get articles that are NOT from Out of the Box or Doutor Finanças
      whereClause = and(
        ne(articles.source, "Out of the Box"),
        ne(articles.source, "Doutor Finanças"),
        not(isNull(articles.author))
      );
    } else {
      whereClause = eq(articles.source, source);
    }

    const result = await database
      .select()
      .from(articles)
      .where(whereClause)
      .limit(limit)
      .offset(offset);

    const total = await database.select().from(articles).where(whereClause);

    return { articles: result, total: total.length };
  } catch (error) {
    console.error("[Database] Error getting articles by source:", error);
    return { articles: [], total: 0 };
  }
}

/**
 * Insert or update articles in the database
 */
export async function upsertArticles(newArticles: Array<any>): Promise<void> {
  const database = await getDb();
  if (!database) {
    console.warn("[Database] Cannot upsert articles: database not available");
    return;
  }

  try {
    for (const article of newArticles) {
      // Check if article already exists by URL
      const existing = await database.select().from(articles).where(eq(articles.url, article.url));

      if (existing.length === 0) {
        await database.insert(articles).values({
          title: article.title,
          excerpt: article.excerpt || "",
          url: article.url,
          source: article.source,
          author: article.author || "",
          publishedAt: article.publishedAt || new Date(),
          syncedAt: new Date(),
        });
      }
    }

    console.log(`[Database] Upserted ${newArticles.length} articles`);
  } catch (error) {
    console.error("[Database] Error upserting articles:", error);
  }
}

/**
 * Get sync job by task UID
 */
export async function getSyncJobByTaskUid(taskUid: string) {
  const database = await getDb();
  if (!database) {
    console.warn("[Database] Cannot get sync job: database not available");
    return null;
  }

  try {
    // This is a placeholder - implement based on your sync_jobs table structure
    return {
      name: "sync-articles",
      source: "Out of the Box",
      lastSyncAt: new Date(),
    };
  } catch (error) {
    console.error("[Database] Error getting sync job:", error);
    return null;
  }
}

/**
 * Update sync job
 */
export async function updateSyncJob(name: string, data: any) {
  const database = await getDb();
  if (!database) {
    console.warn("[Database] Cannot update sync job: database not available");
    return;
  }

  try {
    // This is a placeholder - implement based on your sync_jobs table structure
    console.log(`[Database] Updated sync job: ${name}`);
  } catch (error) {
    console.error("[Database] Error updating sync job:", error);
  }
}
