const CLOSED_COMMANDS_KEY = "esfera.admin.closedCommands";

function readJson(key, fallback) {
  try {
    return JSON.parse(readStorage(key) || "null") || fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  writeStorage(key, JSON.stringify(value));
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

export function readClosedCommandRecords() {
  return readJson(CLOSED_COMMANDS_KEY, []);
}

export function saveClosedCommandRecord(record) {
  const records = readClosedCommandRecords();
  const nextRecord = {
    id: `cmd-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    closedAt: new Date().toISOString(),
    ...record
  };
  writeJson(CLOSED_COMMANDS_KEY, [nextRecord, ...records]);
  return nextRecord;
}
