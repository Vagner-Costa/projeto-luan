export function getStoredJson(key, fallback = null) {
  try {
    return JSON.parse(localStorage.getItem(key) || "null") ?? fallback;
  } catch {
    return fallback;
  }
}

export function setStoredJson(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function getStoredNumber(key, fallback = 0) {
  return Number(localStorage.getItem(key) || fallback);
}

export function setStoredString(key, value) {
  localStorage.setItem(key, String(value));
}

