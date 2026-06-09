import { eq, desc, and, ne, isNull, not } from "drizzle-orm";
import { articles, syncJobs, type InsertArticle, type Article, type SyncJob } from "../drizzle/schema";
import { getDb } from "./db";

/**
 * Parse Out of the Box RSS feed
 */
function parseOutOfTheBoxFeed(
  text: string,
  filterByAuthor: boolean = false
): Array<{ title: string; excerpt: string; url: string; publishedAt?: Date; author?: string }> {
  const articles: Array<{
    title: string;
    excerpt: string;
    url: string;
    publishedAt?: Date;
    author?: string;
  }> = [];

  // Simple regex-based parsing for RSS items
  const itemRegex = /<item>([\s\S]*?)<\/item>/g;
  let match;

  while ((match = itemRegex.exec(text)) !== null) {
    const itemContent = match[1];

    // Extract author
    const authorMatch = /<dc:creator><!\[CDATA\[([\s\S]*?)\]\]><\/dc:creator>|<dc:creator>([^<]+)<\/dc:creator>/.exec(
      itemContent
    );
    const author = authorMatch ? (authorMatch[1] || authorMatch[2]) : "Out of the Box";

    // Filter by author if requested
    if (filterByAuthor && !author.toLowerCase().includes("gonçalo")) {
      continue;
    }

    // Extract title
    const titleMatch = /<title><!\[CDATA\[([\s\S]*?)\]\]><\/title>|<title>([^<]+)<\/title>/.exec(
      itemContent
    );
    const title = titleMatch ? (titleMatch[1] || titleMatch[2]) : "";

    // Extract description/excerpt
    const descMatch = /<description><!\[CDATA\[([\s\S]*?)\]\]><\/description>|<description>([^<]+)<\/description>/.exec(
      itemContent
    );
    const description = descMatch ? (descMatch[1] || descMatch[2]) : "";

    // Extract URL
    const urlMatch = /<link>([^<]+)<\/link>/.exec(itemContent);
    const url = urlMatch ? urlMatch[1] : "";

    // Extract publish date
    const pubDateMatch = /<pubDate>([^<]+)<\/pubDate>/.exec(itemContent);
    const publishedAt = pubDateMatch ? new Date(pubDateMatch[1]) : undefined;

    if (title && url) {
      // Clean up excerpt (remove HTML tags and limit length)
      const cleanExcerpt = description
        .replace(/<[^>]*>/g, "")
        .replace(/&nbsp;/g, " ")
        .replace(/&quot;/g, '"')
        .replace(/&amp;/g, "&")
        .substring(0, 300);

      articles.push({
        title: title.trim(),
        excerpt: cleanExcerpt.trim(),
        url: url.trim(),
        publishedAt,
        author,
      });
    }
  }

  return articles;
}

/**
 * Fetch articles from Out of the Box RSS/API
 * Parses the RSS feed from Out of the Box blog - author filtered
 */
export async function fetchOutOfTheBoxArticles(): Promise<
  Array<{ title: string; excerpt: string; url: string; publishedAt?: Date; author?: string }>
> {
  try {
    // Fetch RSS feed from Out of the Box - filtered by author
    const response = await fetch("https://outofthebox.pt/author/goncalo-nascimento-rodrigues/feed/", {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
      },
    });

    if (!response.ok) {
      console.warn(`[Out of the Box] Failed to fetch RSS from author page: ${response.status}`);
      // Fallback to main feed if author page fails
      const fallbackResponse = await fetch("https://outofthebox.pt/feed/", {
        headers: {
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
        },
      });
      if (!fallbackResponse.ok) {
        return [];
      }
      // Continue with fallback response
      const text = await fallbackResponse.text();
      return parseOutOfTheBoxFeed(text, true); // true = filter by author
    }

    const text = await response.text();
    // Parse with author filtering enabled (since we're on the author-specific feed)
    const parsedArticles = parseOutOfTheBoxFeed(text, false);
    console.log(`[Out of the Box] Fetched ${parsedArticles.length} articles from author feed`);
    return parsedArticles;
  } catch (error) {
    console.error("[Out of the Box] Error fetching articles:", error);
    return [];
  }
}

/**
 * Insert or update articles in the database
 */
export async function upsertArticles(
  newArticles: Array<InsertArticle>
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
 * Update sync job with task_uid and timestamps
 */
export async function updateSyncJob(
  name: string,
  updates: {
    scheduleCronTaskUid?: string;
    lastSyncAt?: Date;
    nextSyncAt?: Date;
    isEnabled?: number;
  }
): Promise<void> {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot update sync job: database not available");
    return;
  }

  try {
    await db
      .update(syncJobs)
      .set(updates)
      .where(eq(syncJobs.name, name));
  } catch (error) {
    console.error("[Database] Failed to update sync job:", error);
    throw error;
  }
}

/**
 * Get sync job by task_uid
 */
export async function getSyncJobByTaskUid(taskUid: string): Promise<SyncJob | undefined> {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get sync job: database not available");
    return undefined;
  }

  try {
    const result = await db
      .select()
      .from(syncJobs)
      .where(eq(syncJobs.scheduleCronTaskUid, taskUid))
      .limit(1);

    return result[0];
  } catch (error) {
    console.error("[Database] Failed to get sync job by task_uid:", error);
    throw error;
  }
}
