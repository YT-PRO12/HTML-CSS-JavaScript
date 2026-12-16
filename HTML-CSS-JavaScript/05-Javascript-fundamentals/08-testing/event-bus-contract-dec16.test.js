import { describe, expect, test, vi } from "vitest";
import { EventBus } from "../07-engineering-patterns/event-bus.js";

describe("EventBus subscription lifecycle", () => {
  test("delivers payloads only to listeners of the matching event", () => {
    const bus = new EventBus();
    const created = vi.fn();
    const removed = vi.fn();
    bus.on("user.created", created);
    bus.on("user.removed", removed);
    bus.emit("user.created", { id: 12 });
    expect(created).toHaveBeenCalledExactlyOnceWith({ id: 12 });
    expect(removed).not.toHaveBeenCalled();
  });

  test("unsubscribe is idempotent and affects only its own listener", () => {
    const bus = new EventBus();
    const first = vi.fn();
    const second = vi.fn();
    const stopFirst = bus.on("order.paid", first);
    bus.on("order.paid", second);
    stopFirst();
    stopFirst();
    bus.emit("order.paid", 7);
    expect(first).not.toHaveBeenCalled();
    expect(second).toHaveBeenCalledExactlyOnceWith(7);
  });

  test("registering the same callback twice does not duplicate delivery", () => {
    const bus = new EventBus();
    const handler = vi.fn();
    bus.on("cache.cleared", handler);
    bus.on("cache.cleared", handler);
    bus.emit("cache.cleared");
    expect(handler).toHaveBeenCalledTimes(1);
  });
});