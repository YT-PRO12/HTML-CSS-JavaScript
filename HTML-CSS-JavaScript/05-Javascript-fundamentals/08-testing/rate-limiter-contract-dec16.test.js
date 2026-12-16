import { describe, expect, test, vi } from "vitest";
import { RateLimiter } from "../07-engineering-patterns/rate-limiter.js";

describe("RateLimiter sliding window", () => {
  test("allows exactly the configured limit within a window", () => {
    vi.useFakeTimers();
    try {
      const limiter = new RateLimiter(2, 1000);
      expect(limiter.allow()).toBe(true);
      expect(limiter.allow()).toBe(true);
      expect(limiter.allow()).toBe(false);
    } finally {
      vi.useRealTimers();
    }
  });

  test("expires timestamps at the exact window boundary", () => {
    vi.useFakeTimers();
    try {
      const limiter = new RateLimiter(1, 500);
      expect(limiter.allow()).toBe(true);
      vi.advanceTimersByTime(499);
      expect(limiter.allow()).toBe(false);
      vi.advanceTimersByTime(1);
      expect(limiter.allow()).toBe(true);
    } finally {
      vi.useRealTimers();
    }
  });

  test("separate limiter instances keep independent timestamp histories", () => {
    const first = new RateLimiter(1, 1000);
    const second = new RateLimiter(1, 1000);
    expect(first.allow()).toBe(true);
    expect(first.allow()).toBe(false);
    expect(second.allow()).toBe(true);
  });
});