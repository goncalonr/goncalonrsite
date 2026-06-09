#!/usr/bin/env node

/**
 * Setup script to create the article sync Heartbeat job
 * Run this once to initialize the sync schedule
 * 
 * Usage: node server/scripts/setupSyncSchedule.mjs
 */

import { createHeartbeatJob } from "../_core/heartbeat.ts";
import { getOrCreateSyncJob, updateSyncJob } from "../db.articles.ts";
import { getDb } from "../db.ts";

async function setupSyncSchedule() {
  try {
    console.log("Setting up article sync schedule...");

    // Get or create sync job in database
    const syncJob = await getOrCreateSyncJob("out-of-the-box-sync", "Out of the Box");
    console.log(`✓ Sync job created/found: ${syncJob.name}`);

    // If already has a task_uid, skip creation
    if (syncJob.scheduleCronTaskUid) {
      console.log(`✓ Sync job already scheduled with task_uid: ${syncJob.scheduleCronTaskUid}`);
      return;
    }

    // Get session token from environment or use a placeholder
    // In production, this would be the owner's session token
    const sessionToken = process.env.OWNER_SESSION_TOKEN || "";
    
    if (!sessionToken) {
      console.warn("⚠ OWNER_SESSION_TOKEN not set. Cannot create Heartbeat job.");
      console.warn("Please set OWNER_SESSION_TOKEN environment variable and run this script again.");
      console.warn("Or use the Management UI to create the cron job manually.");
      return;
    }

    // Create Heartbeat job - runs daily at 9 AM UTC
    const job = await createHeartbeatJob(
      {
        name: "out-of-the-box-sync",
        cron: "0 0 9 * * *", // Daily at 9 AM UTC
        path: "/api/scheduled/sync-articles",
        payload: { source: "Out of the Box" },
        description: "Daily sync of articles from Out of the Box blog",
      },
      sessionToken
    );

    // Update sync job with task_uid
    await updateSyncJob(syncJob.name, {
      scheduleCronTaskUid: job.taskUid,
      nextSyncAt: job.nextExecutionAt ? new Date(job.nextExecutionAt) : undefined,
    });

    console.log(`✓ Heartbeat job created successfully!`);
    console.log(`  Task UID: ${job.taskUid}`);
    console.log(`  Next execution: ${job.nextExecutionAt || "N/A"}`);
    console.log(`  Cron: Daily at 9 AM UTC`);
  } catch (error) {
    console.error("✗ Error setting up sync schedule:", error);
    process.exit(1);
  }
}

setupSyncSchedule();
