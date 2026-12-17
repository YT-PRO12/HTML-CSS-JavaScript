import { describe, expect, test, vi } from "vitest";
import { memoize } from "../06-advanced-javascript/memoize.js";

describe("memoize cache contract", () => {
  test("reuses the result for identical argument tuples", () => {
    const operation = vi.fn((left, right) => left + right);
    const cached = memoize(operation);
    expect(cached(2, 3)).toBe(5);
    expect(cached(2, 3)).toBe(5);
    expect(operation).toHaveBeenCalledOnce();
  });

  test("does not cache a failed invocation", () => {
    const operation = vi.fn().mockImplementationOnce(() => { throw new Error("temporary"); }).mockReturnValue("recovered");
    const cached = memoize(operation);
    expect(() => cached("key")).toThrow("temporary");
    expect(cached("key")).toBe("recovered");
    expect(cached("key")).toBe("recovered");
    expect(operation).toHaveBeenCalledTimes(2);
  });
});