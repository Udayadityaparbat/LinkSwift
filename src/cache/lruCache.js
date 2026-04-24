class LRUCache {
  constructor(maxSize = 2000) {
    this.maxSize = maxSize;
    this.map = new Map();
  }

  get(key) {
    if (!this.map.has(key)) return undefined;
    const val = this.map.get(key);
    this.map.delete(key);
    this.map.set(key, val); // promote to MRU
    return val;
  }

  set(key, value) {
    if (this.map.has(key)) this.map.delete(key);
    else if (this.map.size >= this.maxSize) {
      this.map.delete(this.map.keys().next().value); // evict LRU
    }
    this.map.set(key, value);
  }
}

module.exports = new LRUCache(2000); // singleton
