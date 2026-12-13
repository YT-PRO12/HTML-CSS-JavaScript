export class TTLCache {
  constructor() {
    this.store = new Map();
  }

  set(key, value, ttlMs) {
    if (typeof ttlMs !== "number" || !Number.isFinite(ttlMs) || ttlMs < 0) {
      throw new RangeError("TTL must be a finite, non-negative number of milliseconds");
    }
    this.store.set(key, {
      value,
      expiresAt: Date.now() + ttlMs
    });
  }

  get(key) {
    const item = this.store.get(key);

    if (!item) return undefined;

    if (Date.now() >= item.expiresAt) {
      this.store.delete(key);
      return undefined;
    }

    return item.value;
  }

  delete(key) {
    return this.store.delete(key);
  }

  clear() {
    this.store.clear();
  }
}
