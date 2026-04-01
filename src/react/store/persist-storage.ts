type StorageData = Record<string, string>;

interface StorageAdapter {
  getItem(key: string): Promise<string | null>;
  setItem(key: string, value: string): Promise<void>;
  removeItem(key: string): Promise<void>;
  getAllKeys(): Promise<string[]>;
  multiGet(keys: string[]): Promise<[string, string | undefined][]>;
  multiSet(keyValuePairs: [string, string][]): Promise<void>;
  multiRemove(keys: string[]): Promise<void>;
}

const data: StorageData = {};

const storage: StorageAdapter = {
  async getItem(key) {
    return data[key] ?? null;
  },
  async setItem(key, value) {
    data[key] = value;
  },
  async removeItem(key) {
    delete data[key];
  },
  async getAllKeys() {
    return Object.keys(data);
  },
  async multiGet(keys) {
    return keys.map((k) => [k, data[k]]);
  },
  async multiSet(pairs) {
    pairs.forEach(([k, v]) => {
      data[k] = v;
    });
  },
  async multiRemove(keys) {
    keys.forEach((k) => {
      delete data[k];
    });
  },
};

export default storage;
