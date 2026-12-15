import { describe, expect, test, vi } from "vitest";
import { TTLCache } from "../07-engineering-patterns/ttl-cache.js";

describe("TTLCache lifecycle", () => {
  test("delete removes only the requested key", () => {
    const cache = new TTLCache();
    cache.set("a", 1, 1000); cache.set("b", 2, 1000);
    expect(cache.delete("a")).toBe(true);
    expect(cache.delete("missing")).toBe(false);
    expect(cache.get("a")).toBeUndefined();
    expect(cache.get("b")).toBe(2);
  });
  test("clear removes all keys", () => {
    const cache = new TTLCache();
    cache.set("a", 1, 1000); cache.set("b", 2, 1000);
    cache.clear();
    expect(cache.get("a")).toBeUndefined();
    expect(cache.get("b")).toBeUndefined();
  });
  test("expiry boundary is exclusive at expiresAt", () => {
    vi.useFakeTimers();
    try {
      const cache = new TTLCache();
      cache.set("key", "value", 25);
      vi.advanceTimersByTime(24); expect(cache.get("key")).toBe("value");
      vi.advanceTimersByTime(1); expect(cache.get("key")).toBeUndefined();
    } finally { vi.useRealTimers(); }
  });
});