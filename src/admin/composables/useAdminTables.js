import { computed, ref } from "vue";
import { readWaiterUsers } from "../services/adminAuthService.js";

const STORAGE_KEY = "esfera.admin.tables";
const RESTAURANT_ID = "restaurant-demo";
export const COUNTER_WAITER_ID = "admin-counter";
export const COUNTER_WAITER_NAME = "Balcão";

const defaultTables = [
  { id: "t1", number: 1, status: "free", statusKey: "tableFree", waiter: "João", bill: "US$ 0.00", hasAlert: false },
  { id: "t2", number: 2, status: "occupied", statusKey: "tableOccupied", waiter: "Fernanda", bill: "US$ 48.00", hasAlert: false, hasOrderAlert: true },
  { id: "t3", number: 3, status: "free", statusKey: "tableFree", waiter: "João", bill: "US$ 0.00", hasAlert: false },
  { id: "t4", number: 4, status: "occupied", statusKey: "tableOccupied", waiter: "Fernanda", bill: "US$ 74.00", hasAlert: false },
  { id: "t5", number: 5, status: "bill", statusKey: "tableBill", waiter: "João", bill: "US$ 91.00", hasAlert: true },
  { id: "t6", number: 6, status: "free", statusKey: "tableFree", waiter: "Fernanda", bill: "US$ 0.00", hasAlert: false },
  { id: "t7", number: 7, status: "bill", statusKey: "tableBill", waiter: "João", bill: "US$ 63.00", hasAlert: true },
  { id: "t8", number: 8, status: "occupied", statusKey: "tableOccupied", waiter: "Fernanda", bill: "US$ 52.00", hasAlert: false, hasOrderAlert: true },
  { id: "t9", number: 9, status: "free", statusKey: "tableFree", waiter: "João", bill: "US$ 0.00", hasAlert: false },
  { id: "t10", number: 10, status: "occupied", statusKey: "tableOccupied", waiter: "Fernanda", bill: "US$ 108.00", hasAlert: false },
  { id: "t11", number: 11, status: "bill", statusKey: "tableBill", waiter: "João", bill: "US$ 39.00", hasAlert: true },
  { id: "t12", number: 12, status: "free", statusKey: "tableFree", waiter: "Fernanda", bill: "US$ 0.00", hasAlert: false },
  { id: "t13", number: 13, status: "occupied", statusKey: "tableOccupied", waiter: "João", bill: "US$ 86.00", hasAlert: false, hasOrderAlert: true },
  { id: "t14", number: 14, status: "free", statusKey: "tableFree", waiter: "Fernanda", bill: "US$ 0.00", hasAlert: false },
  { id: "t15", number: 15, status: "occupied", statusKey: "tableOccupied", waiter: "João", bill: "US$ 31.00", hasAlert: false },
  { id: "t16", number: 16, status: "bill", statusKey: "tableBill", waiter: "Fernanda", bill: "US$ 119.00", hasAlert: true },
  { id: "t17", number: 17, status: "free", statusKey: "tableFree", waiter: "João", bill: "US$ 0.00", hasAlert: false },
  { id: "t18", number: 18, status: "occupied", statusKey: "tableOccupied", waiter: "Fernanda", bill: "US$ 64.00", hasAlert: false, hasOrderAlert: true },
  { id: "t19", number: 19, status: "bill", statusKey: "tableBill", waiter: "João", bill: "US$ 44.00", hasAlert: true },
  { id: "t20", number: 20, status: "free", statusKey: "tableFree", waiter: "Fernanda", bill: "US$ 0.00", hasAlert: false }
];

export const mockWaiters = [
  { id: "waiter-joao", name: "João", gender: "male" },
  { id: "waiter-fernanda", name: "Fernanda", gender: "female" },
  { id: "waiter-lucas", name: "Lucas", gender: "male" },
  { id: "waiter-mariana", name: "Mariana", gender: "female" },
  { id: "waiter-rafael", name: "Rafael", gender: "male" },
  { id: "waiter-bianca", name: "Bianca", gender: "female" }
];

const tables = ref(readTables());
void hydrateTablesFromApi();

if (typeof window !== "undefined" && !window.__esferaAdminTablesStorageListener) {
  window.__esferaAdminTablesStorageListener = true;
  window.addEventListener("storage", event => {
    if (event.key === STORAGE_KEY) {
      tables.value = readTables();
    }
  });
}

export function useAdminTables() {
  const activeTables = computed(() => sortTables(tables.value.filter(table => table.active !== false)));
  const waiters = getWaiterDirectory();

  function createTable(payload) {
    const number = normalizeTableNumber(payload.number);
    assertUniqueNumber(number);
    const waiter = resolveWaiter(payload.waiterId, payload.waiterName);
    const state = resolveTableState(payload.status);
    const id = `table-${Date.now()}-${Math.random().toString(16).slice(2)}`;
    const table = {
      id,
      number,
      status: state.status,
      statusKey: statusKeyFor(state.status),
      waiterId: waiter?.id || null,
      waiter: waiter?.name || "",
      bill: "US$ 0.00",
      hasAlert: state.hasAlert,
      hasOrderAlert: state.hasOrderAlert,
      pendingOrderAlert: state.pendingOrderAlert,
      qrCode: normalizeTableQRCode(payload.qrCode, number, id),
      active: true
    };
    tables.value = sortTables([...tables.value, table]);
    persistTables();
    return table;
  }

  function updateTable(tableId, payload) {
    const current = tables.value.find(table => table.id === tableId);
    if (!current) return null;
    const number = normalizeTableNumber(payload.number ?? current.number);
    assertUniqueNumber(number, tableId);
    const waiter = resolveWaiter(payload.waiterId, payload.waiterName);
    const state = resolveTableState(payload.status ?? current.status);
    const inactiveStatus = state.status === "free" || state.status === "reserved";
    Object.assign(current, {
      number,
      status: state.status,
      statusKey: statusKeyFor(state.status),
      waiterId: waiter?.id || null,
      waiter: waiter?.name || "",
      bill: inactiveStatus ? "US$ 0.00" : current.bill,
      hasAlert: state.hasAlert,
      hasOrderAlert: state.hasOrderAlert,
      pendingOrderAlert: state.pendingOrderAlert,
      qrCode: normalizeTableQRCode(current.qrCode, number, current.id)
    });
    tables.value = sortTables([...tables.value]);
    persistTables();
    return current;
  }

  function deleteTable(tableId) {
    tables.value = tables.value.map(table => table.id === tableId ? { ...table, active: false } : table);
    persistTables();
  }

  function saveTables(nextTables) {
    tables.value = sortTables(nextTables);
    persistTables();
  }

  return {
    tables,
    activeTables,
    waiters,
    createTable,
    updateTable,
    deleteTable,
    saveTables,
    refreshTablesFromApi,
    paginateTables,
    generateTableQRCode
  };
}

export function paginateTables(list, pageSize = 12, fillPlaceholders = true) {
  const sorted = sortTables(list);
  if (!sorted.length) return [];
  const pages = [];
  for (let index = 0; index < sorted.length; index += pageSize) {
    const page = sorted.slice(index, index + pageSize);
    if (fillPlaceholders) {
      while (page.length < pageSize) {
        page.push({ id: `placeholder-${index}-${page.length}`, placeholder: true });
      }
    }
    pages.push(page);
  }
  return pages;
}

function readTables() {
  try {
    const saved = JSON.parse(readStorage(STORAGE_KEY) || "null");
    if (Array.isArray(saved)) {
      const normalized = saved
        .map(table => {
          try {
            return normalizeTable(table);
          } catch {
            return null;
          }
        })
        .filter(Boolean);
      if (normalized.length) return sortTables(normalized);
    }
  } catch {}
  const seeded = defaultTables.map(table => normalizeTable({
    ...table,
    waiterId: resolveWaiter(null, table.waiter)?.id || null,
    qrCode: generateTableQRCode(table.number),
    active: true
  }));
  writeStorage(STORAGE_KEY, JSON.stringify(seeded));
  return seeded;
}

function persistTables() {
  const normalizedTables = tables.value.map(normalizeTable);
  writeStorage(STORAGE_KEY, JSON.stringify(normalizedTables));
  syncTablesToApi(normalizedTables);
}

async function refreshTablesFromApi() {
  return hydrateTablesFromApi(false);
}

async function hydrateTablesFromApi(syncLocalWhenEmpty = true) {
  try {
    const response = await fetch("/api/admin/table-state", { cache: "no-store" });
    if (!response.ok) throw new Error(`Table state ${response.status}`);
    const remoteTables = await response.json();
    if (Array.isArray(remoteTables) && remoteTables.length) {
      const normalizedTables = sortTables(remoteTables.map(normalizeTable));
      tables.value = normalizedTables;
      writeStorage(STORAGE_KEY, JSON.stringify(normalizedTables));
      return normalizedTables;
    }
  } catch {}

  if (syncLocalWhenEmpty) {
    const normalizedTables = tables.value.map(normalizeTable);
    syncTablesToApi(normalizedTables);
    return normalizedTables;
  }

  return tables.value;
}

function syncTablesToApi(nextTables) {
  try {
    fetch("/api/admin/table-state", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ tables: nextTables })
    }).catch(() => {});
  } catch {}
}

function readStorage(key) {
  try {
    return window?.localStorage?.getItem(key) || "";
  } catch {
    return "";
  }
}

function writeStorage(key, value) {
  try {
    window?.localStorage?.setItem(key, value);
  } catch {}
}

function sortTables(list) {
  return [...list].sort((a, b) => Number(a.number || 0) - Number(b.number || 0));
}

function normalizeTable(table) {
  const number = normalizeTableNumber(table.number);
  return {
    ...table,
    id: table.id || `table-${number}`,
    number,
    status: table.status || "free",
    statusKey: table.statusKey || statusKeyFor(table.status || "free"),
    waiterId: table.waiterId || resolveWaiter(null, table.waiter)?.id || null,
    waiter: normalizeName(table.waiter || ""),
    bill: table.bill || "US$ 0.00",
    hasAlert: Boolean(table.hasAlert),
    hasOrderAlert: Boolean(table.hasOrderAlert),
    pendingOrderAlert: Boolean(table.pendingOrderAlert),
    qrCode: normalizeTableQRCode(table.qrCode, number, table.id || `table-${number}`),
    active: table.active !== false
  };
}

function normalizeTableNumber(value) {
  const number = Number(value);
  if (!Number.isInteger(number) || number <= 0) throw new Error("Número da mesa inválido.");
  return number;
}

function normalizeStatus(value) {
  const status = String(value || "free");
  return ["free", "reserved", "occupied", "bill", "order", "cleaning"].includes(status) ? status : "free";
}

function resolveTableState(value) {
  const status = normalizeStatus(value);
  if (status === "order") {
    return { status: "occupied", hasAlert: false, hasOrderAlert: true, pendingOrderAlert: false };
  }
  if (status === "bill") {
    return { status: "bill", hasAlert: true, hasOrderAlert: false, pendingOrderAlert: false };
  }
  if (status === "cleaning") {
    return { status: "cleaning", hasAlert: false, hasOrderAlert: false, pendingOrderAlert: false };
  }
  return {
    status,
    hasAlert: false,
    hasOrderAlert: false,
    pendingOrderAlert: false
  };
}

function statusKeyFor(status) {
  return {
    free: "tableFree",
    reserved: "tableReserved",
    occupied: "tableOccupied",
    bill: "tableBill",
    cleaning: "tableCleaning"
  }[normalizeStatus(status)];
}

function assertUniqueNumber(number, ignoredId = "") {
  const exists = tables.value.some(table => table.active !== false && table.id !== ignoredId && Number(table.number) === number);
  if (exists) throw new Error("Já existe uma mesa com esse número.");
}

function resolveWaiter(waiterId, waiterName) {
  const waiters = getWaiterDirectory();
  if (!waiterId && !waiterName) return null;
  if (String(waiterId || "") === COUNTER_WAITER_ID || normalizeSearch(waiterName) === normalizeSearch(COUNTER_WAITER_NAME)) {
    return { id: COUNTER_WAITER_ID, name: COUNTER_WAITER_NAME, fixed: true };
  }
  return waiters.find(waiter => waiter.id === waiterId)
    || waiters.find(waiter => normalizeSearch(waiter.name) === normalizeSearch(waiterName))
    || (waiterName ? { id: null, name: normalizeName(waiterName) } : null);
}

function getWaiterDirectory() {
  const registered = readWaiterUsers().filter(waiter => waiter.active !== false);
  const source = registered.length ? registered : mockWaiters;
  const hasCounter = source.some(waiter => String(waiter.id || "") === COUNTER_WAITER_ID);
  return hasCounter ? source : [{ id: COUNTER_WAITER_ID, name: COUNTER_WAITER_NAME, fixed: true }, ...source];
}

function normalizeName(name) {
  const value = String(name || "");
  if (normalizeSearch(value) === "balcao" || value === COUNTER_WAITER_NAME) return COUNTER_WAITER_NAME;
  const mojibakeJoao = ["J", "o", "\u00c3", "\u00a3", "o"].join("");
  if (value === "Joao" || value === mojibakeJoao) return "João";
  return value;
}

function normalizeSearch(value) {
  return String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

function normalizeTableQRCode(qrCode, tableNumber, tableId) {
  const normalizedTableId = tableId || qrCode?.tableId || `table-${tableNumber}`;
  const token = qrCode?.token || createTableToken();
  const currentUrl = buildTableQrUrl({
    restaurantId: qrCode?.restaurantId || RESTAURANT_ID,
    tableId: qrCode?.tableId || normalizedTableId,
    tableNumber,
    token
  });
  return {
    restaurantId: qrCode?.restaurantId || RESTAURANT_ID,
    tableId: qrCode?.tableId || normalizedTableId,
    tableNumber,
    token,
    url: currentUrl,
    payload: qrCode?.payload || buildTableQrPayload({
      restaurantId: qrCode?.restaurantId || RESTAURANT_ID,
      tableId: qrCode?.tableId || normalizedTableId,
      tableNumber,
      token
    })
  };
}

function generateTableQRCode(tableNumber, tableId = "") {
  const token = createTableToken();
  const normalizedTableId = tableId || `table-${tableNumber}`;
  return {
    restaurantId: RESTAURANT_ID,
    tableId: normalizedTableId,
    tableNumber,
    token,
    url: buildTableQrUrl({ restaurantId: RESTAURANT_ID, tableId: normalizedTableId, tableNumber, token }),
    payload: buildTableQrPayload({ restaurantId: RESTAURANT_ID, tableId: normalizedTableId, tableNumber, token })
  };
}

function createTableToken() {
  if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID();
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
}

function buildTableQrPayload({ restaurantId, tableId, tableNumber, token }) {
  return JSON.stringify({
    type: "table",
    restaurantId,
    tableId,
    tableNumber,
    token
  });
}

function buildTableQrUrl({ restaurantId, tableId, tableNumber, token }) {
  const origin = getAppOrigin();
  const url = new URL("/", origin);
  url.searchParams.set("tableQr", "1");
  url.searchParams.set("restaurantId", restaurantId);
  url.searchParams.set("tableId", tableId);
  url.searchParams.set("tableNumber", String(tableNumber));
  url.searchParams.set("tableToken", token);
  return url.toString();
}

function getAppOrigin() {
  try {
    return window?.location?.origin || "https://esfera.local";
  } catch {
    return "https://esfera.local";
  }
}
