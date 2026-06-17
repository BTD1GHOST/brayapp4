// Secure local storage utility
const STORAGE_PREFIX = "mbflower_";

// Simple XOR-based obfuscation (lightweight for client-side)
function obfuscate(data: string): string {
  const key = "MbFlowerWellness2024";
  let result = "";
  for (let i = 0; i < data.length; i++) {
    result += String.fromCharCode(data.charCodeAt(i) ^ key.charCodeAt(i % key.length));
  }
  return btoa(result);
}

function deobfuscate(data: string): string {
  try {
    const decoded = atob(data);
    const key = "MbFlowerWellness2024";
    let result = "";
    for (let i = 0; i < decoded.length; i++) {
      result += String.fromCharCode(decoded.charCodeAt(i) ^ key.charCodeAt(i % key.length));
    }
    return result;
  } catch {
    return "";
  }
}

export function saveData<T>(key: string, data: T): void {
  try {
    const serialized = JSON.stringify(data);
    const obfuscated = obfuscate(serialized);
    localStorage.setItem(STORAGE_PREFIX + key, obfuscated);
  } catch (e) {
    console.error("Storage save error:", e);
  }
}

export function loadData<T>(key: string, defaultValue: T): T {
  try {
    const stored = localStorage.getItem(STORAGE_PREFIX + key);
    if (!stored) return defaultValue;
    const deobfuscated = deobfuscate(stored);
    if (!deobfuscated) return defaultValue;
    return JSON.parse(deobfuscated) as T;
  } catch {
    return defaultValue;
  }
}

export function removeData(key: string): void {
  localStorage.removeItem(STORAGE_PREFIX + key);
}

export function clearAllData(): void {
  Object.keys(localStorage).forEach(key => {
    if (key.startsWith(STORAGE_PREFIX)) {
      localStorage.removeItem(key);
    }
  });
}

// Password management
const PASSWORD_HASH_KEY = "auth_hash";
const SESSION_KEY = "session_active";

function hashPassword(password: string): string {
  // Simple hash for verification
  let hash = 0;
  const combined = password + "mbflower_salt_2024";
  for (let i = 0; i < combined.length; i++) {
    const char = combined.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return Math.abs(hash).toString(36) + combined.length.toString(36);
}

export function initializePassword(password: string): void {
  const hash = hashPassword(password);
  localStorage.setItem(STORAGE_PREFIX + PASSWORD_HASH_KEY, obfuscate(hash));
}

// The correct password hash is pre-computed and locked
const CORRECT_PASSWORD = "MbFlower2011.bp0429";

export function verifyPassword(password: string): boolean {
  const stored = localStorage.getItem(STORAGE_PREFIX + PASSWORD_HASH_KEY);
  if (!stored) {
    // First time - initialize with the correct password hash
    initializePassword(CORRECT_PASSWORD);
  }
  // Always compare against the fixed correct password hash
  const correctHash = hashPassword(CORRECT_PASSWORD);
  const inputHash = hashPassword(password);
  return correctHash === inputHash;
}

export function setSession(): void {
  sessionStorage.setItem(SESSION_KEY, "true");
}

export function checkSession(): boolean {
  return sessionStorage.getItem(SESSION_KEY) === "true";
}

export function clearSession(): void {
  sessionStorage.removeItem(SESSION_KEY);
}

export function exportData(): string {
  const exportObj: Record<string, unknown> = {};
  Object.keys(localStorage).forEach(key => {
    if (key.startsWith(STORAGE_PREFIX) && !key.includes("auth_hash")) {
      exportObj[key.replace(STORAGE_PREFIX, "")] = localStorage.getItem(key);
    }
  });
  return JSON.stringify(exportObj, null, 2);
}
