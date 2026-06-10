import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { parse as parseCookie } from "cookie";
import { COOKIE_NAME } from "@shared/const";
import { publicProcedure, protectedProcedure, router } from "../_core/trpc";
import { createHeartbeatJob, updateHeartbeatJob, deleteHeartbeatJob } from "../_core/heartbeat";
import { updateSyncJob, getAllArticles, getArticlesBySource } from "../db.articles";

export const articlesRouter = router({
  /**
   * Get all articles with pagination
   */
  list: publicProcedure
    .input(
      z.object({
        limit: z.number().int().positive().max(100).default(20),
        offset: z.number().int().nonnegative().default(0),
        source: z.string().optional(),
      })
    )
    .query(async ({ input }) => {
      try {
        if (input.source) {
          return await getArticlesBySource(input.source, input.limit, input.offset);
        } else {
          return await getAllArticles(input.limit, input.offset);
        }
      } catch (error) {
        console.error("[Articles] Error listing articles:", error);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to list articles",
        });
      }
    }),

  /**
   * Setup sync schedule for Out of the Box articles
   * Only the project owner can create the schedule
   */
  setupSync: protectedProcedure
    .input(
      z.object({
        cron: z.string().default("0 0 9 * * *"), // Daily at 9 AM UTC
      })
    )
    .mutation(async ({ ctx, input }) => {
      try {
        // Only allow project owner
        if (ctx.user.role !== "admin") {
          throw new TRPCError({
            code: "FORBIDDEN",
            message: "Only project owner can setup sync schedule",
          });
        }

        // TODO: Implement sync job tracking
        // For now, proceed with creating the job

        // Get session token from cookie
        const sessionToken = parseCookie(ctx.req.headers.cookie ?? "")[COOKIE_NAME] ?? "";
        if (!sessionToken) {
          throw new TRPCError({
            code: "UNAUTHORIZED",
            message: "Session token not found",
          });
        }

        // Create Heartbeat job
        const job = await createHeartbeatJob(
          {
            name: "out-of-the-box-sync",
            cron: input.cron,
            path: "/api/scheduled/sync-articles",
            payload: { source: "Out of the Box" },
            description: "Daily sync of articles from Out of the Box blog",
          },
          sessionToken
        );

        // TODO: Update sync job with task_uid in database

        return {
          taskUid: job.taskUid,
          nextExecutionAt: job.nextExecutionAt,
          message: "Sync schedule created successfully",
        };
      } catch (error) {
        console.error("[Articles] Error setting up sync:", error);
        if (error instanceof TRPCError) throw error;
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to setup sync schedule",
        });
      }
    }),

  /**
   * Pause sync schedule
   */
  pauseSync: protectedProcedure.mutation(async ({ ctx }) => {
    try {
      if (ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "Only project owner can pause sync",
        });
      }

      const sessionToken = parseCookie(ctx.req.headers.cookie ?? "")[COOKIE_NAME] ?? "";
      if (!sessionToken) {
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "Session token not found",
        });
      }

      // TODO: Get task_uid from database and pause
      // For now, return placeholder
      return { message: "Sync paused" };
    } catch (error) {
      console.error("[Articles] Error pausing sync:", error);
      if (error instanceof TRPCError) throw error;
      throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR",
        message: "Failed to pause sync",
      });
    }
  }),

  /**
   * Resume sync schedule
   */
  resumeSync: protectedProcedure.mutation(async ({ ctx }) => {
    try {
      if (ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "Only project owner can resume sync",
        });
      }

      const sessionToken = parseCookie(ctx.req.headers.cookie ?? "")[COOKIE_NAME] ?? "";
      if (!sessionToken) {
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "Session token not found",
        });
      }

      // TODO: Get task_uid from database and resume
      // For now, return placeholder
      return { message: "Sync resumed" };
    } catch (error) {
      console.error("[Articles] Error resuming sync:", error);
      if (error instanceof TRPCError) throw error;
      throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR",
        message: "Failed to resume sync",
      });
    }
  }),
});
