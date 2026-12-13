import { describe, expect, test } from "vitest";
import { TTLCache } from "../07-engineering-patterns/ttl-cache.js";

describe("TTLCache contract", () => {
  test("stores and retrieves values before expiry", () => {
    const cache = new TTLCache();
    cache.set("session", { userId: 7 }, 5_000);
    expect(cache.get("session")).toEqual({ userId: 7 });
  });

  test("zero TTL expires immediately", () => {
    const cache = new TTLCache();
    cache.set("ephemeral", "value", 0);
    expect(cache.get("ephemeral")).toBeUndefined();
  });

  test.each([-1, NaN, Infinity, -Infinity, "100", null, true])(
    "rejects invalid TTL %s",
    (ttl) => {
      const cache = new TTLCache();
      expect(() => cache.set("key", "value", ttl)).toThrow(RangeError);
      expect(cache.get("key")).toBeUndefined();
    },
  );
});
