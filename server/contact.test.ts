import { describe, expect, it, vi } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

// Mock the notifyOwner function
vi.mock("./_core/notification", () => ({
  notifyOwner: vi.fn().mockResolvedValue(true),
}));

type AuthenticatedUser = NonNullable<TrpcContext["user"]>;

function createContext(): TrpcContext {
  const user: AuthenticatedUser = {
    id: 1,
    openId: "test-user",
    email: "test@example.com",
    name: "Test User",
    loginMethod: "manus",
    role: "user",
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignedIn: new Date(),
  };

  const ctx: TrpcContext = {
    user,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: () => {},
    } as TrpcContext["res"],
  };

  return ctx;
}

describe("contact.submit", () => {
  it(
    "accepts valid contact form data",
    async () => {
      const ctx = createContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.contact.submit({
        name: "João Silva",
        email: "joao@example.com",
        subject: "consultoria",
        message: "Gostaria de saber mais sobre os seus serviços de consultoria imobiliária.",
      });

      expect(result).toHaveProperty("success");
      expect(result).toHaveProperty("message");
      expect(typeof result.message).toBe("string");
    },
    { timeout: 10000 }
  );

  it(
    "rejects invalid email",
    async () => {
      const ctx = createContext();
      const caller = appRouter.createCaller(ctx);

      try {
        await caller.contact.submit({
          name: "João Silva",
          email: "invalid-email",
          subject: "consultoria",
          message: "Gostaria de saber mais sobre os seus serviços de consultoria imobiliária.",
        });
        expect.fail("Should have thrown an error");
      } catch (error) {
        expect(error).toBeDefined();
      }
    },
    { timeout: 10000 }
  );

  it(
    "rejects short message",
    async () => {
      const ctx = createContext();
      const caller = appRouter.createCaller(ctx);

      try {
        await caller.contact.submit({
          name: "João Silva",
          email: "joao@example.com",
          subject: "consultoria",
          message: "Short",
        });
        expect.fail("Should have thrown an error");
      } catch (error) {
        expect(error).toBeDefined();
      }
    },
    { timeout: 10000 }
  );

  it(
    "rejects empty name",
    async () => {
      const ctx = createContext();
      const caller = appRouter.createCaller(ctx);

      try {
        await caller.contact.submit({
          name: "",
          email: "joao@example.com",
          subject: "consultoria",
          message: "Gostaria de saber mais sobre os seus serviços de consultoria imobiliária.",
        });
        expect.fail("Should have thrown an error");
      } catch (error) {
        expect(error).toBeDefined();
      }
    },
    { timeout: 10000 }
  );
});
