// Drop-in replacement for the Claude-artifact-only `window.storage` API, backed by
// localStorage so the app works standalone on iPhone/Android/Windows. Shape matches
// what App.jsx already calls: get/set/delete/list, each returning {key, value} | null
// (get/set) to keep existing call sites working unmodified.
// Note: "shared" (2nd arg) has no meaning outside the multi-user artifact sandbox —
// everything is local-only here, which is correct for a personal study app.

const PREFIX = "jlpt:";

function fullKey(key) {
  return PREFIX + key;
}

export const storage = {
  async get(key) {
    const raw = localStorage.getItem(fullKey(key));
    if (raw === null) throw new Error("Key not found");
    return { key, value: raw };
  },
  async set(key, value) {
    localStorage.setItem(fullKey(key), value);
    return { key, value };
  },
  async delete(key) {
    localStorage.removeItem(fullKey(key));
    return { key, deleted: true };
  },
  async list(prefix = "") {
    const keys = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith(PREFIX + prefix)) keys.push(k.slice(PREFIX.length));
    }
    return { keys };
  },
};

// Installs the shim as `window.storage` so App.jsx's existing calls work unchanged.
export function installStorageShim() {
  if (typeof window !== "undefined" && !window.storage) {
    window.storage = storage;
  }
}
