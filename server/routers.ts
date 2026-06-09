import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { notifyOwner } from "./_core/notification";
import { articlesRouter } from "./routers/articles";

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  articles: articlesRouter,

  contact: router({
    submit: publicProcedure
      .input(
        z.object({
          name: z.string().min(1, "Nome é obrigatório"),
          email: z.string().email("Email inválido"),
          subject: z.string().min(1, "Assunto é obrigatório"),
          message: z.string().min(10, "Mensagem deve ter pelo menos 10 caracteres"),
        })
      )
      .mutation(async ({ input }) => {
        try {
          // Notificar o proprietário do website
          const success = await notifyOwner({
            title: `Novo contacto: ${input.subject}`,
            content: `De: ${input.name} (${input.email})\n\nMensagem:\n${input.message}`,
          });

          return {
            success,
            message: success
              ? "Mensagem enviada com sucesso! Entraremos em contacto em breve."
              : "Erro ao enviar mensagem. Por favor, tente novamente.",
          };
        } catch (error) {
          console.error("[Contact] Error:", error);
          return {
            success: false,
            message: "Erro ao processar o seu contacto. Por favor, tente novamente.",
          };
        }
      }),
  }),
});

export type AppRouter = typeof appRouter;
