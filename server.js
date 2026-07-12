import http from "node:http";
import https from "node:https";
import { createHash, randomUUID } from "node:crypto";
import { createReadStream, existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, extname, join, resolve } from "node:path";
import { menuItems as baseMenuItems } from "./src/data/menuItems.js";

const root = resolve("dist");
const dbPath = resolve("data", "api-db.json");
const uploadRoot = resolve("data", "uploads");
const port = Number(process.env.PORT || 4173);
const httpsKeyPath = process.env.HTTPS_KEY ? resolve(process.env.HTTPS_KEY) : "";
const httpsCertPath = process.env.HTTPS_CERT ? resolve(process.env.HTTPS_CERT) : "";
const httpsOptions = httpsKeyPath && httpsCertPath && existsSync(httpsKeyPath) && existsSync(httpsCertPath)
  ? { key: readFileSync(httpsKeyPath), cert: readFileSync(httpsCertPath) }
  : null;
const tableSessionTimeoutMs = 10 * 60 * 1000;
const exchangeRateCacheMs = 6 * 60 * 60 * 1000;
const maxStoredNotifications = 160;
const counterWaiterId = "admin-counter";
const currencyAliases = {
  CKD: "NZD",
  CUC: "CUP",
  KPW: "USD"
};
const defaultMenuCategories = [
  { id: "starters", name: "Entrada", color: "#d7a84f", active: true },
  { id: "mains", name: "Principal", color: "#8fc7ff", active: true },
  { id: "desserts", name: "Sobremesa", color: "#d9a7ff", active: true },
  { id: "drinks", name: "Bebidas", color: "#9fe0c1", active: true }
];
const menuCatalog = {
  "vinagrete-polvo": { name: "Vinagrete de polvo", priceUSD: 18 },
  "wagyu-aligot-shimeji": { name: "Wagyu malpassado com aligot e shimeji", priceUSD: 42 },
  "cheesecake-frutas-vermelhas": { name: "Cheesecake de frutas vermelhas", priceUSD: 14 },
  "drink-citrico-casa": { name: "Drink cítrico da casa", priceUSD: 9 },
  "ostras-limao-caviar": { name: "Ostras com limão e caviar", priceUSD: 22 },
  "risoto-camarao-limao": { name: "Risoto de camarão e limão", priceUSD: 36 },
  "tiramisu-cafe-cacau": { name: "Tiramisù clássico", priceUSD: 13 },
  "spritz-maracuja": { name: "Spritz de maracujá", priceUSD: 11 }
};

const menuCatalogCategories = {
  "vinagrete-polvo": "starters",
  "ostras-limao-caviar": "starters",
  "wagyu-aligot-shimeji": "mains",
  "risoto-camarao-limao": "mains",
  "cheesecake-frutas-vermelhas": "desserts",
  "tiramisu-cafe-cacau": "desserts",
  "drink-citrico-casa": "drinks",
  "spritz-maracuja": "drinks"
};

const translatedMenuCatalog = Object.fromEntries(baseMenuItems.map(item => [
  item.id,
  {
    name: item.texts?.pt?.name || item.texts?.en?.name || item.id,
    priceUSD: Number(item.priceUSD || 0),
    category: item.category || "starters",
    texts: item.texts || {},
    ingredients: item.ingredients || {}
  }
]));
const translatedMenuCatalogCategories = Object.fromEntries(baseMenuItems.map(item => [item.id, item.category || "starters"]));

const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".mp4": "video/mp4"
};

const sensitiveLogKeys = /password|senha|token|authorization|cookie|secret|cpf|email|mail|phone|telefone|whatsapp|login/i;

function maskForLog(value, key = "") {
  if (sensitiveLogKeys.test(key)) return "[REDACTED]";
  if (value instanceof Error) {
    return {
      name: value.name,
      message: value.message,
      stack: process.env.NODE_ENV === "production" ? undefined : value.stack
    };
  }
  if (Array.isArray(value)) return value.map((item, index) => maskForLog(item, String(index)));
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([childKey, childValue]) => [childKey, maskForLog(childValue, childKey)]));
  }
  return value;
}

function writeLog(level, message, context = {}) {
  const entry = {
    time: new Date().toISOString(),
    level,
    message,
    ...maskForLog(context)
  };
  const line = JSON.stringify(entry);
  if (level === "error" || level === "fatal") {
    console.error(line);
  } else if (level === "warn") {
    console.warn(line);
  } else {
    console.log(line);
  }
}

const logger = {
  info: (message, context) => writeLog("info", message, context),
  warn: (message, context) => writeLog("warn", message, context),
  error: (message, context) => writeLog("error", message, context),
  fatal: (message, context) => writeLog("fatal", message, context)
};

function createRequestContext(req) {
  const url = req?.url || "";
  return {
    requestId: req.headers["x-request-id"] || randomUUID(),
    method: req.method,
    path: String(url).split("?")[0],
    userId: req.headers["x-admin-user-id"] || "",
    action: "http_request"
  };
}

const initialDb = {
  restaurant: {
    id: "restaurant-demo",
    name: "Sabor & Arte",
    countryCode: "BR",
    language: "pt",
    currency: "BRL",
    serviceFee: 10,
    serviceFeeRequired: false,
    whatsapp: "+5512974041474",
    active: true
  },
  tables: [
    { id: "table-1", number: 1, status: "available", qrToken: "mesa-1-demo", waiterId: "staff-1" },
    { id: "table-2", number: 2, status: "available", qrToken: "mesa-2-demo", waiterId: "staff-1" },
    { id: "table-12", number: 12, status: "available", qrToken: "mesa-12-demo", waiterId: "staff-2" }
  ],
  menu: { categories: [], items: [] },
  customers: [],
  adminUsers: [],
  orders: [],
  notifications: [],
  rewards: [],
  rewardConfig: null,
  closedCommands: [],
  restaurant_reward_sequence: 1,
  tableSessions: {},
  tableTransfers: {},
  exchangeRates: null
};

function ensureDb() {
  mkdirSync(dirname(dbPath), { recursive: true });
  if (!existsSync(dbPath)) writeDb(initialDb);
}

let cachedDb = null;
let cachedDbMtimeMs = 0;

function readDb() {
  ensureDb();
  try {
    const currentMtimeMs = statSync(dbPath).mtimeMs;
    if (cachedDb && cachedDbMtimeMs === currentMtimeMs) return cachedDb;
    cachedDb = { ...initialDb, ...JSON.parse(readFileSync(dbPath, "utf8")) };
    cachedDbMtimeMs = currentMtimeMs;
    return cachedDb;
  } catch (error) {
    logger.error("database_read_failed", { action: "readDb", error });
    cachedDb = structuredClone(initialDb);
    cachedDbMtimeMs = 0;
    return cachedDb;
  }
}

function writeDb(db) {
  mkdirSync(dirname(dbPath), { recursive: true });
  writeFileSync(dbPath, JSON.stringify(db, null, 2), "utf8");
  cachedDb = db;
  try {
    cachedDbMtimeMs = statSync(dbPath).mtimeMs;
  } catch (error) {
    logger.warn("database_mtime_refresh_failed", { action: "writeDb", error });
    cachedDbMtimeMs = Date.now();
  }
}

function getRequestOrigin(req) {
  const host = req.headers["x-forwarded-host"] || req.headers.host || "";
  const forwardedProto = String(req.headers["x-forwarded-proto"] || "").split(",")[0].trim();
  const proto = forwardedProto || (String(host).includes("trycloudflare.com") ? "https" : serverProtocol);
  return host ? `${proto}://${host}` : `${serverProtocol}://127.0.0.1:${port}`;
}

function buildTableQrUrlForOrigin(origin, qrCode = {}) {
  const url = new URL("/", origin);
  url.searchParams.set("tableQr", "1");
  url.searchParams.set("restaurantId", qrCode.restaurantId || initialDb.restaurant.id);
  url.searchParams.set("tableId", qrCode.tableId || `table-${qrCode.tableNumber || ""}`);
  url.searchParams.set("tableNumber", String(qrCode.tableNumber || ""));
  url.searchParams.set("tableToken", qrCode.token || "");
  return url.toString();
}

function withRequestTableQrUrls(req, tables = []) {
  const origin = getRequestOrigin(req);
  return tables.map(table => {
    if (!table?.qrCode) return table;
    const qrCode = { ...table.qrCode, tableNumber: table.qrCode.tableNumber || table.number };
    return {
      ...table,
      qrCode: {
        ...qrCode,
        url: buildTableQrUrlForOrigin(origin, qrCode)
      }
    };
  });
}

function getBackofficeActor(req, db) {
  const userId = String(req.headers["x-admin-user-id"] || "").trim();
  const profile = String(req.headers["x-admin-profile"] || "").trim();
  if (!userId || !["admin", "waiter"].includes(profile)) return null;
  const user = (db.adminUsers || []).find(item => item.id === userId && item.deleted !== true && item.active !== false);
  if (!user || user.profile !== profile) return null;
  return publicAdminUser(user);
}

function redeemRewardTicketByBackoffice(db, ticket, actor) {
  const rewardId = String(ticket || "").trim().toUpperCase();
  if (!rewardId) throw new Error("QR Code de prêmio inválido.");
  let reward = db.rewards.find(item => String(item.id || "").toUpperCase() === rewardId || String(item.ticket || "").toUpperCase() === rewardId);
  if (!reward) {
    reward = {
      id: rewardId,
      ticket: rewardId,
      status: "issued",
      createdAt: new Date().toISOString()
    };
    db.rewards.push(reward);
  }
  reward.status = "redeemed";
  reward.redeemedAt = new Date().toISOString();
  reward.redeemedBy = {
    userId: actor.userId || actor.id,
    name: actor.name,
    profile: actor.profile
  };
  pushNotification(db, "reward_redeemed", "Prêmio validado por QR Code.", { rewardId, userId: actor.userId || actor.id, profile: actor.profile });
  return reward;
}

function mergeMenuCategories(...categoryLists) {
  const incoming = categoryLists.flat().filter(Boolean);
  const defaultIds = new Set(defaultMenuCategories.map(category => category.id));
  const hasDefaultCategory = incoming.some(category => defaultIds.has(category?.id));
  const ordered = hasDefaultCategory ? incoming : [...defaultMenuCategories, ...incoming];
  const defaultsById = new Map(defaultMenuCategories.map(category => [category.id, { ...category }]));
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
  defaultMenuCategories.forEach(category => {
    if (!seen.has(category.id)) merged.push({ ...category });
  });
  return merged;
}

function ensureMenuShape(db) {
  db.menu ||= { categories: [], items: [] };
  db.menu.items = (db.menu.items || []).map(normalizeMenuItemForStorage);
  db.menu.categories = mergeMenuCategories(db.menu.categories || []);
  return db.menu;
}

function normalizeMenuItemForStorage(item = {}, index = 0) {
  const catalog = translatedMenuCatalog[item.id] || {};
  const name = item.name || item.itemName || catalog.name || `Item ${index + 1}`;
  const description = item.description || catalog.texts?.pt?.description || catalog.texts?.en?.description || "";
  const pairing = item.pairing || catalog.texts?.pt?.pairing || catalog.texts?.en?.pairing || "";
  const intolerance = item.intolerance || catalog.texts?.pt?.intolerance || catalog.texts?.en?.intolerance || "";
  const existingTexts = item.texts && typeof item.texts === "object" ? item.texts : {};
  const texts = Object.keys(existingTexts).length ? existingTexts : (catalog.texts || {});
  return {
    ...item,
    id: item.id || `item-${Date.now()}-${index}`,
    name,
    description,
    pairing,
    intolerance,
    texts: Object.keys(texts || {}).length ? texts : {
      en: { name, description, pairing, intolerance },
      pt: { name, description, pairing, intolerance }
    },
    ingredients: item.ingredients || catalog.ingredients || {},
    category: item.category || catalog.category || "starters",
    priceUSD: Number(item.priceUSD || catalog.priceUSD || item.price || 0)
  };
}

function sendJson(res, status, payload) {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  });
  res.end(JSON.stringify(payload));
}

function fallbackExchangeRates() {
  return {
    base: "USD",
    rates: {
      USD: 1,
      BRL: 5,
      EUR: 0.92,
      GBP: 0.78,
      CNY: 7.2,
      JPY: 155,
      ARS: 900,
      PYG: 7300
    },
    fetchedAt: new Date().toISOString(),
    source: "fallback"
  };
}

function getCachedExchangeRates(db) {
  return db.exchangeRates?.rates || fallbackExchangeRates().rates || {};
}

async function fetchLatestExchangeRates(db) {
  const cached = db.exchangeRates;
  const cachedAt = Date.parse(cached?.fetchedAt || "");
  if (cached?.rates && cachedAt && Date.now() - cachedAt < exchangeRateCacheMs) return cached;

  const endpoints = [
    "https://open.er-api.com/v6/latest/USD",
    "https://api.exchangerate.host/latest?base=USD"
  ];

  for (const endpoint of endpoints) {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 3500);
      const response = await fetch(endpoint, { signal: controller.signal });
      clearTimeout(timeout);
      if (!response.ok) continue;
      const data = await response.json();
      const rates = data.rates || data.conversion_rates || {};
      if (!rates || !Number(rates.BRL)) continue;
      const next = {
        base: "USD",
        rates: { ...rates, USD: 1 },
        fetchedAt: new Date().toISOString(),
        providerTimestamp: data.time_last_update_utc || data.date || "",
        source: endpoint
      };
      db.exchangeRates = next;
      writeDb(db);
      return next;
    } catch (error) {
      logger.warn("exchange_rate_provider_failed", { action: "fetchLatestExchangeRates", endpoint, error });
    }
  }

  return cached?.rates ? cached : fallbackExchangeRates();
}

function readBody(req) {
  return new Promise(resolveBody => {
    let body = "";
    req.on("data", chunk => { body += chunk; });
    req.on("end", () => {
      try {
        resolveBody(body ? JSON.parse(body) : {});
      } catch (error) {
        logger.warn("request_body_json_invalid", { action: "readBody", error });
        resolveBody({});
      }
    });
  });
}

function pushNotification(db, type, message, payload = {}) {
  db.notifications ||= [];
  const notification = {
    id: `notification-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    type,
    message,
    payload,
    read: false,
    createdAt: new Date().toISOString()
  };
  db.notifications.unshift(notification);
  if (db.notifications.length > maxStoredNotifications) {
    db.notifications = db.notifications.slice(0, maxStoredNotifications);
  }
  return notification;
}

function findAdminTable(db, tableNumber) {
  db.adminTables ||= [];
  const number = Number(tableNumber || 0);
  return db.adminTables.find(table => table.active !== false && Number(table.number) === number) || null;
}

function normalizeRoutingText(value = "") {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function isCounterWaiterTarget(value = {}) {
  const waiterId = String(value?.waiterId || value?.targetUserId || "");
  const waiterName = normalizeRoutingText(value?.waiter || value?.waiterName || "");
  return waiterId === counterWaiterId
    || waiterName === "balcao"
    || waiterName === "balcao geral"
    || waiterName === "general counter";
}

function getPrimaryAdminUserId(db) {
  const admin = (db.adminUsers || []).find(user => user?.profile === "admin" || user?.role === "admin");
  return admin?.id || "";
}

function getTableWaiterPayload(table, db) {
  const waiterId = table?.waiterId || "";
  const waiterName = table?.waiter || "";
  const isCounter = isCounterWaiterTarget({ waiterId, waiterName });
  const adminUserId = isCounter ? getPrimaryAdminUserId(db || {}) : "";
  return {
    waiterId: isCounter ? counterWaiterId : waiterId,
    waiterName: isCounter ? "Balcão" : waiterName,
    targetProfile: isCounter ? "admin" : "waiter",
    targetUserId: isCounter ? adminUserId : waiterId,
    tableId: table?.id || "",
    tableNumber: table?.number || ""
  };
}

function formatUsdBill(value) {
  return `US$ ${Number(value || 0).toFixed(2)}`;
}

function normalizeCurrency(currency) {
  const code = String(currency || "USD").trim().toUpperCase();
  return currencyAliases[code] || code;
}

function getRestaurantCurrency(db) {
  return normalizeCurrency(db.restaurant?.currency || "BRL");
}

function formatCurrencyBill(value, currency) {
  const code = normalizeCurrency(currency);
  const amount = Number(value || 0);
  if (code === "USD") return formatUsdBill(amount);
  try {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: code,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(amount);
  } catch {
    return `${code} ${amount.toFixed(2)}`;
  }
}

function parseBillAmount(value) {
  const raw = String(value || "0");
  const numberText = raw.match(/[\d.,]+/)?.[0] || "0";
  const lastComma = numberText.lastIndexOf(",");
  const lastDot = numberText.lastIndexOf(".");
  const normalized = lastComma > lastDot
    ? numberText.replace(/\./g, "").replace(",", ".")
    : numberText.replace(/,/g, "");
  return Number(normalized) || 0;
}

function sanitizeUploadName(value) {
  return String(value || "asset")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9._-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80) || "asset";
}

function detectBillCurrency(value, fallbackCurrency = "USD") {
  const raw = String(value || "").trim().toUpperCase();
  if (raw.startsWith("US$") || raw.startsWith("USD")) return "USD";
  if (raw.startsWith("R$") || raw.startsWith("BRL")) return "BRL";
  if (raw.startsWith("\u20ac") || raw.startsWith("EUR")) return "EUR";
  if (raw.startsWith("\u00a3") || raw.startsWith("GBP")) return "GBP";
  if (raw.startsWith("\u00a5") || raw.startsWith("JPY") || raw.startsWith("CNY")) return raw.startsWith("CNY") ? "CNY" : "JPY";
  return normalizeCurrency(fallbackCurrency);
}

function getTableBillCurrency(table, db) {
  return normalizeCurrency(table?.billCurrency || detectBillCurrency(table?.bill, getRestaurantCurrency(db)));
}

function convertUsdToCurrency(valueUSD, currency, rates = {}) {
  const code = normalizeCurrency(currency);
  const amount = Number(valueUSD || 0);
  if (code === "USD") return amount;
  const rate = Number(rates?.[code] || 0);
  return rate > 0 ? amount * rate : amount;
}

function convertCurrencyAmount(amount, sourceCurrency, targetCurrency, rates = {}) {
  const source = normalizeCurrency(sourceCurrency);
  const target = normalizeCurrency(targetCurrency);
  const value = Number(amount || 0);
  if (source === target) return value;
  const sourceRate = source === "USD" ? 1 : Number(rates?.[source] || 0);
  const targetRate = target === "USD" ? 1 : Number(rates?.[target] || 0);
  if (!sourceRate || !targetRate) return value;
  return (value / sourceRate) * targetRate;
}

function getCommandItemsTotalInCurrency(items = [], currency, exchangeRates = {}) {
  return (Array.isArray(items) ? items : []).reduce((sum, item) => {
    const sourceCurrency = normalizeCurrency(item?.priceCurrency || item?.currency || detectBillCurrency(item?.price, "USD"));
    const amount = parseBillAmount(item?.price || item?.total || item?.totalUSD || 0);
    return sum + convertCurrencyAmount(amount, sourceCurrency, currency, exchangeRates);
  }, 0);
}

function normalizeCommandItemsCurrency(items = [], currency, exchangeRates = {}) {
  const targetCurrency = normalizeCurrency(currency);
  return (Array.isArray(items) ? items : []).map(item => {
    const sourceCurrency = normalizeCurrency(item?.priceCurrency || item?.currency || detectBillCurrency(item?.price, "USD"));
    const amount = parseBillAmount(item?.price || item?.total || item?.totalUSD || 0);
    const totalLocal = convertCurrencyAmount(amount, sourceCurrency, targetCurrency, exchangeRates);
    const usdAmount = convertCurrencyAmount(amount, sourceCurrency, "USD", exchangeRates);
    return {
      ...item,
      price: formatCurrencyBill(totalLocal, targetCurrency),
      priceCurrency: targetCurrency,
      usdApproxAmount: Number(item?.usdApproxAmount || usdAmount || 0)
    };
  });
}

function getCatalogItem(db, itemId) {
  const dbItem = Array.isArray(db?.menu?.items)
    ? db.menu.items.find(item => String(item.id || "") === String(itemId || ""))
    : null;
  if (dbItem && Number(dbItem.priceUSD || 0) > 0) {
    return {
      name: dbItem.name || dbItem.itemName || translatedMenuCatalog[itemId]?.name || itemId,
      priceUSD: Number(dbItem.priceUSD),
      texts: dbItem.texts || translatedMenuCatalog[itemId]?.texts || {},
      ingredients: dbItem.ingredients || translatedMenuCatalog[itemId]?.ingredients || {}
    };
  }
  return translatedMenuCatalog[itemId] || null;
}

function normalizeOrderItems(items = [], db = null) {
  return (Array.isArray(items) ? items : [])
    .map(item => {
      const itemId = String(item?.itemId || item?.id || "");
      const catalogItem = getCatalogItem(db, itemId);
      const qty = Math.max(1, Math.floor(Number(item?.qty || 1)));
      const priceUSD = Number(catalogItem?.priceUSD ?? item?.priceUSD ?? 0);
      return {
        ...item,
        itemId,
        qty,
        name: catalogItem?.name || item?.name || item?.itemName || itemId || "Item",
        texts: item?.texts || catalogItem?.texts || {},
        ingredients: item?.ingredients || catalogItem?.ingredients || {},
        priceUSD
      };
    })
    .filter(item => item.itemId && Number(item.priceUSD) > 0 && item.qty > 0);
}

function ensureMenuStockItemsForOrder(db, orderedItems = []) {
  const menu = ensureMenuShape(db);
  orderedItems.forEach(orderItem => {
    const itemId = String(orderItem.itemId || "");
    if (!itemId || menu.items.some(item => String(item.id || "") === itemId)) return;
    const catalogItem = translatedMenuCatalog[itemId];
    if (!catalogItem) return;
    menu.items.push({
      id: itemId,
      sku: `SKU-${String(menu.items.length + 1).padStart(4, "0")}`,
      category: translatedMenuCatalogCategories[itemId] || "starters",
      name: catalogItem.name,
      texts: catalogItem.texts || {},
      ingredients: catalogItem.ingredients || {},
      quantity: 99,
      description: "",
      priceUSD: Number(catalogItem.priceUSD || orderItem.priceUSD || 0),
      ingredientsText: "",
      pairing: "",
      intolerance: "",
      images: [],
      video: null,
      available: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });
  });
}

function applyMenuStockDeduction(db, orderedItems = []) {
  const menu = ensureMenuShape(db);
  const depletedItems = [];
  orderedItems.forEach(orderItem => {
    const menuItem = menu.items.find(item => String(item.id || "") === String(orderItem.itemId || ""));
    if (!menuItem) return;
    const currentQuantity = Number(menuItem.quantity ?? 0);
    if (!Number.isFinite(currentQuantity) || currentQuantity <= 0) return;
    const nextQuantity = Math.max(0, currentQuantity - Number(orderItem.qty || 1));
    menuItem.quantity = nextQuantity;
    menuItem.available = nextQuantity > 0;
    menuItem.updatedAt = new Date().toISOString();
    if (nextQuantity <= 0) depletedItems.push(menuItem.id);
  });
  return depletedItems;
}

function validateMenuStockAvailability(db, orderedItems = []) {
  const menu = ensureMenuShape(db);
  const totalsByItem = new Map();
  orderedItems.forEach(orderItem => {
    const itemId = String(orderItem.itemId || "");
    const qty = Math.max(1, Math.floor(Number(orderItem.qty || 1)));
    totalsByItem.set(itemId, (totalsByItem.get(itemId) || 0) + qty);
  });

  for (const [itemId, requestedQty] of totalsByItem.entries()) {
    const menuItem = menu.items.find(item => String(item.id || "") === itemId);
    if (!menuItem) continue;
    const currentQuantity = Math.floor(Number(menuItem.quantity ?? 0));
    if (!Number.isFinite(currentQuantity)) continue;
    if (menuItem.available === false || currentQuantity <= 0 || requestedQty > currentQuantity) {
      return {
        ok: false,
        itemId: menuItem.id,
        itemName: menuItem.name || menuItem.itemName || itemId,
        requestedQty,
        availableQty: Math.max(0, currentQuantity)
      };
    }
  }
  return { ok: true };
}

function buildCommandItems(items = [], currency, exchangeRates = {}, db = null) {
  const billCurrency = normalizeCurrency(currency);
  return normalizeOrderItems(items, db).map(item => {
    const totalUSD = Number(item.priceUSD || 0) * Number(item.qty || 1);
    const totalLocal = convertUsdToCurrency(totalUSD, billCurrency, exchangeRates);
    return {
      itemId: item.itemId,
      qty: item.qty,
      name: item.name || item.itemName || item.itemId || "Item",
      texts: item.texts || {},
      ingredients: item.ingredients || {},
      price: formatCurrencyBill(totalLocal, billCurrency),
      priceCurrency: billCurrency,
      usdApproxAmount: totalUSD,
      note: item.note || ""
    };
  });
}

function reconcileAdminTableBills(db, exchangeRates = {}) {
  let changed = false;
  const currency = getRestaurantCurrency(db);
  db.adminTables ||= [];
  db.adminTables.forEach(table => {
    if (!Array.isArray(table.commandItems) || !table.commandItems.length) return;
    const commandTotal = getCommandItemsTotalInCurrency(table.commandItems, currency, exchangeRates);
    if (commandTotal <= 0) return;
    const currentCurrency = detectBillCurrency(table.bill, currency);
    const currentAmount = parseBillAmount(table.bill);
    const hasMixedItemCurrency = table.commandItems.some(item => {
      const itemCurrency = normalizeCurrency(item?.priceCurrency || item?.currency || detectBillCurrency(item?.price, "USD"));
      return itemCurrency !== currency;
    });
    const needsFix = normalizeCurrency(table.billCurrency || currentCurrency) !== currency
      || currentCurrency !== currency
      || Math.abs(currentAmount - commandTotal) > 0.01
      || hasMixedItemCurrency;
    if (!needsFix) return;
    table.billCurrency = currency;
    table.bill = formatCurrencyBill(commandTotal, currency);
    table.commandItems = normalizeCommandItemsCurrency(table.commandItems, currency, exchangeRates);
    changed = true;
  });
  return changed;
}

function updateAdminTableState(db, tableNumber, state, details = {}) {
  const table = findAdminTable(db, tableNumber);
  if (!table) return null;

  if (state === "occupied" && (table.status === "free" || table.status === "reserved")) {
    table.status = "occupied";
    table.statusKey = "tableOccupied";
    table.hasAlert = false;
    table.hasOrderAlert = false;
    table.openedAt = details.openedAt || new Date().toISOString();
    if (details.sessionToken) table.activeSessionToken = details.sessionToken;
    table.transferredFrom = "";
    table.transferredAt = "";
  }

  if (state === "order") {
    table.status = "occupied";
    table.statusKey = "tableOccupied";
    table.hasAlert = false;
    table.hasOrderAlert = Boolean(details.confirmed || table.hasOrderAlert);
    table.pendingOrderAlert = details.confirmed ? false : true;
    table.lastOrderAt = new Date().toISOString();
    const billCurrency = getRestaurantCurrency(db);
    const totalUSD = Number(details.totalUSD || 0);
    const totalToAdd = convertUsdToCurrency(totalUSD, billCurrency, details.exchangeRates || {});
    if (totalUSD > 0) {
      table.billCurrency = billCurrency;
      const existingItemsTotal = getCommandItemsTotalInCurrency(table.commandItems, billCurrency, details.exchangeRates || {});
      const existingBillTotal = parseBillAmount(table.bill);
      const existingTotal = existingItemsTotal > 0 ? existingItemsTotal : existingBillTotal;
      table.bill = formatCurrencyBill(existingTotal + totalToAdd, billCurrency);
    }
    if (Array.isArray(details.items)) {
      const existingItems = Array.isArray(table.commandItems) ? table.commandItems : [];
      table.commandItems = [
        ...existingItems,
        ...buildCommandItems(details.items, billCurrency, details.exchangeRates || {}, db)
      ];
    }
  }

  if (state === "bill") {
    if (table.hasOrderAlert || table.pendingOrderAlert) {
      table.billBlockedByOrder = true;
      return table;
    }
    table.status = "bill";
    table.statusKey = "tableBill";
    table.hasAlert = true;
    table.hasOrderAlert = false;
    table.billRequestedAt = new Date().toISOString();
    if (Number(details.totalUSD || 0) > 0 && parseBillAmount(table.bill) <= 0) {
      const billCurrency = getRestaurantCurrency(db);
      table.billCurrency = billCurrency;
      table.bill = formatCurrencyBill(convertUsdToCurrency(details.totalUSD, billCurrency, details.exchangeRates || {}), billCurrency);
    }
  }

  return table;
}

function touchTableSession(db, session) {
  if (!session?.token) return null;
  db.tableSessions ||= {};
  const now = new Date().toISOString();
  const transfer = db.tableTransfers?.[session.token] || null;
  const activeTableNumber = Number(transfer?.toTableNumber || session.activeTableNumber || session.tableNumber || 0);
  const activeTableId = transfer?.toTableId || session.activeTableId || session.tableId || "";
  db.tableSessions[session.token] = {
    ...(db.tableSessions[session.token] || {}),
    restaurantId: session.restaurantId,
    tableId: session.tableId,
    tableNumber: Number(session.tableNumber || activeTableNumber),
    activeTableId,
    activeTableNumber,
    token: session.token,
    qrToken: session.qrToken || db.tableSessions[session.token]?.qrToken || "",
    customerId: session.customerId || db.tableSessions[session.token]?.customerId || "",
    lastSeenAt: now,
    openedAt: db.tableSessions[session.token]?.openedAt || session.openedAt || now
  };
  return db.tableSessions[session.token];
}

function attachCustomerToActiveTable(db, customer, context = {}) {
  if (!customer) return null;
  db.tableSessions ||= {};
  db.adminTables ||= [];
  const token = String(context.tableSessionToken || context.sessionToken || context.token || "");
  const session = token ? db.tableSessions[token] : null;
  const tableNumber = Number(context.activeTableNumber || session?.activeTableNumber || context.tableNumber || session?.tableNumber || 0);
  const table = tableNumber ? findAdminTable(db, tableNumber) : null;
  const customerLink = {
    id: customer.id,
    name: customer.name || "Cliente",
    phone: customer.phone || customer.whatsapp || "",
    whatsapp: customer.whatsapp || customer.phone || ""
  };
  if (session) {
    session.customerId = customer.id;
    session.customerName = customerLink.name;
    session.customerPhone = customerLink.phone;
    session.lastSeenAt = new Date().toISOString();
  }
  if (table && table.status !== "free") {
    table.registeredCustomer = customerLink;
    table.customerId = customer.id;
    table.customer = customerLink.name;
    return table;
  }
  return null;
}

function expireStaleTableSessions(db) {
  db.tableSessions ||= {};
  const now = Date.now();
  let changed = false;
  Object.entries(db.tableSessions).forEach(([token, session]) => {
    const lastSeen = Date.parse(session.lastSeenAt || session.openedAt || "");
    if (!lastSeen || now - lastSeen <= tableSessionTimeoutMs) return;
    const transfer = db.tableTransfers?.[token] || null;
    const tableNumber = Number(transfer?.toTableNumber || session.activeTableNumber || session.tableNumber || 0);
    const table = findAdminTable(db, tableNumber);
    const canAutoRelease = table
      && table.status === "occupied"
      && !table.hasAlert
      && !table.hasOrderAlert
      && !table.pendingOrderAlert
      && parseBillAmount(table.bill) <= 0;
    if (canAutoRelease) {
      table.status = "free";
      table.statusKey = "tableFree";
      table.openedAt = "";
      table.customer = null;
      table.customerId = "";
      table.registeredCustomer = null;
      table.activeSessionToken = "";
      changed = true;
    } else if (table && hasOpenTableConsumption(table)) {
      return;
    }
    delete db.tableSessions[token];
    changed = true;
  });
  return changed;
}

function reconcileActiveTableSessions(db) {
  db.tableSessions ||= {};
  db.adminTables ||= [];
  let changed = false;
  Object.entries(db.tableSessions).forEach(([token, session]) => {
    const tableNumber = Number(session.activeTableNumber || session.tableNumber || 0);
    if (!tableNumber) return;
    const table = findAdminTable(db, tableNumber);
    if (!table || table.active === false) return;
    const orphanTable = db.adminTables.find(item =>
      item !== table
      && item.activeSessionToken === token
      && item.status !== "free"
      && hasOpenTableConsumption(item)
      && !hasOpenTableConsumption(table)
    ) || null;
    if (orphanTable) {
      Object.assign(table, {
        status: orphanTable.status,
        statusKey: orphanTable.statusKey || "tableOccupied",
        bill: orphanTable.bill,
        billCurrency: orphanTable.billCurrency || getRestaurantCurrency(db),
        currencySnapshot: orphanTable.currencySnapshot || null,
        hasAlert: Boolean(orphanTable.hasAlert),
        hasOrderAlert: Boolean(orphanTable.hasOrderAlert),
        pendingOrderAlert: Boolean(orphanTable.pendingOrderAlert),
        customer: orphanTable.customer || null,
        customerId: orphanTable.customerId || "",
        registeredCustomer: orphanTable.registeredCustomer ? { ...orphanTable.registeredCustomer } : null,
        commandItems: Array.isArray(orphanTable.commandItems) ? orphanTable.commandItems.map(item => ({ ...item })) : [],
        openedAt: orphanTable.openedAt || table.openedAt || session.openedAt || new Date().toISOString(),
        activeSessionToken: token
      });
      Object.assign(orphanTable, {
        status: "free",
        statusKey: "tableFree",
        bill: formatCurrencyBill(0, getRestaurantCurrency(db)),
        billCurrency: getRestaurantCurrency(db),
        currencySnapshot: null,
        hasAlert: false,
        hasOrderAlert: false,
        pendingOrderAlert: false,
        customer: null,
        customerId: "",
        registeredCustomer: null,
        commandItems: [],
        openedAt: "",
        activeSessionToken: "",
        transferredFrom: "",
        transferredAt: ""
      });
      changed = true;
    }
    if (table.status === "free") return;
    if (table.activeSessionToken !== token) {
      table.activeSessionToken = token;
      changed = true;
    }
    db.adminTables.forEach(item => {
      if (item !== table && item.activeSessionToken === token && !hasOpenTableConsumption(item)) {
        item.activeSessionToken = "";
        if (item.status === "occupied") {
          item.status = "free";
          item.statusKey = "tableFree";
          item.openedAt = "";
        }
        changed = true;
      }
    });
  });
  return changed;
}

function isCleanFreeTable(table) {
  return Boolean(table
    && table.active !== false
    && table.status === "free"
    && !table.hasAlert
    && !table.hasOrderAlert
    && !table.pendingOrderAlert
    && !table.activeSessionToken
    && parseBillAmount(table.bill) <= 0
    && (!Array.isArray(table.commandItems) || table.commandItems.length === 0));
}

function hasOpenTableConsumption(table) {
  return Boolean(table
    && (parseBillAmount(table.bill) > 0
      || (Array.isArray(table.commandItems) && table.commandItems.length > 0)
      || table.hasAlert
      || table.hasOrderAlert
      || table.pendingOrderAlert));
}

function hasOperationalTableState(table) {
  return Boolean(table
    && table.active !== false
    && (table.activeSessionToken
      || hasOpenTableConsumption(table)
      || ["occupied", "bill", "order", "cleaning"].includes(String(table.status || ""))));
}

function findActiveSessionForTable(db, table, ignoreToken = "") {
  if (!table) return null;
  const tableNumber = Number(table.number || 0);
  const tableId = String(table.id || "");
  const now = Date.now();
  return Object.values(db.tableSessions || {}).find(session => {
    if (!session?.token || String(session.token) === String(ignoreToken || "")) return false;
    const lastSeen = Date.parse(session.lastSeenAt || session.openedAt || "");
    if (!lastSeen || now - lastSeen > tableSessionTimeoutMs) return false;
    return Number(session.activeTableNumber || session.tableNumber || 0) === tableNumber
      || String(session.activeTableId || session.tableId || "") === tableId;
  }) || null;
}

function findTableByActiveSessionToken(db, token) {
  const sessionToken = String(token || "");
  if (!sessionToken) return null;
  return (db.adminTables || []).find(table => table?.active !== false && String(table.activeSessionToken || "") === sessionToken) || null;
}

function normalizeContact(value = "") {
  return String(value || "").replace(/\D/g, "");
}

function findOpenTableByCustomerContact(db, contact, ignoreTableNumber = 0) {
  const normalized = normalizeContact(contact);
  if (!normalized) return null;
  return (db.adminTables || []).find(table => {
    if (!table || table.active === false || Number(table.number || 0) === Number(ignoreTableNumber || 0)) return false;
    if (!hasOpenTableConsumption(table)) return false;
    const customerPhone = normalizeContact(table.registeredCustomer?.phone || table.registeredCustomer?.whatsapp || "");
    return customerPhone && customerPhone === normalized;
  }) || null;
}

function clearSessionsForTable(db, table, keepToken = "") {
  if (!table) return;
  db.tableSessions ||= {};
  const tableNumber = Number(table.number || 0);
  const tableId = String(table.id || "");
  const tokensToDelete = new Set();

  Object.entries(db.tableSessions).forEach(([token, session]) => {
    if (keepToken && String(token) === String(keepToken)) return;
    const belongsToTable = Number(session.tableNumber || 0) === tableNumber
      || Number(session.activeTableNumber || 0) === tableNumber
      || String(session.tableId || "") === tableId
      || String(session.activeTableId || "") === tableId;
    if (belongsToTable) tokensToDelete.add(token);
  });

  Object.entries(db.tableTransfers || {}).forEach(([token, transfer]) => {
    const belongsToTable = Number(transfer.fromTableNumber || 0) === tableNumber
      || Number(transfer.toTableNumber || 0) === tableNumber
      || String(transfer.fromTableId || "") === tableId
      || String(transfer.toTableId || "") === tableId;
    if (belongsToTable) tokensToDelete.add(token);
  });

  tokensToDelete.forEach(token => {
    delete db.tableSessions[token];
    if (db.tableTransfers) delete db.tableTransfers[token];
  });
}

function clearReleasedTableState(db, table, nextStatus = table?.status || "free", keepToken = "") {
  if (!table) return null;
  const status = String(nextStatus || "free");
  Object.assign(table, {
    status,
    statusKey: status === "cleaning" ? "tableCleaning" : "tableFree",
    bill: formatCurrencyBill(0, getRestaurantCurrency(db)),
    billCurrency: getRestaurantCurrency(db),
    currencySnapshot: null,
    commandItems: [],
    hasAlert: false,
    hasOrderAlert: false,
    pendingOrderAlert: false,
    openedAt: "",
    customer: null,
    customerId: "",
    registeredCustomer: null,
    activeSessionToken: "",
    billRequestedAt: "",
    lastOrderAt: "",
    orderAcknowledgedAt: "",
    orderDeliveredAt: "",
    transferredFrom: "",
    transferredAt: ""
  });
  clearSessionsForTable(db, table, keepToken);
  return table;
}

function clearFreeTableOccupancy(db, table) {
  if (!table) return false;
  const status = String(table.status || "");
  const isReleasedLike = status === "free" || status === "available" || status === "cleaning";
  if (!isReleasedLike) return false;

  const hadStaleOccupancy = Boolean(table.activeSessionToken
    || table.customer
    || table.customerId
    || table.registeredCustomer
    || hasOpenTableConsumption(table)
    || table.openedAt
    || table.billRequestedAt
    || table.lastOrderAt
    || table.transferredFrom
    || table.transferredAt);

  clearReleasedTableState(db, table, status === "available" ? "free" : status);
  return hadStaleOccupancy;
}

function getTableOpenBlockReason(db, table, sessionToken = "") {
  if (!table) return "not_found";
  if (clearFreeTableOccupancy(db, table)) {
    return "";
  }
  if (String(table.activeSessionToken || "") && String(table.activeSessionToken || "") !== String(sessionToken || "")) {
    return "occupied_by_session";
  }
  if (findActiveSessionForTable(db, table, sessionToken)) return "occupied_by_session";
  if (String(table.activeSessionToken || "") === String(sessionToken || "")) return "";
  if (["bill", "order", "cleaning"].includes(String(table.status || ""))) return "unavailable_status";
  if (String(table.status || "") === "occupied" && hasOpenTableConsumption(table)) return "unavailable_status";
  return "";
}

function moveOpenTableState(db, source, target, sessionToken, transferredAt = new Date().toISOString()) {
  if (!source || !target || source === target) return false;
  const targetWaiterId = target.waiterId || null;
  const targetWaiter = target.waiter || "";
  Object.assign(target, {
    status: source.status,
    statusKey: source.statusKey,
    bill: source.bill,
    billCurrency: source.billCurrency || getRestaurantCurrency(db),
    currencySnapshot: source.currencySnapshot || null,
    hasAlert: Boolean(source.hasAlert),
    hasOrderAlert: Boolean(source.hasOrderAlert),
    pendingOrderAlert: Boolean(source.pendingOrderAlert),
    customer: source.customer || null,
    customerId: source.customerId || "",
    registeredCustomer: source.registeredCustomer ? { ...source.registeredCustomer } : null,
    commandItems: Array.isArray(source.commandItems) ? source.commandItems.map(item => ({ ...item })) : [],
    openedAt: source.openedAt || new Date().toISOString(),
    activeSessionToken: sessionToken,
    transferredFrom: source.number,
    transferredAt,
    waiterId: targetWaiterId,
    waiter: targetWaiter
  });
  clearReleasedTableState(db, source, "free", sessionToken);
  return true;
}

function mergeAdminTablesFromClient(db, incomingTables = []) {
  const existingTables = db.adminTables || [];
  const byId = new Map(existingTables.map(table => [String(table.id || ""), table]));
  const byNumber = new Map(existingTables.map(table => [Number(table.number || 0), table]));
  const byActiveToken = new Map(existingTables
    .filter(table => table?.activeSessionToken && hasOperationalTableState(table))
    .map(table => [String(table.activeSessionToken), table]));
  const incomingIds = new Set(incomingTables.map(table => String(table?.id || "")));
  const incomingNumbers = new Set(incomingTables.map(table => Number(table?.number || 0)));

  const merged = incomingTables.map(incoming => {
    const existing = byId.get(String(incoming?.id || "")) || byNumber.get(Number(incoming?.number || 0));
    const incomingToken = String(incoming?.activeSessionToken || "");
    const tokenOwner = incomingToken ? byActiveToken.get(incomingToken) : null;
    if (tokenOwner && tokenOwner !== existing) {
      return existing || {
        ...incoming,
        status: "free",
        statusKey: "tableFree",
        bill: formatCurrencyBill(0, getRestaurantCurrency(db)),
        billCurrency: getRestaurantCurrency(db),
        currencySnapshot: null,
        hasAlert: false,
        hasOrderAlert: false,
        pendingOrderAlert: false,
        customer: null,
        customerId: "",
        registeredCustomer: null,
        commandItems: [],
        openedAt: "",
        activeSessionToken: "",
        billRequestedAt: "",
        lastOrderAt: "",
        orderAcknowledgedAt: "",
        orderDeliveredAt: "",
        transferredFrom: "",
        transferredAt: ""
      };
    }
    if (!hasOperationalTableState(existing)) return incoming;
    return {
      ...incoming,
      status: existing.status,
      statusKey: existing.statusKey,
      bill: existing.bill,
      billCurrency: existing.billCurrency,
      currencySnapshot: existing.currencySnapshot || null,
      hasAlert: Boolean(existing.hasAlert),
      hasOrderAlert: Boolean(existing.hasOrderAlert),
      pendingOrderAlert: Boolean(existing.pendingOrderAlert),
      customer: existing.customer || null,
      customerId: existing.customerId || "",
      registeredCustomer: existing.registeredCustomer ? { ...existing.registeredCustomer } : null,
      commandItems: Array.isArray(existing.commandItems) ? existing.commandItems.map(item => ({ ...item })) : [],
      openedAt: existing.openedAt || "",
      activeSessionToken: existing.activeSessionToken || "",
      billRequestedAt: existing.billRequestedAt || "",
      lastOrderAt: existing.lastOrderAt || "",
      orderAcknowledgedAt: existing.orderAcknowledgedAt || "",
      orderDeliveredAt: existing.orderDeliveredAt || "",
      transferredFrom: existing.transferredFrom || "",
      transferredAt: existing.transferredAt || ""
    };
  });

  existingTables.forEach(existing => {
    const stillExists = incomingIds.has(String(existing.id || "")) || incomingNumbers.has(Number(existing.number || 0));
    if (!stillExists && hasOperationalTableState(existing)) merged.push(existing);
  });

  merged.forEach(table => clearFreeTableOccupancy(db, table));
  return merged;
}

function closeTableSession(db, token, options = {}) {
  if (!token) return null;
  db.tableSessions ||= {};
  const session = db.tableSessions[token];
  if (!session) return null;
  const transfer = db.tableTransfers?.[token] || null;
  const tableNumbers = new Set([
    Number(session.tableNumber || 0),
    Number(session.activeTableNumber || 0),
    Number(transfer?.fromTableNumber || 0),
    Number(transfer?.toTableNumber || 0)
  ].filter(Boolean));
  let releasedTable = null;
  tableNumbers.forEach(tableNumber => {
    const table = findAdminTable(db, tableNumber);
    const canAutoRelease = options.paid
      ? Boolean(table
        && table.status !== "reserved"
        && (table.status !== "free"
          || hasOpenTableConsumption(table)
          || String(table.activeSessionToken || "") === String(token || "")))
      : Boolean(table
        && table.status === "occupied"
        && !table.hasAlert
        && !table.hasOrderAlert
        && !table.pendingOrderAlert
        && parseBillAmount(table.bill) <= 0);
    if (canAutoRelease) {
      const nextStatus = options.paid ? "cleaning" : "free";
      if (options.paid && options.recordCommand !== false) recordClosedCommand(db, table);
      clearReleasedTableState(db, table, nextStatus);
      releasedTable = table;
    }
  });
  delete db.tableSessions[token];
  if (db.tableTransfers) delete db.tableTransfers[token];
  return releasedTable;
}

function closeTableCommandByNumber(db, tableNumber, options = {}) {
  const table = findAdminTable(db, tableNumber);
  if (!table) return null;
  recordClosedCommand(db, table, { awardLoyalty: true });
  const tokens = new Set();
  if (table.activeSessionToken) tokens.add(table.activeSessionToken);
  Object.entries(db.tableSessions || {}).forEach(([token, session]) => {
    if (Number(session.tableNumber || 0) === Number(table.number)
      || Number(session.activeTableNumber || 0) === Number(table.number)) {
      tokens.add(token);
    }
  });
  tokens.forEach(token => closeTableSession(db, token, { paid: true, recordCommand: false }));
  const freshTable = findAdminTable(db, table.number) || table;
  const nextStatus = options.nextStatus === "cleaning" ? "cleaning" : "free";
  clearReleasedTableState(db, freshTable, nextStatus);
  return freshTable;
}

function findCustomerForClosedTable(db, table) {
  const customerId = String(table?.customerId || table?.registeredCustomer?.id || "").trim();
  const customerPhone = normalizeContact(table?.registeredCustomer?.phone || table?.registeredCustomer?.whatsapp || "");
  return (db.customers || []).find(customer => {
    if (!customer || customer.deleted === true) return false;
    if (customerId && String(customer.id || "") === customerId) return true;
    const phone = normalizeContact(customer.phone || customer.whatsapp || "");
    return customerPhone && phone === customerPhone;
  }) || null;
}

function createServerLoyaltyCard(db, customer, record) {
  db.rewards ||= [];
  const sequence = getNextRewardSequence(db);
  const ticket = `SA-${String(sequence).padStart(4, "0")}-${Math.random().toString(16).slice(2, 8).toUpperCase()}`;
  const now = new Date().toISOString();
  const reward = {
    id: ticket,
    ticket,
    sequence,
    customerId: customer.id,
    customerName: customer.name || "Cliente",
    customerPhone: customer.phone || customer.whatsapp || "",
    restaurantId: customer.restaurantId || db.restaurant?.id || "restaurant-demo",
    prize: db.rewardConfig?.prize || "Prêmio",
    status: "available",
    createdAt: now,
    completedAt: now,
    redeemedAt: "",
    tableNumber: record?.tableNumber || "",
    orderId: record?.id || ""
  };
  db.rewards.push(reward);
  customer.rewards = Array.from(new Set([...(customer.rewards || []), reward.id]));
  return reward;
}

function awardLoyaltyForClosedCommand(db, table, record) {
  if (!record || !db.rewardConfig || db.rewardConfig.active === false) return null;
  const stampValue = Number(db.rewardConfig.stampValue || 0);
  if (!Number.isFinite(stampValue) || stampValue <= 0) return null;
  const customer = findCustomerForClosedTable(db, table);
  if (!customer || customer.active === false) return null;
  const earnedStamps = Math.floor(Number(record.totalAmount || 0) / stampValue);
  if (earnedStamps <= 0) return null;

  customer.stamps = Math.max(0, Number(customer.stamps || 0)) + earnedStamps;
  const issuedRewards = [];
  while (customer.stamps >= 10) {
    customer.stamps -= 10;
    issuedRewards.push(createServerLoyaltyCard(db, customer, record));
  }
  customer.updatedAt = new Date().toISOString();
  record.loyaltyAward = {
    customerId: customer.id,
    earnedStamps,
    remainingStamps: customer.stamps,
    rewardIds: issuedRewards.map(reward => reward.id)
  };
  return record.loyaltyAward;
}

function recordClosedCommand(db, table, options = {}) {
  if (!table) return null;
  db.closedCommands ||= [];
  const items = Array.isArray(table.commandItems) ? table.commandItems : [];
  const totalAmount = parseBillAmount(table.bill);
  if (!items.length && totalAmount <= 0) return null;
  const closedAt = new Date().toISOString();
  const record = {
    id: `cmd-${table.number || "mesa"}-${Date.now()}`,
    commandNumber: String((db.closedCommands?.length || 0) + 1).padStart(5, "0"),
    tableNumber: table.number,
    waiter: table.waiter || table.waiterName || "",
    waiterId: table.waiterId || "",
    customer: table.customer || table.registeredCustomer?.name || "",
    customerId: table.customerId || table.registeredCustomer?.id || "",
    openedAt: table.openedAt || "",
    closedAt,
    items,
    discounts: Number(table.discounts || 0),
    additions: Number(table.additions || 0),
    serviceFee: Number(table.serviceFee || 0),
    totalAmount,
    total: table.bill || formatCurrencyBill(totalAmount, table.billCurrency || getRestaurantCurrency(db)),
    currency: table.billCurrency || getRestaurantCurrency(db),
    paymentMethod: "paid",
    paymentStatus: "paid",
    status: "closed"
  };
  if (options.awardLoyalty) awardLoyaltyForClosedCommand(db, table, record);
  db.closedCommands.unshift(record);
  db.closedCommands = db.closedCommands.slice(0, 2000);
  return record;
}

function validatePassword(password) {
  const value = String(password || "");
  return value.length >= 8 && /[A-Z]/.test(value) && /\d/.test(value);
}

function publicAdminUser(user) {
  if (!user) return null;
  const { password, ...safeUser } = user;
  return safeUser;
}

function hashCustomerPassword(password) {
  const value = String(password || "");
  if (!value) return "";
  return createHash("sha256").update(`esfera-customer:${value}`).digest("hex");
}

function getNextRewardSequence(db) {
  const current = Math.max(1, Number(db.restaurant_reward_sequence || 1));
  db.restaurant_reward_sequence = current + 1;
  return current;
}

function extractRewardSequence(code = "") {
  const match = String(code || "").match(/SA-(\d+)/i);
  return match ? Number(match[1]) : 0;
}

function publicCustomer(customer, db = null) {
  if (!customer) return null;
  const { password, passwordHash, ...safeCustomer } = customer;
  const rewards = db
    ? (db.rewards || []).filter(reward => reward.customerId === customer.id)
    : (safeCustomer.rewards || []);
  return {
    ...safeCustomer,
    active: customer.active !== false,
    status: customer.active === false ? "blocked" : "active",
    rewards
  };
}

function normalizeCustomerReward(db, customer, card = {}) {
  const rewardCode = String(card.rewardCode || card.ticket || card.id || "").trim().toUpperCase();
  if (!rewardCode && card.status !== "completed" && card.status !== "redeemed") return null;
  const id = rewardCode || `SA-${Date.now()}-${Math.random().toString(16).slice(2)}`.toUpperCase();
  const existing = (db.rewards || []).find(reward => String(reward.id).toUpperCase() === id || String(reward.ticket || "").toUpperCase() === id);
  const sequence = Number(existing?.sequence || card.restaurantSequence || card.sequenceNumber || 0) || getNextRewardSequence(db);
  const reward = existing || {
    id,
    ticket: id,
    customerId: customer.id,
    restaurantId: customer.restaurantId || db.restaurant?.id || "restaurant-demo",
    createdAt: card.createdAt || card.completedAt || new Date().toISOString()
  };
  reward.customerId = customer.id;
  reward.customerName = customer.name || "Cliente";
  reward.customerPhone = customer.phone || customer.whatsapp || "";
  reward.sequence = sequence;
  reward.prize = card.prize || db.rewardConfig?.prize || "Prêmio";
  reward.status = card.status === "redeemed" ? "redeemed" : (card.status === "expired" ? "expired" : "available");
  reward.createdAt = reward.createdAt || card.createdAt || new Date().toISOString();
  reward.completedAt = card.completedAt || reward.completedAt || reward.createdAt;
  reward.redeemedAt = card.redeemedAt || reward.redeemedAt || "";
  reward.tableNumber = card.tableNumber || reward.tableNumber || "";
  reward.orderId = card.orderId || reward.orderId || "";
  if (!existing) db.rewards.push(reward);
  return reward;
}

function upsertCustomer(db, payload = {}) {
  db.customers ||= [];
  db.rewards ||= [];
  const phone = String(payload.phone || payload.whatsapp || "").trim();
  if (!phone) throw new Error("Informe o telefone do cliente.");
  const existing = db.customers.find(customer =>
    customer.deleted !== true &&
    String(customer.restaurantId || "restaurant-demo") === String(payload.restaurantId || db.restaurant?.id || "restaurant-demo") &&
    String(customer.phone || customer.whatsapp || "") === phone
  );
  const now = new Date().toISOString();
  const customer = existing || {
    id: `customer-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    restaurantId: payload.restaurantId || db.restaurant?.id || "restaurant-demo",
    createdAt: payload.createdAt || now,
    active: true,
    deleted: false,
    rewards: []
  };
  customer.name = String(payload.name || customer.name || "Cliente").trim();
  customer.phone = phone;
  customer.whatsapp = phone;
  customer.stamps = Math.max(0, Number(payload.stamps ?? customer.stamps ?? 0));
  customer.lastLoginAt = payload.lastLoginAt || now;
  customer.updatedAt = now;
  customer.active = payload.active === false ? false : customer.active !== false;
  if (payload.password) customer.passwordHash = hashCustomerPassword(payload.password);
  if (!existing) db.customers.push(customer);
  if (Array.isArray(payload.loyaltyCards)) {
    payload.loyaltyCards
      .filter(card => ["completed", "redeemed", "expired"].includes(card?.status))
      .forEach(card => normalizeCustomerReward(db, customer, card));
    customer.rewards = (db.rewards || []).filter(reward => reward.customerId === customer.id).map(reward => reward.id);
  }
  attachCustomerToActiveTable(db, customer, payload);
  return customer;
}

function createAdminSession(user, context = {}) {
  return {
    id: `session-${Date.now()}`,
    userId: user.id,
    profile: user.profile || "admin",
    name: user.name,
    restaurantId: "restaurant-demo",
    restaurantName: user.restaurantName || "Restaurante",
    countryCode: context.countryCode || user.countryCode,
    language: user.language,
    currency: user.currency,
    createdAt: new Date().toISOString()
  };
}

function registerAdminUser(db, payload = {}) {
  db.adminUsers ||= [];
  const email = String(payload.email || "").trim().toLowerCase();
  const whatsapp = String(payload.whatsapp || "").trim();
  const profile = payload.profile === "waiter" ? "waiter" : "admin";

  if (!payload.countryCode) throw new Error("Escolha o pais do restaurante antes de cadastrar.");
  if (!payload.name || !whatsapp) throw new Error("Preencha nome e telefone.");
  if (payload.password !== payload.confirmPassword) throw new Error("As senhas nao conferem.");
  if (!validatePassword(payload.password)) throw new Error("A senha precisa ter 8 caracteres, uma maiuscula e um numero.");
  if (db.adminUsers.some(user => user.deleted !== true && ((email && user.email === email) || user.whatsapp === whatsapp))) {
    throw new Error("Ja existe cadastro com este telefone.");
  }

  const user = {
    id: `${profile}-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    profile,
    name: String(payload.name || "").trim(),
    whatsapp,
    email,
    password: payload.password,
    cpf: String(payload.cpf || "").trim(),
    birthDate: payload.birthDate || "",
    address: String(payload.address || "").trim(),
    gender: payload.gender || "",
    countryCode: payload.countryCode,
    language: payload.language,
    currency: payload.currency,
    restaurantName: String(payload.restaurantName || "Restaurante").trim(),
    active: payload.active !== false,
    deleted: false,
    createdAt: new Date().toISOString()
  };

  db.adminUsers.push(user);
  return user;
}

async function handleApi(req, res, url) {
  const db = readDb();
  const method = req.method || "GET";
  const path = url.pathname;

  if (method === "GET" && path === "/api/health") return sendJson(res, 200, { ok: true });
  if (method === "GET" && path === "/api/exchange-rates") {
    return sendJson(res, 200, await fetchLatestExchangeRates(db));
  }
  if (method === "GET" && path === "/api/restaurant") return sendJson(res, 200, db.restaurant);
  if (method === "PUT" && path === "/api/restaurant") {
    db.restaurant = { ...db.restaurant, ...(await readBody(req)), updatedAt: new Date().toISOString() };
    writeDb(db);
    return sendJson(res, 200, db.restaurant);
  }

  if (method === "GET" && path === "/api/admin/reward-config") {
    return sendJson(res, 200, db.rewardConfig || null);
  }
  if (method === "PUT" && path === "/api/admin/reward-config") {
    const body = await readBody(req);
    db.rewardConfig = {
      id: body.id || db.rewardConfig?.id || `reward-${Date.now()}`,
      prize: String(body.prize || "").trim(),
      stampValue: Number(body.stampValue || 0),
      active: body.active !== false,
      updatedAt: new Date().toISOString()
    };
    writeDb(db);
    return sendJson(res, 200, db.rewardConfig);
  }
  if (method === "DELETE" && path === "/api/admin/reward-config") {
    db.rewardConfig = null;
    writeDb(db);
    return sendJson(res, 200, { ok: true });
  }

  if (method === "GET" && path === "/api/tables") return sendJson(res, 200, db.tables);
  if (method === "GET" && path === "/api/admin/table-state") {
    const expired = expireStaleTableSessions(db);
    const sessionsReconciled = reconcileActiveTableSessions(db);
    const reconciled = reconcileAdminTableBills(db, getCachedExchangeRates(db));
    const freeOccupancyCleared = (db.adminTables || [])
      .reduce((changed, table) => clearFreeTableOccupancy(db, table) || changed, false);
    const changed = expired || sessionsReconciled || reconciled || freeOccupancyCleared;
    if (changed) writeDb(db);
    return sendJson(res, 200, withRequestTableQrUrls(req, db.adminTables || []));
  }
  if (method === "PUT" && path === "/api/admin/table-state") {
    const body = await readBody(req);
    db.adminTables = mergeAdminTablesFromClient(db, Array.isArray(body.tables) ? body.tables : []);
    writeDb(db);
    return sendJson(res, 200, withRequestTableQrUrls(req, db.adminTables));
  }
  if (method === "POST" && path === "/api/table-sessions/open") {
    const body = await readBody(req);
    db.adminTables ||= [];
    const expiredSessions = expireStaleTableSessions(db);
    const qrToken = String(body.qrToken || body.token || "");
    const sessionToken = String(body.token || "");
    const table = db.adminTables.find(item => {
      const qrCode = item?.qrCode || {};
      return item?.active !== false
        && Number(item.number) === Number(body.tableNumber)
        && String(qrCode.restaurantId || "") === String(body.restaurantId || "")
        && (String(qrCode.tableId || "") === String(body.tableId || "") || String(item.id || "") === String(body.tableId || ""))
        && String(qrCode.token || "") === qrToken;
    });
    if (!table) return sendJson(res, 404, { error: "Mesa não encontrada para este QR Code." });
    if (!sessionToken) return sendJson(res, 400, { error: "Sessão inválida para este QR Code." });
    if (expiredSessions) writeDb(db);
    const existingTransfer = db.tableTransfers?.[sessionToken] || null;
    if (existingTransfer?.toTableNumber) {
      const transferredTable = findAdminTable(db, existingTransfer.toTableNumber);
      const scannedTransferredTable = transferredTable
        && Number(transferredTable.number) === Number(table.number)
        && (
          !existingTransfer.toTableId
          || String(existingTransfer.toTableId) === String(table.id)
          || String(existingTransfer.toTableId) === String(table.qrCode?.tableId || "")
        );
      if (scannedTransferredTable && transferredTable.activeSessionToken === body.token && hasOpenTableConsumption(transferredTable)) {
        const openedAt = transferredTable.openedAt || new Date().toISOString();
        const session = touchTableSession(db, {
          ...body,
          token: sessionToken,
          qrToken,
          activeTableId: existingTransfer.toTableId || transferredTable.id,
          activeTableNumber: transferredTable.number,
          openedAt
        });
        writeDb(db);
        return sendJson(res, 200, { table: transferredTable, session });
      }
    }
    const previousToken = String(body.previousToken || "");
    const customerSourceTable = findOpenTableByCustomerContact(
      db,
      body.customerPhone || body.phone || body.customer?.phone || body.customer?.whatsapp || "",
      table.number
    );
    const sameTokenSourceTable = findTableByActiveSessionToken(db, sessionToken);
    const hasSameTokenDifferentTable = Boolean(sameTokenSourceTable && Number(sameTokenSourceTable.number) !== Number(table.number));
    if ((previousToken && previousToken !== sessionToken) || customerSourceTable || hasSameTokenDifferentTable) {
      const previousSession = db.tableSessions?.[previousToken] || null;
      const previousTableFromSession = previousSession
        ? findAdminTable(db, Number(previousSession.activeTableNumber || previousSession.tableNumber || 0))
        : null;
      const previousTable = hasSameTokenDifferentTable
        ? sameTokenSourceTable
        : previousTableFromSession || findTableByActiveSessionToken(db, previousToken) || customerSourceTable;
      if (previousTable && previousTable.number !== table.number) {
        if (hasOpenTableConsumption(previousTable)) {
          const targetIsAvailable = table.status === "free"
            && !table.activeSessionToken
            && parseBillAmount(table.bill) <= 0
            && (!Array.isArray(table.commandItems) || table.commandItems.length === 0);
          if (!targetIsAvailable) {
            return sendJson(res, 409, { error: "A nova mesa precisa estar livre para receber a comanda aberta." });
          }
          moveOpenTableState(db, previousTable, table, sessionToken);
        } else {
          closeTableSession(db, previousToken || sessionToken);
        }
      }
      if (previousToken) {
        if (db.tableSessions) delete db.tableSessions[previousToken];
        if (db.tableTransfers) delete db.tableTransfers[previousToken];
      }
    }
    const blockReason = getTableOpenBlockReason(db, table, sessionToken);
    if (blockReason) {
      return sendJson(res, 409, {
        code: "table_unavailable",
        error: "Mesa não está disponível. Procure o QR Code de outra mesa para escanear ou procure um garçom.",
        tableNumber: table.number,
        reason: blockReason
      });
    }
    if (db.tableTransfers && !db.tableTransfers[sessionToken]) delete db.tableTransfers[sessionToken];
    const openedAt = new Date().toISOString();
    updateAdminTableState(db, table.number, "occupied", { openedAt: table.openedAt || openedAt, sessionToken });
    table.activeSessionToken = sessionToken;
    const session = touchTableSession(db, { ...body, token: sessionToken, qrToken, activeTableNumber: table.number, openedAt });
    pushNotification(db, "table_opened", `Mesa ${table.number} aberta agora.`, { tableId: table.id, tableNumber: table.number });
    writeDb(db);
    return sendJson(res, 200, { table, session });
  }
  if (method === "POST" && path === "/api/table-sessions/heartbeat") {
    const body = await readBody(req);
    if (!body?.token || !db.tableSessions?.[body.token]) {
      const activeTable = findTableByActiveSessionToken(db, body?.token);
      if (!activeTable || ["free", "reserved", "cleaning"].includes(String(activeTable.status || ""))) {
        return sendJson(res, 410, { error: "Sessão de mesa encerrada." });
      }
      const recoveredSession = touchTableSession(db, {
        ...body,
        token: body.token,
        tableId: body.tableId || activeTable.id,
        tableNumber: Number(body.tableNumber || activeTable.transferredFrom || activeTable.number || 0),
        activeTableId: activeTable.id,
        activeTableNumber: activeTable.number,
        openedAt: activeTable.openedAt || new Date().toISOString(),
        customerId: activeTable.customerId || body.customerId || ""
      });
      writeDb(db);
      return sendJson(res, 200, recoveredSession);
    }
    const previousLastSeen = Date.parse(db.tableSessions?.[body.token]?.lastSeenAt || "");
    const session = touchTableSession(db, body);
    const shouldPersistHeartbeat = !previousLastSeen || Date.now() - previousLastSeen >= 120000;
    if (shouldPersistHeartbeat) writeDb(db);
    return sendJson(res, session ? 200 : 400, session || { error: "Sessão de mesa inválida." });
  }
  if (method === "POST" && path === "/api/table-sessions/close") {
    const body = await readBody(req);
    const table = closeTableSession(db, body.token, { paid: body.paid === true });
    writeDb(db);
    return sendJson(res, 200, { table });
  }
  if (method === "GET" && path.match(/^\/api\/table-transfers\/[^/]+$/)) {
    const token = decodeURIComponent(path.split("/")[3]);
    let transfer = db.tableTransfers?.[token] || null;
    if (!transfer) {
      const activeTable = findTableByActiveSessionToken(db, token);
      if (activeTable && activeTable.transferredFrom && !["free", "reserved", "cleaning"].includes(String(activeTable.status || ""))) {
        transfer = {
          fromTableId: "",
          fromTableNumber: Number(activeTable.transferredFrom || 0),
          toTableId: activeTable.id,
          toTableNumber: activeTable.number,
          transferredAt: activeTable.transferredAt || new Date().toISOString()
        };
        db.tableTransfers ||= {};
        db.tableTransfers[token] = transfer;
        touchTableSession(db, {
          token,
          tableId: transfer.fromTableId || activeTable.id,
          tableNumber: transfer.fromTableNumber || activeTable.number,
          activeTableId: activeTable.id,
          activeTableNumber: activeTable.number,
          openedAt: activeTable.openedAt || new Date().toISOString(),
          customerId: activeTable.customerId || ""
        });
        writeDb(db);
      }
    }
    return sendJson(res, transfer ? 200 : 404, transfer || { error: "Transferência não encontrada." });
  }
  if (method === "POST" && path === "/api/table-transfers") {
    const body = await readBody(req);
    const token = body.token || body.fromTableId;
    if (!token) return sendJson(res, 400, { error: "Token da mesa obrigatório." });
    const session = db.tableSessions?.[token] || null;
    const requestedSource = findAdminTable(db, body.fromTableNumber);
    const sessionSource = findAdminTable(db, Number(session?.activeTableNumber || 0));
    const tokenSource = (db.adminTables || []).find(table => table.activeSessionToken === token && table.status !== "free" && hasOpenTableConsumption(table));
    const source = requestedSource?.activeSessionToken === token && requestedSource.status !== "free"
      ? requestedSource
      : tokenSource || sessionSource || requestedSource;
    const target = findAdminTable(db, body.toTableNumber);
    if (!source || source.status === "free") {
      return sendJson(res, 409, { error: "Mesa de origem nao possui atendimento ativo." });
    }
    if (!isCleanFreeTable(target)) {
      return sendJson(res, 409, { error: "Mesa de destino precisa estar livre e sem comanda." });
    }
    const activeSourceSession = findActiveSessionForTable(db, source);
    const transferToken = source.activeSessionToken || activeSourceSession?.token || token;
    if (source && target && source.status !== "free") {
      moveOpenTableState(db, source, target, transferToken, body.transferredAt || new Date().toISOString());
      Object.entries(db.tableSessions || {}).forEach(([sessionToken, session]) => {
        if (sessionToken === transferToken) return;
        const belongsToSource = Number(session.tableNumber || 0) === Number(source.number)
          || Number(session.activeTableNumber || 0) === Number(source.number);
        if (belongsToSource) delete db.tableSessions[sessionToken];
      });
    }
    db.tableTransfers ||= {};
    db.tableTransfers[transferToken] = {
      fromTableId: source?.id || body.fromTableId,
      fromTableNumber: source?.number || body.fromTableNumber,
      toTableId: target?.id || body.toTableId,
      toTableNumber: target?.number || body.toTableNumber,
      transferredAt: body.transferredAt || new Date().toISOString()
    };
    if (token !== transferToken && db.tableTransfers?.[token]) delete db.tableTransfers[token];
    const existingSession = db.tableSessions?.[transferToken] || activeSourceSession || null;
    touchTableSession(db, {
      ...(existingSession || {}),
      restaurantId: existingSession?.restaurantId || source?.qrCode?.restaurantId || target?.qrCode?.restaurantId || body.restaurantId || "restaurant-demo",
      token: transferToken,
      tableId: existingSession?.tableId || source?.id || body.fromTableId,
      tableNumber: Number(existingSession?.tableNumber || source?.number || body.fromTableNumber || 0),
      activeTableId: target?.id || body.toTableId,
      activeTableNumber: Number(target?.number || body.toTableNumber || 0),
      openedAt: target?.openedAt || existingSession?.openedAt || new Date().toISOString(),
      customerId: target?.customerId || existingSession?.customerId || ""
    });
    db.tableSessions[transferToken].transferredAt = db.tableTransfers[transferToken].transferredAt;
    writeDb(db);
    return sendJson(res, 200, db.tableTransfers[transferToken]);
  }
  if (method === "POST" && path === "/api/tables") {
    const body = await readBody(req);
    const table = {
      id: `table-${Date.now()}`,
      number: Number(body.number || db.tables.length + 1),
      status: "available",
      qrToken: `mesa-${Date.now()}`,
      waiterId: body.waiterId || ""
    };
    db.tables.push(table);
    writeDb(db);
    return sendJson(res, 201, table);
  }
  if (method === "POST" && path.match(/^\/api\/tables\/[^/]+\/open$/)) {
    const tableId = path.split("/")[3];
    const table = db.tables.find(item => item.id === tableId || String(item.number) === tableId);
    if (table) table.status = "open";
    const note = pushNotification(db, "table_opened", `Mesa ${table?.number || tableId} aberta agora.`, { tableId });
    writeDb(db);
    return sendJson(res, 200, { table, notification: note });
  }

  if (method === "GET" && path === "/api/menu") {
    const menu = ensureMenuShape(db);
    writeDb(db);
    return sendJson(res, 200, menu);
  }
  if (method === "POST" && path === "/api/menu/uploads") {
    const body = await readBody(req);
    const match = String(body.dataUrl || "").match(/^data:([^;]+);base64,(.+)$/);
    if (!match) return sendJson(res, 400, { error: "Arquivo invalido." });
    const mime = match[1];
    const ext = mime.includes("video") ? ".mp4" : (mime.includes("png") ? ".png" : ".jpg");
    const fileName = `${Date.now()}-${sanitizeUploadName(body.name)}${ext}`;
    mkdirSync(uploadRoot, { recursive: true });
    writeFileSync(join(uploadRoot, fileName), Buffer.from(match[2], "base64"));
    return sendJson(res, 201, { url: `/uploads/${fileName}`, mime });
  }
  if (method === "POST" && path === "/api/menu/categories") {
    const body = await readBody(req);
    const menu = ensureMenuShape(db);
    const id = body.id || `category-${Date.now()}`;
    const category = { id, name: body.name || "Categoria", color: body.color || "#d7a84f", active: body.active !== false };
    const index = menu.categories.findIndex(item => item.id === id);
    if (index >= 0) menu.categories[index] = { ...menu.categories[index], ...category };
    else menu.categories.push(category);
    menu.categories = mergeMenuCategories(menu.categories);
    writeDb(db);
    return sendJson(res, 200, category);
  }
  if (method === "PUT" && path === "/api/menu/categories/order") {
    const body = await readBody(req);
    const menu = ensureMenuShape(db);
    const incoming = Array.isArray(body.categories) ? body.categories : [];
    const currentById = new Map(menu.categories.map(category => [String(category.id), category]));
    const ordered = incoming
      .filter(category => category?.id)
      .map(category => ({ ...(currentById.get(String(category.id)) || {}), ...category }));
    const incomingIds = new Set(ordered.map(category => String(category.id)));
    menu.categories = mergeMenuCategories([
      ...ordered,
      ...menu.categories.filter(category => !incomingIds.has(String(category.id)))
    ]);
    writeDb(db);
    return sendJson(res, 200, menu.categories);
  }
  if (method === "DELETE" && path.match(/^\/api\/menu\/categories\/[^/]+$/)) {
    const categoryId = decodeURIComponent(path.split("/").pop());
    const menu = ensureMenuShape(db);
    menu.categories = menu.categories.map(category => (
      String(category.id) === String(categoryId) ? { ...category, active: false } : category
    ));
    writeDb(db);
    return sendJson(res, 200, menu.categories);
  }
  if (method === "POST" && path === "/api/menu/items") {
    const body = await readBody(req);
    const item = normalizeMenuItemForStorage({ id: `item-${Date.now()}`, available: true, ...body });
    const menu = ensureMenuShape(db);
    menu.items.push(item);
    writeDb(db);
    return sendJson(res, 201, item);
  }
  if (method === "PUT" && path.match(/^\/api\/menu\/items\/[^/]+$/)) {
    const itemId = decodeURIComponent(path.split("/").pop());
    const body = await readBody(req);
    const menu = ensureMenuShape(db);
    const index = menu.items.findIndex(item => String(item.id) === String(itemId));
    const item = normalizeMenuItemForStorage({ ...(index >= 0 ? menu.items[index] : { id: itemId }), ...body, id: itemId }, index);
    if (index >= 0) menu.items[index] = item;
    else menu.items.push(item);
    writeDb(db);
    return sendJson(res, 200, item);
  }
  if (method === "DELETE" && path.match(/^\/api\/menu\/items\/[^/]+$/)) {
    const itemId = decodeURIComponent(path.split("/").pop());
    const menu = ensureMenuShape(db);
    menu.items = (menu.items || []).filter(item => String(item.id) !== String(itemId));
    writeDb(db);
    return sendJson(res, 200, { ok: true });
  }

  if (method === "GET" && path === "/api/orders") return sendJson(res, 200, db.orders);
  if (method === "POST" && path === "/api/orders") {
    const body = await readBody(req);
    const items = normalizeOrderItems(body.items || [], db);
    ensureMenuStockItemsForOrder(db, items);
    const stockCheck = validateMenuStockAvailability(db, items);
    if (!stockCheck.ok) {
      return sendJson(res, 409, {
        error: "Estoque insuficiente para este prato.",
        ...stockCheck
      });
    }
    const depletedItems = applyMenuStockDeduction(db, items);
    const totalUSD = items.reduce((sum, item) => sum + (Number(item.priceUSD || 0) * Number(item.qty || 1)), 0);
    const exchangePayload = await fetchLatestExchangeRates(db);
    const restaurantCurrency = getRestaurantCurrency(db);
    const orderCommandItems = buildCommandItems(items, restaurantCurrency, exchangePayload.rates || {}, db);
    const order = {
      id: `order-${Date.now()}`,
      status: "new",
      tableNumber: body.tableNumber || 12,
      customer: body.customer || null,
      language: body.language || "pt",
      items,
      commandItems: orderCommandItems,
      totalUSD,
      depletedItems,
      currencySnapshot: body.currencySnapshot || null,
      createdAt: new Date().toISOString()
    };
    db.orders.unshift(order);
    const table = updateAdminTableState(db, order.tableNumber, "order", {
      totalUSD: order.totalUSD,
      items: order.items,
      exchangeRates: exchangePayload.rates || {}
    });
    pushNotification(db, "new_order", `Mesa ${order.tableNumber} enviou novo pedido.`, {
      orderId: order.id,
      tableNumber: order.tableNumber,
      items: orderCommandItems,
      ...getTableWaiterPayload(table, db),
      source: "client"
    });
    writeDb(db);
    return sendJson(res, 201, order);
  }
  if (method === "POST" && path.match(/^\/api\/admin\/tables\/[^/]+\/orders\/ack$/)) {
    const tableNumber = Number(path.split("/")[4] || 0);
    const table = findAdminTable(db, tableNumber);
    if (!table) return sendJson(res, 404, { error: "Table not found" });
    table.status = "occupied";
    table.statusKey = "tableOccupied";
    table.hasAlert = false;
    table.hasOrderAlert = true;
    table.pendingOrderAlert = false;
    table.orderAcknowledgedAt = new Date().toISOString();
    const order = (db.orders || []).find(item => Number(item.tableNumber) === tableNumber && !["delivered", "cancelled"].includes(item.status));
    if (order) {
      order.status = "preparing";
      order.updatedAt = new Date().toISOString();
    }
    writeDb(db);
    return sendJson(res, 200, table);
  }
  if (method === "POST" && path.match(/^\/api\/admin\/tables\/[^/]+\/orders\/delivered$/)) {
    const tableNumber = Number(path.split("/")[4] || 0);
    const table = findAdminTable(db, tableNumber);
    if (!table) return sendJson(res, 404, { error: "Table not found" });
    table.hasOrderAlert = false;
    table.pendingOrderAlert = false;
    table.orderDeliveredAt = new Date().toISOString();
    (db.orders || []).forEach(order => {
      if (Number(order.tableNumber) === tableNumber && !["delivered", "cancelled"].includes(order.status)) {
        order.status = "delivered";
        order.updatedAt = new Date().toISOString();
      }
    });
    writeDb(db);
    return sendJson(res, 200, table);
  }
  if (method === "POST" && path.match(/^\/api\/admin\/tables\/[^/]+\/close-command$/)) {
    const tableNumber = Number(path.split("/")[4] || 0);
    const body = await readBody(req);
    const table = closeTableCommandByNumber(db, tableNumber, body || {});
    if (!table) return sendJson(res, 404, { error: "Mesa nao encontrada." });
    writeDb(db);
    return sendJson(res, 200, table);
  }
  if (method === "PATCH" && path.match(/^\/api\/orders\/[^/]+\/status$/)) {
    const orderId = path.split("/")[3];
    const body = await readBody(req);
    const order = db.orders.find(item => item.id === orderId);
    if (!order) return sendJson(res, 404, { error: "Order not found" });
    order.status = body.status || order.status;
    order.updatedAt = new Date().toISOString();
    writeDb(db);
    return sendJson(res, 200, order);
  }

  if (method === "POST" && path === "/api/waiter-calls") {
    const body = await readBody(req);
    const table = findAdminTable(db, body.tableNumber || 12);
    const source = body.source || "client";
    const tableNumber = body.tableNumber || table?.number || 12;
    const message = source === "manager"
      ? `O Gerente chamou você para assuntos referentes a mesa ${tableNumber}.`
      : `A mesa ${tableNumber} precisa de atendimento.`;
    const note = pushNotification(db, "waiter_call", message, {
      ...body,
      tableNumber,
      ...getTableWaiterPayload(table, db),
      source
    });
    writeDb(db);
    return sendJson(res, 201, note);
  }
  if (method === "POST" && path === "/api/bill-requests") {
    const body = await readBody(req);
    const exchangePayload = await fetchLatestExchangeRates(db);
    const table = updateAdminTableState(db, body.tableNumber || 12, "bill", {
      totalUSD: body.totalUSD,
      exchangeRates: exchangePayload.rates || {}
    });
    const note = pushNotification(db, "bill_request", `Mesa ${body.tableNumber || 12} solicitou a conta.`, {
      ...body,
      ...getTableWaiterPayload(table, db),
      source: "client"
    });
    writeDb(db);
    return sendJson(res, 201, note);
  }

  if (method === "GET" && path === "/api/notifications") {
    const since = url.searchParams.get("since") || "";
    const userId = url.searchParams.get("userId") || "";
    const profile = url.searchParams.get("profile") || "";
    const sinceTime = Date.parse(since || "");
    let notifications = db.notifications || [];
    if (Number.isFinite(sinceTime)) {
      notifications = notifications.filter(note => Date.parse(note.createdAt || "") > sinceTime);
    }
    if (profile === "waiter" && userId) {
      notifications = notifications.filter(note => {
        const payload = note.payload || {};
        if (payload.targetProfile === "admin" || isCounterWaiterTarget(payload)) return false;
        return payload.waiterId === userId || payload.targetUserId === userId;
      });
    } else if (profile === "admin") {
      notifications = notifications.filter(note => {
        const payload = note.payload || {};
        if (!["waiter_call", "new_order", "bill_request"].includes(note.type)) return true;
        if (isCounterWaiterTarget(payload)) return true;
        if (payload.targetProfile) return payload.targetProfile === "admin";
        return !payload.waiterId && !payload.targetUserId;
      });
    }
    return sendJson(res, 200, notifications);
  }
  if (method === "GET" && path === "/api/admin/customers") {
    const query = String(url.searchParams.get("q") || "").trim().toLowerCase();
    const customers = (db.customers || [])
      .filter(customer => customer.deleted !== true)
      .map(customer => publicCustomer(customer, db))
      .filter(customer => {
        if (!query) return true;
        return String(customer.name || "").toLowerCase().includes(query)
          || String(customer.phone || customer.whatsapp || "").toLowerCase().includes(query);
      })
      .sort((a, b) => String(b.createdAt || "").localeCompare(String(a.createdAt || "")));
    return sendJson(res, 200, customers);
  }

  if (method === "GET" && path === "/api/admin/closed-commands") {
    return sendJson(res, 200, db.closedCommands || []);
  }

  if (method === "PATCH" && path.match(/^\/api\/admin\/customers\/[^/]+$/)) {
    const customerId = decodeURIComponent(path.split("/")[4]);
    const body = await readBody(req);
    const customer = (db.customers || []).find(item => item.id === customerId && item.deleted !== true);
    if (!customer) return sendJson(res, 404, { error: "Cliente nao encontrado." });
    if (typeof body.active === "boolean") {
      customer.active = body.active;
      customer.statusChangedAt = new Date().toISOString();
    }
    if (body.phone !== undefined || body.whatsapp !== undefined) {
      const nextPhone = String(body.phone || body.whatsapp || "").trim();
      if (!nextPhone) return sendJson(res, 400, { error: "Informe o telefone do cliente." });
      const duplicatedPhone = (db.customers || []).some(item =>
        item.id !== customer.id &&
        item.deleted !== true &&
        String(item.restaurantId || "restaurant-demo") === String(customer.restaurantId || "restaurant-demo") &&
        String(item.phone || item.whatsapp || "") === nextPhone
      );
      if (duplicatedPhone) return sendJson(res, 409, { error: "Ja existe cadastro com este telefone." });
      customer.phone = nextPhone;
      customer.whatsapp = nextPhone;
    }
    if (body.password) {
      customer.passwordHash = hashCustomerPassword(body.password);
      customer.passwordResetAt = new Date().toISOString();
      customer.temporaryPasswordIssued = false;
    }
    if (body.resetPassword) {
      const temporaryPassword = String(body.temporaryPassword || Math.random().toString(36).slice(2, 10)).toUpperCase();
      customer.passwordHash = hashCustomerPassword(temporaryPassword);
      customer.passwordResetAt = new Date().toISOString();
      customer.temporaryPasswordIssued = true;
    }
    customer.updatedAt = new Date().toISOString();
    (db.tables || []).forEach(table => {
      if (String(table.customerId || "") !== String(customer.id || "")) return;
      const customerLink = {
        id: customer.id,
        name: customer.name || "Cliente",
        phone: customer.phone || customer.whatsapp || "",
        whatsapp: customer.whatsapp || customer.phone || ""
      };
      table.customer = customerLink.name;
      table.registeredCustomer = customerLink;
    });
    Object.values(db.tableSessions || {}).forEach(session => {
      if (String(session.customerId || "") !== String(customer.id || "")) return;
      session.customerName = customer.name || "Cliente";
      session.customerPhone = customer.phone || customer.whatsapp || "";
    });
    writeDb(db);
    return sendJson(res, 200, publicCustomer(customer, db));
  }

  if (method === "DELETE" && path.match(/^\/api\/admin\/customers\/[^/]+$/)) {
    const customerId = decodeURIComponent(path.split("/")[4]);
    const customer = (db.customers || []).find(item => item.id === customerId && item.deleted !== true);
    if (!customer) return sendJson(res, 404, { error: "Cliente nao encontrado." });
    customer.deleted = true;
    customer.deletedAt = new Date().toISOString();
    writeDb(db);
    return sendJson(res, 200, { ok: true });
  }

  if (method === "GET" && path.match(/^\/api\/admin\/customers\/[^/]+\/rewards$/)) {
    const customerId = decodeURIComponent(path.split("/")[4]);
    const customer = (db.customers || []).find(item => item.id === customerId && item.deleted !== true);
    if (!customer) return sendJson(res, 404, { error: "Cliente nao encontrado." });
    const rewards = (db.rewards || [])
      .filter(reward => reward.customerId === customerId)
      .sort((a, b) => Number(a.sequence || 0) - Number(b.sequence || 0));
    return sendJson(res, 200, rewards);
  }

  if (method === "GET" && path === "/api/customers") return sendJson(res, 200, (db.customers || []).filter(customer => customer.deleted !== true).map(customer => publicCustomer(customer, db)));
  if (method === "POST" && path === "/api/customers") {
    let customer;
    try {
      const body = await readBody(req);
      customer = upsertCustomer(db, body);
    } catch (error) {
      return sendJson(res, 400, { error: error.message || "Nao foi possivel cadastrar cliente." });
    }
    writeDb(db);
    return sendJson(res, 201, publicCustomer(customer, db));
  }

  if (method === "POST" && path === "/api/loyalty/stamps") {
    const body = await readBody(req);
    const customerId = body.customerId || "guest";
    const stamps = Math.max(0, Math.floor(Number(body.stamps || 0)));
    let customer = db.customers.find(item => item.id === customerId);
    if (!customer) {
      customer = { id: customerId, name: body.customerName || "Cliente", stamps: 0, rewards: [] };
      db.customers.push(customer);
    }
    customer.stamps = Number(customer.stamps || 0) + stamps;
    while (customer.stamps >= 10) {
      customer.stamps -= 10;
      const reward = {
        id: `reward-${Date.now()}-${Math.random().toString(16).slice(2)}`,
        customerId,
        status: "issued",
        createdAt: new Date().toISOString()
      };
      db.rewards.push(reward);
      customer.rewards.push(reward.id);
    }
    writeDb(db);
    return sendJson(res, 200, customer);
  }

  if (method === "GET" && path === "/api/rewards/redeemed") {
    const tickets = (db.rewards || [])
      .filter(reward => reward.status === "redeemed")
      .map(reward => String(reward.ticket || reward.id || "").toUpperCase())
      .filter(Boolean);
    return sendJson(res, 200, { tickets: Array.from(new Set(tickets)) });
  }

  if (method === "POST" && path.match(/^\/api\/admin\/rewards\/[^/]+\/redeem$/)) {
    const actor = getBackofficeActor(req, db);
    if (!actor) return sendJson(res, 403, { error: "Apenas usuários autenticados no backoffice podem resgatar prêmios." });
    try {
      const rewardId = decodeURIComponent(path.split("/")[4]);
      const reward = redeemRewardTicketByBackoffice(db, rewardId, actor);
      writeDb(db);
      return sendJson(res, 200, reward);
    } catch (error) {
      return sendJson(res, 400, { error: error.message || "QR Code de prêmio inválido." });
    }
  }

  if (method === "POST" && path.match(/^\/api\/rewards\/[^/]+\/redeem$/)) {
    const actor = getBackofficeActor(req, db);
    if (!actor) return sendJson(res, 403, { error: "Apenas usuários autenticados no backoffice podem resgatar prêmios." });
    const rewardId = decodeURIComponent(path.split("/")[3]);
    const reward = redeemRewardTicketByBackoffice(db, rewardId, actor);
    writeDb(db);
    return sendJson(res, 200, reward);
  }

  if (method === "GET" && path === "/api/admin/summary") {
    return sendJson(res, 200, {
      restaurant: db.restaurant,
      orders: db.orders.slice(0, 8),
      tables: db.tables,
      notifications: db.notifications.slice(0, 12),
      rewards: db.rewards
    });
  }

  if (method === "GET" && path === "/api/admin/users") {
    return sendJson(res, 200, (db.adminUsers || []).filter(user => user.deleted !== true).map(publicAdminUser));
  }

  if (method === "POST" && path === "/api/admin/users") {
    try {
      const body = await readBody(req);
      const user = registerAdminUser(db, body);
      writeDb(db);
      return sendJson(res, 201, publicAdminUser(user));
    } catch (error) {
      return sendJson(res, 400, { error: error.message || "Erro ao cadastrar usuario." });
    }
  }

  if (method === "POST" && path === "/api/admin/login") {
    const body = await readBody(req);
    const normalizedLogin = String(body.login || "").trim().toLowerCase();
    const rawLogin = String(body.login || "").trim();
    if (!body.countryCode) return sendJson(res, 400, { error: "Escolha o pais antes de entrar." });
    if (!normalizedLogin || !body.password) return sendJson(res, 400, { error: "Informe login e senha." });

    const user = (db.adminUsers || []).find(item =>
      item.deleted !== true &&
      (!body.profile || item.profile === body.profile) &&
      (item.email === normalizedLogin || item.whatsapp === rawLogin) &&
      item.password === body.password
    );

    if (!user) return sendJson(res, 401, { error: "Usuario ou senha invalidos." });
    if (user.profile === "waiter" && user.active === false) {
      return sendJson(res, 403, { error: "Acesso bloqueado. Procure o gerente." });
    }
    return sendJson(res, 200, { user: publicAdminUser(user), session: createAdminSession(user, { countryCode: body.countryCode }) });
  }

  if (method === "PATCH" && path.match(/^\/api\/admin\/users\/[^/]+$/)) {
    const userId = decodeURIComponent(path.split("/")[4]);
    const body = await readBody(req);
    db.adminUsers ||= [];
    const index = db.adminUsers.findIndex(user => user.id === userId && user.deleted !== true);
    if (index < 0) return sendJson(res, 404, { error: "Usuario nao encontrado." });

    const nextWhatsapp = String(body.whatsapp || db.adminUsers[index].whatsapp).trim();
    const nextEmail = String(body.email || db.adminUsers[index].email || "").trim().toLowerCase();
    if (db.adminUsers.some(user => user.id !== userId && user.deleted !== true && user.whatsapp === nextWhatsapp)) {
      return sendJson(res, 400, { error: "Este telefone ja esta em outro cadastro." });
    }
    if (nextEmail && db.adminUsers.some(user => user.id !== userId && user.deleted !== true && user.email === nextEmail)) {
      return sendJson(res, 400, { error: "Este e-mail ja esta em outro cadastro." });
    }
    if (body.password || body.confirmPassword) {
      if (body.password !== body.confirmPassword) return sendJson(res, 400, { error: "As senhas nao conferem." });
      if (!validatePassword(body.password)) return sendJson(res, 400, { error: "A senha precisa ter 8 caracteres, uma maiuscula e um numero." });
    }

    db.adminUsers[index] = {
      ...db.adminUsers[index],
      whatsapp: nextWhatsapp,
      email: nextEmail,
      address: String(body.address || "").trim(),
      password: body.password || db.adminUsers[index].password,
      active: typeof body.active === "boolean" ? body.active : db.adminUsers[index].active,
      updatedAt: new Date().toISOString()
    };
    writeDb(db);
    return sendJson(res, 200, publicAdminUser(db.adminUsers[index]));
  }

  if (method === "DELETE" && path.match(/^\/api\/admin\/users\/[^/]+$/)) {
    const userId = decodeURIComponent(path.split("/")[4]);
    db.adminUsers ||= [];
    const index = db.adminUsers.findIndex(user => user.id === userId);
    if (index < 0) return sendJson(res, 404, { error: "Usuario nao encontrado." });
    db.adminUsers.splice(index, 1);
    writeDb(db);
    return sendJson(res, 200, { ok: true });
  }

  return sendJson(res, 404, { error: "Endpoint not found" });
}

async function requestHandler(req, res) {
  const context = createRequestContext(req);
  try {
    const url = new URL(req.url || "/", `${httpsOptions ? "https" : "http"}://${req.headers.host || "localhost"}`);
    return routeRequest(req, res, url, context);
  } catch (error) {
    logger.error("request_unhandled_error", { ...context, error });
    if (!res.headersSent) {
      res.writeHead(500, { "Content-Type": "application/json; charset=utf-8" });
      res.end(JSON.stringify({ error: "Internal server error", requestId: context.requestId }));
    } else {
      res.end();
    }
  }
}

async function routeRequest(req, res, url, context) {
  if (url.pathname.startsWith("/api/")) return handleApi(req, res, url);

  const safePath = url.pathname === "/"
    ? "/index.html"
    : ["/admin", "/admin/", "/admin.html", "/bo", "/bo/", "/backoffice", "/backoffice/"].includes(url.pathname)
      ? "/admin.html"
      : decodeURIComponent(url.pathname);
  const isUpload = safePath.startsWith("/uploads/");
  let filePath = resolve(join(isUpload ? uploadRoot : root, isUpload ? safePath.replace(/^\/uploads\//, "") : safePath));

  if (!filePath.startsWith(isUpload ? uploadRoot : root)) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }

  if (!existsSync(filePath) || statSync(filePath).isDirectory()) {
    if (isUpload) {
      res.writeHead(404);
      res.end("Not found");
      return;
    }
    if (extname(safePath)) {
      res.writeHead(404);
      res.end("Not found");
      return;
    }
    filePath = join(root, "index.html");
  }

  const fileStat = statSync(filePath);
  const extension = extname(filePath).toLowerCase();
  const isVersionedAsset = safePath.startsWith("/assets/");
  const isCacheableMedia = safePath.startsWith("/intro/") || safePath.startsWith("/uploads/");
  const isVideoAsset = [".mp4", ".m4v", ".mov", ".webm"].includes(extension);
  const responseHeaders = {
    "Content-Type": types[extension] || "application/octet-stream",
    "Connection": "close",
    "Cache-Control": isVersionedAsset || isCacheableMedia
      ? "public, max-age=31536000, immutable"
      : "no-store, no-cache, must-revalidate, max-age=0"
  };
  if (!isVersionedAsset && !isCacheableMedia) {
    responseHeaders["Pragma"] = "no-cache";
    responseHeaders["Expires"] = "0";
  }
  if (isVideoAsset) {
    responseHeaders["Accept-Ranges"] = "bytes";
  }

  const range = isVideoAsset ? req.headers.range : "";
  if (range) {
    const match = String(range).match(/^bytes=(\d*)-(\d*)$/);
    if (!match) {
      res.writeHead(416, {
        ...responseHeaders,
        "Content-Range": `bytes */${fileStat.size}`
      });
      res.end();
      return;
    }

    let start = match[1] ? Number(match[1]) : 0;
    let end = match[2] ? Number(match[2]) : fileStat.size - 1;
    if (!match[1] && match[2]) {
      const suffixLength = Number(match[2]);
      start = Math.max(fileStat.size - suffixLength, 0);
      end = fileStat.size - 1;
    }

    if (!Number.isFinite(start) || !Number.isFinite(end) || start < 0 || end < start || start >= fileStat.size) {
      res.writeHead(416, {
        ...responseHeaders,
        "Content-Range": `bytes */${fileStat.size}`
      });
      res.end();
      return;
    }

    end = Math.min(end, fileStat.size - 1);
    res.writeHead(206, {
      ...responseHeaders,
      "Content-Length": end - start + 1,
      "Content-Range": `bytes ${start}-${end}/${fileStat.size}`
    });
    if (req.method === "HEAD") {
      res.end();
      return;
    }
    const stream = createReadStream(filePath, { start, end });
    stream.on("error", error => {
      logger.error("video_stream_failed", { ...context, action: "static_video_stream", filePath, error });
      if (!res.headersSent) res.writeHead(500);
      res.end();
    });
    res.on("close", () => stream.destroy());
    stream.pipe(res);
    return;
  }

  res.writeHead(200, {
    ...responseHeaders,
    "Content-Length": fileStat.size
  });
  if (req.method === "HEAD") {
    res.end();
    return;
  }
  const stream = createReadStream(filePath);
  stream.on("error", error => {
    logger.error("static_stream_failed", { ...context, action: "static_stream", filePath, error });
    if (!res.headersSent) res.writeHead(500);
    res.end();
  });
  res.on("close", () => stream.destroy());
  stream.pipe(res);
}

const serverProtocol = httpsOptions ? "https" : "http";
const appServer = httpsOptions ? https.createServer(httpsOptions, requestHandler) : http.createServer(requestHandler);
appServer.keepAliveTimeout = 1000;
appServer.headersTimeout = 5000;
appServer.requestTimeout = 30000;

appServer.listen(port, "0.0.0.0", () => {
  logger.info("server_started", { action: "server_start", url: `${serverProtocol}://localhost:${port}`, apiHealth: `${serverProtocol}://localhost:${port}/api/health` });
});
