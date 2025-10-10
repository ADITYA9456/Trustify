// Mock Redis for development without actual Redis server
class MockRedis {
  constructor() {
    this.cache = new Map();
  }

  async get(key) {
    const item = this.cache.get(key);
    if (!item) return null;
    
    // Check if expired
    if (item.expiry && Date.now() > item.expiry) {
      this.cache.delete(key);
      return null;
    }
    
    return item.value;
  }

  async set(key, value) {
    this.cache.set(key, { value, expiry: null });
    return 'OK';
  }

  async setex(key, seconds, value) {
    const expiry = Date.now() + (seconds * 1000);
    this.cache.set(key, { value, expiry });
    return 'OK';
  }

  async del(key) {
    return this.cache.delete(key) ? 1 : 0;
  }

  async ttl(key) {
    const item = this.cache.get(key);
    if (!item || !item.expiry) return -1;
    
    const remaining = Math.floor((item.expiry - Date.now()) / 1000);
    return remaining > 0 ? remaining : -2;
  }

  async ping() {
    return 'PONG';
  }

  async quit() {
    this.cache.clear();
    return 'OK';
  }
}

module.exports = new MockRedis();
