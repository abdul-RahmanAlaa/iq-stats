interface StorageAdapter {
  getItem(key: string): Promise<string | null>;
  setItem(key: string, value: string): Promise<void>;
  removeItem(key: string): Promise<void>;
  getAllKeys(): Promise<string[]>;
  multiGet(keys: string[]): Promise<[string, string | undefined][]>;
  multiSet(keyValuePairs: [string, string][]): Promise<void>;
  multiRemove(keys: string[]): Promise<void>;
}

const storage: StorageAdapter = {
  async getItem(key) {
    return window.electronStore.get(key);
  },
  async setItem(key, value) {
    return window.electronStore.set(key, value);
  },
  async removeItem(key) {
    return window.electronStore.delete(key);
  },
  async getAllKeys() {
    return window.electronStore.keys();
  },
  async multiGet(keys) {
    const values = await Promise.all(
      keys.map((k) => window.electronStore.get(k)),
    );
    return keys.map((k, i) => [k, values[i] ?? undefined]);
  },
  async multiSet(pairs) {
    await Promise.all(pairs.map(([k, v]) => window.electronStore.set(k, v)));
  },
  async multiRemove(keys) {
    await Promise.all(keys.map((k) => window.electronStore.delete(k)));
  },
};

export default storage;
