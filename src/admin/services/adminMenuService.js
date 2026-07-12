import { menuItems, staticMenuCopies } from "../../data/menuItems.js";

const STORAGE_KEY = "esfera.admin.menu.items";
const CATEGORY_STORAGE_KEY = "esfera.admin.menu.categories";
const DEFAULT_CATEGORIES = [
  { id: "starters", name: "Entrada", color: "#d7a84f", active: true },
  { id: "mains", name: "Principal", color: "#8fc7ff", active: true },
  { id: "desserts", name: "Sobremesa", color: "#d9a7ff", active: true },
  { id: "drinks", name: "Bebidas", color: "#9fe0c1", active: true }
];
const SUPPORTED_MENU_LANGUAGES = ["pt", "en", "es", "it", "fr", "de", "ru", "nl", "zh", "ja", "ko", "ar", "pl", "sv", "tr"];

function mergeCategories(...categoryLists) {
  const incoming = categoryLists.flat().filter(Boolean);
  const defaultIds = new Set(DEFAULT_CATEGORIES.map(category => category.id));
  const hasDefaultCategory = incoming.some(category => defaultIds.has(category?.id));
  const ordered = hasDefaultCategory ? incoming : [...DEFAULT_CATEGORIES, ...incoming];
  const defaultsById = new Map(DEFAULT_CATEGORIES.map(category => [category.id, { ...category }]));
  const seen = new Set();
  const seenNames = new Map();
  const merged = [];
  ordered.forEach(category => {
    if (!category?.id) return;
    const normalizedName = String(category.name || "").trim().toLowerCase();
    const next = {
      ...defaultsById.get(category.id),
      ...category,
      color: category.color || defaultsById.get(category.id)?.color || "#d7a84f",
      active: category.active !== false
    };
    if (normalizedName && seenNames.has(normalizedName)) {
      const existingIndex = seenNames.get(normalizedName);
      merged[existingIndex] = {
        ...merged[existingIndex],
        ...next,
        id: merged[existingIndex].id,
        active: merged[existingIndex].active !== false || next.active !== false
      };
      seen.add(category.id);
      return;
    }
    seen.add(category.id);
    if (normalizedName) seenNames.set(normalizedName, merged.length);
    merged.push(next);
  });
  DEFAULT_CATEGORIES.forEach(category => {
    if (!seen.has(category.id)) merged.push({ ...category });
  });
  return merged;
}

function stripLargeMedia(item) {
  return {
    ...item,
    images: Array.isArray(item.images) ? item.images.filter(src => !String(src).startsWith("data:")).slice(0, 3) : [],
    video: item.video?.src && !String(item.video.src).startsWith("data:") ? item.video : null
  };
}

function getStaticMenuCopy(itemId) {
  const texts = {};
  const ingredients = {};
  Object.entries(staticMenuCopies || {}).forEach(([lang, copies]) => {
    const copy = copies?.[itemId];
    if (copy?.text) texts[lang] = copy.text;
    if (copy?.ingredients) ingredients[lang] = copy.ingredients;
  });
  return { texts, ingredients };
}

function toAdminMenuItem(item, index = 0) {
  const staticCopy = getStaticMenuCopy(item.id);
  const existingTexts = {
    ...staticCopy.texts,
    ...(item.texts && typeof item.texts === "object" ? item.texts : {})
  };
  const existingIngredients = {
    ...staticCopy.ingredients,
    ...(item.ingredients && typeof item.ingredients === "object" ? item.ingredients : {})
  };
  const text = existingTexts.pt || existingTexts.en || {};
  const ingredients = existingIngredients.pt || existingIngredients.en || {};
  const name = item.name || item.itemName || text.name || "Novo prato";
  const description = item.description || text.description || "";
  const pairing = item.pairing || text.pairing || "";
  const intolerance = item.intolerance || text.intolerance || "";
  const normalizedTexts = Object.keys(existingTexts).length
    ? { ...existingTexts }
    : { pt: { name, description, pairing, intolerance } };
  const normalizedIngredients = Object.keys(existingIngredients).length
    ? { ...existingIngredients }
    : { pt: Object.fromEntries(
      Object.entries(ingredients).map(([ingredientName, ingredientDescription]) => [ingredientName, ingredientDescription])
    ) };
  return {
    id: item.id || `dish-${Date.now()}-${index}`,
    sku: item.sku || `SKU-${String(index + 1).padStart(4, "0")}`,
    category: item.category || "starters",
    name,
    quantity: Number(item.quantity ?? 99),
    description,
    priceUSD: Number(item.priceUSD || item.price || 0),
    ingredientsText: item.ingredientsText || Object.entries(ingredients).map(([name, description]) => `${name}: ${description}`).join("\n"),
    pairing,
    intolerance,
    texts: normalizedTexts,
    ingredients: normalizedIngredients,
    images: Array.isArray(item.images) ? item.images.slice(0, 3) : [],
    video: item.video?.src ? item.video : (item.video || null),
    available: item.available !== false && Number(item.quantity ?? 1) > 0,
    createdAt: item.createdAt || new Date().toISOString(),
    updatedAt: item.updatedAt || new Date().toISOString()
  };
}

function seedItems() {
  return menuItems.map((item, index) => toAdminMenuItem(item, index));
}

function mergeSeedAndCustomItems(apiItems) {
  const seeded = seedItems();
  const byId = new Map(seeded.map(item => [item.id, item]));
  (Array.isArray(apiItems) ? apiItems : []).forEach((item, index) => {
    const seed = byId.get(item.id) || {};
    byId.set(item.id, toAdminMenuItem({
      ...seed,
      ...item,
      texts: item.texts || seed.texts,
      ingredients: item.ingredients || seed.ingredients
    }, index));
  });
  return Array.from(byId.values());
}

function normalizeList(list) {
  return Array.isArray(list) ? list.map((item, index) => toAdminMenuItem(item, index)) : [];
}

function readStoredItems() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return normalizeList(parsed);
  } catch {
    return [];
  }
}

function writeStoredItems(items) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(normalizeList(items).map(stripLargeMedia)));
}

function readStoredCategories() {
  try {
    const parsed = JSON.parse(localStorage.getItem(CATEGORY_STORAGE_KEY) || "[]");
    return Array.isArray(parsed) && parsed.length ? mergeCategories(parsed) : mergeCategories();
  } catch {
    return mergeCategories();
  }
}

function writeStoredCategories(categories) {
  localStorage.setItem(CATEGORY_STORAGE_KEY, JSON.stringify(categories));
}

export async function fetchMenuDraft() {
  try {
    const response = await fetch("/api/menu", { cache: "no-store" });
    if (response.ok) {
      const payload = await response.json();
      const apiItems = mergeSeedAndCustomItems(payload.items);
      const categories = mergeCategories(readStoredCategories(), Array.isArray(payload.categories) ? payload.categories : []);
      writeStoredCategories(categories);
      writeStoredItems(apiItems);
      return { categories, products: apiItems };
    }
  } catch {}

  const stored = readStoredItems();
  const categories = readStoredCategories();
  if (stored.length) return { categories, products: stored };
  const seeded = seedItems();
  writeStoredItems(seeded);
  return { categories, products: seeded };
}

export async function saveMenuItem(item) {
  const items = readStoredItems();
  const now = new Date().toISOString();
  const nextItem = toAdminMenuItem({
    ...item,
    id: item.id || `dish-${Date.now()}`,
    sku: item.sku || `SKU-${String(items.length + 1).padStart(4, "0")}`,
    available: Number(item.quantity || 0) > 0,
    createdAt: item.createdAt || now,
    updatedAt: now
  }, items.length);
  const index = items.findIndex(entry => entry.id === nextItem.id);
  const nextItems = index >= 0
    ? items.map(entry => entry.id === nextItem.id ? nextItem : entry)
    : [...items, nextItem];
  writeStoredItems(nextItems);

  try {
    await fetch(`/api/menu/items${index >= 0 ? `/${encodeURIComponent(nextItem.id)}` : ""}`, {
      method: index >= 0 ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(nextItem)
    });
  } catch {}

  return nextItem;
}

export async function uploadMenuAsset(file) {
  const dataUrl = await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
  const response = await fetch("/api/menu/uploads", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: file.name, dataUrl })
  });
  if (!response.ok) throw new Error("Nao foi possivel enviar o arquivo.");
  return response.json();
}

export async function saveMenuCategory(category) {
  const categories = readStoredCategories();
  const next = {
    id: category.id || `category-${Date.now()}`,
    name: category.name || "Categoria",
    color: category.color || "#d7a84f",
    active: category.active !== false
  };
  const index = categories.findIndex(item => item.id === next.id);
  const nextCategories = index >= 0
    ? categories.map(item => item.id === next.id ? next : item)
    : [...categories, next];
  writeStoredCategories(nextCategories);
  try {
    await fetch("/api/menu/categories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(next)
    });
  } catch {}
  return nextCategories;
}

export async function saveMenuCategoriesOrder(orderedCategories) {
  const nextCategories = mergeCategories(orderedCategories);
  writeStoredCategories(nextCategories);
  try {
    await fetch("/api/menu/categories/order", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ categories: nextCategories })
    });
  } catch {}
  return nextCategories;
}

export async function deleteMenuCategory(categoryId) {
  const nextCategories = readStoredCategories().map(category => (
    category.id === categoryId ? { ...category, active: false } : category
  ));
  writeStoredCategories(nextCategories);
  try {
    await fetch(`/api/menu/categories/${encodeURIComponent(categoryId)}`, { method: "DELETE" });
  } catch {}
  return nextCategories;
}

export async function deleteMenuItem(itemId) {
  const nextItems = readStoredItems().filter(item => item.id !== itemId);
  writeStoredItems(nextItems);
  try {
    await fetch(`/api/menu/items/${encodeURIComponent(itemId)}`, { method: "DELETE" });
  } catch {}
  return nextItems;
}

export async function updateProductAvailability(productId, available) {
  const items = readStoredItems();
  const item = items.find(entry => entry.id === productId);
  if (!item) return null;
  item.quantity = available ? Math.max(1, Number(item.quantity || 1)) : 0;
  item.available = Boolean(available);
  return saveMenuItem(item);
}
