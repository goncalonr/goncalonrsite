import { getDb } from "./db";
import { articles } from "../drizzle/schema";
import { eq, isNull, not } from "drizzle-orm";

/**
 * Fetch articles from Out of the Box (author-specific feed)
 */
export async function fetchOutOfTheBoxArticles(): Promise<
  Array<{ title: string; excerpt: string; url: string; source: string; author: string; publishedAt: Date }>
> {
  try {
    const feedUrl = "https://outofthebox.pt/author/goncalo-nascimento-rodrigues/feed/";
    const response = await fetch(feedUrl);
    const text = await response.text();

    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(text, "text/xml");

    const items = xmlDoc.querySelectorAll("item");
    const articles: Array<{
      title: string;
      excerpt: string;
      url: string;
      source: string;
      author: string;
      publishedAt: Date;
    }> = [];

    items.forEach((item) => {
      const titleEl = item.querySelector("title");
      const linkEl = item.querySelector("link");
      const descriptionEl = item.querySelector("description");
      const pubDateEl = item.querySelector("pubDate");
      const creatorEl = item.querySelector("creator");

      if (titleEl && linkEl) {
        const title = titleEl.textContent || "";
        const url = linkEl.textContent || "";
        const excerpt = descriptionEl ? descriptionEl.textContent?.substring(0, 200) || "" : "";
        const author = creatorEl ? creatorEl.textContent || "Gonçalo Nascimento Rodrigues" : "Gonçalo Nascimento Rodrigues";
        const publishedAt = pubDateEl ? new Date(pubDateEl.textContent || "") : new Date();

        articles.push({
          title,
          excerpt,
          url,
          source: "Out of the Box",
          author,
          publishedAt,
        });
      }
    });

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
    const response = await fetch(authorUrl);
    const html = await response.text();

    // Parse HTML to extract articles
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, "text/html");

    const articles: Array<{
      title: string;
      excerpt: string;
      url: string;
      source: string;
      author: string;
      publishedAt: Date;
    }> = [];

    // Look for article links and titles
    const articleLinks = doc.querySelectorAll("a[href*='/artigo/']");

    articleLinks.forEach((link) => {
      const href = link.getAttribute("href");
      const titleEl = link.querySelector("h2, h3, .title, [class*='title']");
      const title = titleEl?.textContent || link.textContent || "";

      if (href && title) {
        const fullUrl = href.startsWith("http") ? href : "https://www.doutorfinancas.pt" + href;

        articles.push({
          title: title.trim(),
          excerpt: "",
          url: fullUrl,
          source: "Doutor Finanças",
          author: "Gonçalo Nascimento Rodrigues",
          publishedAt: new Date(),
        });
      }
    });

    console.log(`[Doutor Finanças] Fetched ${articles.length} articles`);
    return articles as Array<{ title: string; excerpt: string; url: string; source: string; author: string; publishedAt: Date }>;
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
    const response = await fetch(baseUrl);
    const html = await response.text();

    const parser = new DOMParser();
    const doc = parser.parseFromString(html, "text/html");

    const articles: Array<{
      title: string;
      excerpt: string;
      url: string;
      source: string;
      author: string;
      publishedAt: Date;
    }> = [];

    // Look for article links that mention Gonçalo
    const articleLinks = doc.querySelectorAll("a[href*='goncalo-nascimento-rodrigues']");

    articleLinks.forEach((link) => {
      const href = link.getAttribute("href");
      const title = link.textContent || "";

      if (href && title) {
        const fullUrl = href.startsWith("http") ? href : "https://massimoforte.com" + href;

        articles.push({
          title: title.trim(),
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
    // Known article URL
    const knownArticles = [
      {
        title: "Afina: vivemos em bolha imobiliária?",
        url: "https://www.imovirtual.com/noticias/destaques/afina-vivemos-em-bolha-imobiliaria/",
      },
    ];

    const articles: Array<{
      title: string;
      excerpt: string;
      url: string;
      source: string;
      author: string;
      publishedAt: Date;
    }> = knownArticles.map((article) => ({
      title: article.title,
      excerpt: "",
      url: article.url,
      source: "Outros",
      author: "Gonçalo Nascimento Rodrigues",
      publishedAt: new Date(),
    }));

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
    const response = await fetch(baseUrl);
    const html = await response.text();

    const parser = new DOMParser();
    const doc = parser.parseFromString(html, "text/html");

    const articles: Array<{
      title: string;
      excerpt: string;
      url: string;
      source: string;
      author: string;
      publishedAt: Date;
    }> = [];

    // Look for article links that mention Gonçalo
    const articleLinks = doc.querySelectorAll("a[href*='goncalo']");

    articleLinks.forEach((link) => {
      const href = link.getAttribute("href");
      const title = link.textContent || "";

      if (href && title) {
        const fullUrl = href.startsWith("http") ? href : "https://www.idealista.pt" + href;

        articles.push({
          title: title.trim(),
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
    const result = await database
      .select()
      .from(articles)
      .where(eq(articles.source, source))
      .limit(limit)
      .offset(offset);

    const total = await database.select().from(articles).where(eq(articles.source, source));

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
