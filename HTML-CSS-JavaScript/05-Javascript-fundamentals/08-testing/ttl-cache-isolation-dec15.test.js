import { describe, expect, test, vi } from "vitest";
import { TTLCache } from "../07-engineering-patterns/ttl-cache.js";

describe("TTLCache key isolation", () => {
  test("one expired key does not evict a different live key", () => {
    vi.useFakeTimers();
    try {
      const cache = new TTLCache();
      cache.set("short", "first", 50);
      cache.set("long", "second", 500);
      vi.advanceTimersByTime(51);
      expect(cache.get("short")).toBeUndefined();
      expect(cache.get("long")).toBe("second");
    } finally { vi.useRealTimers(); }
  });
  test("overwriting a key replaces both its value and expiry", () => {
    vi.useFakeTimers();
    try {
      const cache = new TTLCache();
      cache.set("session", "old", 10);
      vi.advanceTimersByTime(5);
      cache.set("session", "new", 100);
      vi.advanceTimersByTime(10);
      expect(cache.get("session")).toBe("new");
      vi.advanceTimersByTime(91);
      expect(cache.get("session")).toBeUndefined();
    } finally { vi.useRealTimers(); }
  });
});