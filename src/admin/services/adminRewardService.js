const STORAGE_KEY = "esfera.admin.reward.config";

function cacheRewardConfig(value) {
  if (value && typeof value === "object") {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
  } else {
    window.localStorage.removeItem(STORAGE_KEY);
  }
  window.dispatchEvent(new CustomEvent("esfera-admin-reward-change", { detail: value || null }));
}

export function readRewardConfig() {
  try {
    const parsed = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || "null");
    return parsed && typeof parsed === "object" ? parsed : null;
  } catch {
    return null;
  }
}

export async function fetchRewardConfig() {
  try {
    const response = await fetch("/api/admin/reward-config", { cache: "no-store" });
    if (!response.ok) throw new Error("Failed to fetch reward config");
    const data = await response.json();
    if (data && typeof data === "object") {
      cacheRewardConfig(data);
      return data;
    }
    const local = readRewardConfig();
    if (local) return saveRewardConfig(local);
    cacheRewardConfig(null);
    return null;
  } catch {
    return readRewardConfig();
  }
}

export async function saveRewardConfig(payload) {
  const next = {
    id: payload.id || `reward-${Date.now()}`,
    prize: String(payload.prize || "").trim(),
    stampValue: Number(payload.stampValue || 0),
    active: payload.active !== false,
    updatedAt: new Date().toISOString()
  };
  cacheRewardConfig(next);
  try {
    const response = await fetch("/api/admin/reward-config", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(next)
    });
    if (!response.ok) throw new Error("Failed to save reward config");
    const saved = await response.json();
    cacheRewardConfig(saved);
    return saved;
  } catch {
    return next;
  }
}

export async function deleteRewardConfig() {
  cacheRewardConfig(null);
  try {
    await fetch("/api/admin/reward-config", { method: "DELETE" });
  } catch {}
}
