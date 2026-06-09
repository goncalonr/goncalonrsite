import { Request, Response } from "express";
import { parse as parseCookie } from "cookie";
import { COOKIE_NAME } from "@shared/const";
import { sdk } from "../_core/sdk";
import { getSyncJobByTaskUid, updateSyncJob, fetchOutOfTheBoxArticles, upsertArticles } from "../db.articles";
import { type InsertArticle } from "../../drizzle/schema";

/**
 * Handler for /api/scheduled/sync-articles
 * Syncs articles from Out of the Box and other sources
 * Called by Heartbeat cron job
 */
export async function syncArticlesHandler(req: Request, res: Response) {
  try {
    // Authenticate as cron
    const user = await sdk.authenticateRequest(req);
    if (!user.isCron || !user.taskUid) {
      return res.status(403).json({ error: "cron-only" });
    }

    // Get sync job by task_uid
    const syncJob = await getSyncJobByTaskUid(user.taskUid);
    if (!syncJob) {
      return res.json({ ok: true, skipped: "orphan" });
    }

    console.log(`[Sync] Starting sync for ${syncJob.source}`);

    // Fetch articles based on source
    let newArticles: Array<{
      title: string;
      excerpt: string;
      url: string;
      publishedAt?: Date;
      author?: string;
    }> = [];

    if (syncJob.source === "Out of the Box") {
      newArticles = await fetchOutOfTheBoxArticles();
    } else {
      console.warn(`[Sync] Unknown source: ${syncJob.source}`);
      return res.json({ ok: true, skipped: "unknown-source" });
    }

    if (newArticles.length === 0) {
      console.log(`[Sync] No new articles found for ${syncJob.source}`);
      await updateSyncJob(syncJob.name, {
        lastSyncAt: new Date(),
      });
      return res.json({ ok: true, articlesAdded: 0 });
    }

    // Insert articles into database
    const articlesToInsert = newArticles.map((article) => ({
      title: article.title,
      excerpt: article.excerpt as string,
      url: article.url,
      source: syncJob.source,
      author: article.author as string,
      publishedAt: article.publishedAt,
      syncedAt: new Date(),
    }));

    await upsertArticles(articlesToInsert as InsertArticle[]);

    // Update sync job
    await updateSyncJob(syncJob.name, {
      lastSyncAt: new Date(),
    });

    console.log(`[Sync] Successfully synced ${newArticles.length} articles from ${syncJob.source}`);

    res.json({
      ok: true,
      articlesAdded: newArticles.length,
      source: syncJob.source,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("[Sync] Error:", error);
    const err = error as Error;
    res.status(500).json({
      error: err.message || "Unknown error",
      stack: err.stack,
      context: {
        url: req.url,
        taskUid: (await sdk.authenticateRequest(req)).taskUid,
      },
      timestamp: new Date().toISOString(),
    });
  }
}
