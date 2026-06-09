import { eq, desc, and, ne, isNull, not } from "drizzle-orm";
import { articles, syncJobs, type InsertArticle, type Article, type SyncJob } from "../drizzle/schema";
import { getDb } from "./db";

/**
 * Parse RSS feed (generic parser for any RSS feed)
 */
function parseRSSFeed(xml: string): Array<{ title: string; link: string; description: string; author: string; publishedAt: Date }> {
  const items: Array<{ title: string; link: string; description: string; author: string; publishedAt: Date }> = [];
  
  // Extract all <item> tags
  const itemRegex = /<item[^>]*>[\s\S]*?<\/item>/g;
  const itemMatches = xml.match(itemRegex) || [];

  itemMatches.forEach((itemXml) => {
    // Extract title
    const titleMatch = itemXml.match(/<title[^>]*>([^<]*)<\/title>/i);
    const title: string = titleMatch?.[1]?.trim() || "";

    // Extract link
    const linkMatch = itemXml.match(/<link[^>]*>([^<]*)<\/link>/i);
    const link: string = linkMatch?.[1]?.trim() || "";

    // Extract description
    const descriptionMatch = itemXml.match(/<description[^>]*>([^<]*)<\/description>/i);
    const description: string = descriptionMatch?.[1]?.trim() || "";

    // Extract author (try dc:creator first, then author)
    const creatorMatch = itemXml.match(/<dc:creator[^>]*>([^<]*)<\/dc:creator>/i);
    const authorMatch = itemXml.match(/<author[^>]*>([^<]*)<\/author>/i);
    const author: string = (creatorMatch?.[1] || authorMatch?.[1] || "").trim();

    // Extract pubDate
    const pubDateMatch = itemXml.match(/<pubDate[^>]*>([^<]*)<\/pubDate>/i);
    const pubDateStr = pubDateMatch?.[1]?.trim() || "";
    const publishedAt: Date = pubDateStr ? new Date(pubDateStr) : new Date();

    if (title && link) {
      items.push({ title, link, description, author, publishedAt });
    }
  });

  return items;
}

/**
 * Fetch articles from Out of the Box (author-specific feed)
 */
export async function fetchOutOfTheBoxArticles(): Promise<Array<{ title: string; excerpt: string; url: string; source: string; author: string; publishedAt: Date }>> {
  try {
    const response = await fetch("https://outofthebox.pt/author/goncalo-nascimento-rodrigues/feed/");

    if (!response.ok) {
      console.warn("[Out of the Box] Feed not available, trying main feed");
      const fallbackResponse = await fetch("https://outofthebox.pt/feed/");
      if (!fallbackResponse.ok) return [];
      
      const text = await fallbackResponse.text();
      const parsed = parseRSSFeed(text);
      // Filter only articles by Gonçalo (case-insensitive)
      return parsed
        .filter(item => item.author.toLowerCase().includes("gonçalo"))
        .map(item => ({
          title: item.title,
          excerpt: item.description || "",
          url: item.link,
          source: "Out of the Box",
          author: item.author || "",
          publishedAt: item.publishedAt,
        }));
    }

    const text = await response.text();
    const parsed = parseRSSFeed(text);
    
    return parsed.map(item => ({
      title: item.title,
      excerpt: item.description || "",
      url: item.link,
      source: "Out of the Box",
      author: item.author || "",
      publishedAt: item.publishedAt,
    }));
  } catch (error) {
    console.error("[Out of the Box] Error fetching articles:", error);
    return [];
  }
}

/**
 * Fetch articles from Doutor Finanças (author-specific)
 */
export async function fetchDoutorFinancasArticles(): Promise<Array<{ title: string; excerpt: string; url: string; source: string; author: string; publishedAt: Date }>> {
  try {
    const response = await fetch("https://www.doutorfinancas.pt/autor/goncalo-nascimento-rodrigues/");

    if (!response.ok) return [];

    const html = await response.text();
    const articles: InsertArticle[] = [];

    // Parse HTML for article links (Doutor Finanças uses article cards)
    const articleRegex = /<article[^>]*>[\s\S]*?<\/article>/g;
    const articleMatches = html.match(articleRegex) || [];

    articleMatches.forEach((articleHtml) => {
      // Extract title and link
      const linkMatch = articleHtml.match(/<a[^>]*href="([^"]*)"[^>]*>([^<]*)<\/a>/);
      if (!linkMatch) return;

      const link = linkMatch[1];
      const title = linkMatch[2]?.trim() || "";

      // Extract excerpt/description
      const excerptMatch = articleHtml.match(/<p[^>]*class="[^"]*excerpt[^"]*"[^>]*>([^<]*)<\/p>/i);
      const excerpt = excerptMatch?.[1]?.trim() || "";

      // Extract date
      const dateMatch = articleHtml.match(/<time[^>]*datetime="([^"]*)"[^>]*>/i);
      const publishedAt = dateMatch?.[1] ? new Date(dateMatch[1]) : new Date();

      if (title && link) {
        articles.push({
          title: title as string,
          excerpt: excerpt as string,
          url: (link.startsWith("http") ? link : `https://www.doutorfinancas.pt${link}`) as string,
          source: "Doutor Finanças",
          author: "Gonçalo Nascimento Rodrigues",
          publishedAt: publishedAt as Date,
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
 * Fetch articles from other sources (Idealista, imoVirtual, Massimo Forte)
 * These are manually curated or fetched from available feeds
 */
export async function fetchOtherArticles(): Promise<Array<{ title: string; excerpt: string; url: string; source: string; author: string; publishedAt: Date }>> {
  const articles: Array<{ title: string; excerpt: string; url: string; source: string; author: string; publishedAt: Date }> = [];

  // Try to fetch from Idealista (if they have an RSS feed)
  try {
    const idealista = await fetch("https://www.idealista.com/news/author/goncalo-nascimento-rodrigues");
    if (idealista.ok) {
      const html = await idealista.text();
      // Parse Idealista articles (would need specific selectors)
      // For now, this is a placeholder
    }
  } catch (error) {
    console.warn("[Idealista] Could not fetch articles");
  }

  // Try to fetch from imoVirtual
  try {
    const imoVirtual = await fetch("https://www.imovirtual.com/author/goncalo-nascimento-rodrigues");
    if (imoVirtual.ok) {
      const html = await imoVirtual.text();
      // Parse imoVirtual articles
    }
  } catch (error) {
    console.warn("[imoVirtual] Could not fetch articles");
  }

  // Try to fetch from Massimo Forte
  try {
    const massimoForte = await fetch("https://massimoforte.com/author/goncalo-nascimento-rodrigues");
    if (massimoForte.ok) {
      const html = await massimoForte.text();
      // Parse Massimo Forte articles
    }
  } catch (error) {
    console.warn("[Massimo Forte] Could not fetch articles");
  }

  return articles as Array<{ title: string; excerpt: string; url: string; source: string; author: string; publishedAt: Date }>;
}

/**
 * Insert or update articles in the database
 */
export async function upsertArticles(
  newArticles: Array<any>
): Promise<void> {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert articles: database not available");
    return;
  }

  try {
    for (const article of newArticles) {
      await db
        .insert(articles)
        .values(article)
        .onDuplicateKeyUpdate({
          set: {
            title: article.title,
            excerpt: article.excerpt,
            author: article.author,
            publishedAt: article.publishedAt,
            syncedAt: new Date(),
          },
        });
    }
    console.log(`[Database] Upserted ${newArticles.length} articles`);
  } catch (error) {
    console.error("[Database] Failed to upsert articles:", error);
    throw error;
  }
}

/**
 * Get articles by source, ordered by published date
 */
export async function getArticlesBySource(
  source: string,
  limit: number = 50,
  offset: number = 0
): Promise<Article[]> {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get articles: database not available");
    return [];
  }

  try {
    return await db
      .select()
      .from(articles)
      .where(and(eq(articles.source, source), ne(articles.author, ""), not(isNull(articles.author))))
      .orderBy(desc(articles.publishedAt))
      .limit(limit)
      .offset(offset);
  } catch (error) {
    console.error("[Database] Failed to get articles:", error);
    throw error;
  }
}

/**
 * Get all articles, ordered by published date
 * Only returns articles with an author (filters out unattributed articles)
 */
export async function getAllArticles(
  limit: number = 100,
  offset: number = 0
): Promise<Article[]> {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get articles: database not available");
    return [];
  }

  try {
    return await db
      .select()
      .from(articles)
      .where(and(ne(articles.author, ""), not(isNull(articles.author))))
      .orderBy(desc(articles.publishedAt))
      .limit(limit)
      .offset(offset);
  } catch (error) {
    console.error("[Database] Failed to get articles:", error);
    throw error;
  }
}

/**
 * Get or create a sync job
 */
export async function getOrCreateSyncJob(
  name: string,
  source: string
): Promise<SyncJob> {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  try {
    const existing = await db
      .select()
      .from(syncJobs)
      .where(eq(syncJobs.name, name))
      .limit(1);

    if (existing.length > 0) {
      return existing[0];
    }

    // Create new sync job
    await db.insert(syncJobs).values({
      name,
      source,
      isEnabled: 1,
    });

    const created = await db
      .select()
      .from(syncJobs)
      .where(eq(syncJobs.name, name))
      .limit(1);

    if (!created[0]) {
      throw new Error("Failed to create sync job");
    }

    return created[0];
  } catch (error) {
    console.error("[Database] Failed to get or create sync job:", error);
    throw error;
  }
}

/**
 * Get sync job by task UID
 */
export async function getSyncJobByTaskUid(taskUid: string): Promise<SyncJob | null> {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  try {
    const result = await db
      .select()
      .from(syncJobs)
      .where(eq(syncJobs.scheduleCronTaskUid, taskUid))
      .limit(1);

    return result[0] || null;
  } catch (error) {
    console.error("[Database] Failed to get sync job by task UID:", error);
    throw error;
  }
}

/**
 * Update sync job metadata
 */
export async function updateSyncJob(
  name: string,
  updates: { scheduleCronTaskUid?: string; nextSyncAt?: Date; lastSyncAt?: Date }
): Promise<void> {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  try {
    const setObj: any = {
      updatedAt: new Date(),
    };
    if (updates.scheduleCronTaskUid !== undefined) {
      setObj.scheduleCronTaskUid = updates.scheduleCronTaskUid;
    }
    if (updates.nextSyncAt !== undefined) {
      setObj.nextSyncAt = updates.nextSyncAt;
    }
    if (updates.lastSyncAt !== undefined) {
      setObj.lastSyncAt = updates.lastSyncAt;
    }

    await db
      .update(syncJobs)
      .set(setObj)
      .where(eq(syncJobs.name, name));
  } catch (error) {
    console.error("[Database] Failed to update sync job:", error);
    throw error;
  }
}
