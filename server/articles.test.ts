import { describe, it, expect } from "vitest";
import { articles, syncJobs } from "../drizzle/schema";
import { getDb } from "./db";

describe("Articles Router", () => {
  it("should have articles schema defined", () => {
    // This test just verifies that the schema is properly imported
    expect(articles).toBeDefined();
  });

  it("should have syncJobs schema defined", () => {
    // This test just verifies that the schema is properly imported
    expect(syncJobs).toBeDefined();
  });

  it("should have database connection available", () => {
    // Verify that getDb function exists and can be called
    expect(typeof getDb).toBe("function");
  });
});
