import { describe, expect, test, vi } from "vitest";
import { TTLCache } from "../07-engineering-patterns/ttl-cache.js";

describe("TTLCache lifetime semantics", () => {
  test("an entry with zero TTL is expired at the first read", () => {
    vi.useFakeTimers();
    try {
      const cache = new TTLCache();
      cache.set("instant", 7, 0);
      expect(cache.get("instant")).toBeUndefined();
    } finally {
      vi.useRealTimers();
    }
  });

  test("one expired key does not remove a different live key", () => {
    vi.useFakeTimers();
    try {
      const cache = new TTLCache();
      cache.set("short", "old", 5);
      cache.set("long", "fresh", 50);
      vi.advanceTimersByTime(5);
      expect(cache.get("short")).toBeUndefined();
      expect(cache.get("long")).toBe("fresh");
    } finally {
      vi.useRealTimers();
    }
  });
});