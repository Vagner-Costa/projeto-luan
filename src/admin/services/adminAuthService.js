const adminSessionKey = "esfera_admin_session";
const adminUsersKey = "esfera_admin_users";

async function requestAdminApi(path, options = {}) {
  const response = await fetch(path, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {})
    }
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(payload.error || "Erro de conexao com o servidor.");
  return payload;
}

function readJson(key, fallback) {
  try {
    return JSON.parse(readStorage("local", key) || "null") || fallback;
  } catch {
    return fallback;
  }
}

function saveJson(key, value) {
  writeStorage("local", key, JSON.stringify(value));
}

function readStorage(type, key) {
  try {
    const storage = type === "session" ? window?.sessionStorage : window?.localStorage;
    return storage?.getItem(key) || "";
  } catch {
    return "";
  }
}

function writeStorage(type, key, value) {
  try {
    const storage = type === "session" ? window?.sessionStorage : window?.localStorage;
    storage?.setItem(key, value);
  } catch {}
}

function removeStorage(type, key) {
  try {
    const storage = type === "session" ? window?.sessionStorage : window?.localStorage;
    storage?.removeItem(key);
  } catch {}
}

export function validatePassword(password) {
  const value = String(password || "");
  return value.length >= 8 && /[A-Z]/.test(value) && /\d/.test(value);
}

export function readAdminUsers() {
  return readJson(adminUsersKey, []);
}

export function readAdminUser(userId) {
  return readAdminUsers().find(user => user.id === userId) || null;
}

export function readWaiterUsers() {
  return readAdminUsers()
    .filter(user => user.profile === "waiter" && user.deleted !== true)
    .map(user => ({
      id: user.id,
      name: user.name,
      gender: user.gender || inferGenderFromName(user.name),
      cpf: user.cpf || "",
      birthDate: user.birthDate || "",
      whatsapp: user.whatsapp || "",
      address: user.address || "",
      email: user.email || "",
      active: user.active !== false
    }));
}

export async function syncAdminUsersFromApi() {
  const users = await requestAdminApi("/api/admin/users");
  saveJson(adminUsersKey, users);
  return users;
}

export function registerAdminUser(payload) {
  const users = readAdminUsers();
  const email = String(payload.email || "").trim().toLowerCase();
  const whatsapp = String(payload.whatsapp || "").trim();

  if (!payload.countryCode) throw new Error("Escolha o país do restaurante antes de cadastrar.");
  if (!payload.name || !whatsapp) throw new Error("Preencha nome e telefone.");
  if (payload.password !== payload.confirmPassword) throw new Error("As senhas não conferem.");
  if (!validatePassword(payload.password)) throw new Error("A senha precisa ter 8 caracteres, uma maiúscula e um número.");
  if (users.some(user => (email && user.email === email) || user.whatsapp === whatsapp)) {
    throw new Error("Já existe cadastro com este telefone.");
  }

  const user = {
    id: `admin-${Date.now()}`,
    profile: payload.profile === "waiter" ? "waiter" : "admin",
    name: payload.name.trim(),
    whatsapp,
    email,
    password: payload.password,
    cpf: payload.cpf?.trim() || "",
    birthDate: payload.birthDate || "",
    address: payload.address?.trim() || "",
    gender: payload.gender || inferGenderFromName(payload.name),
    countryCode: payload.countryCode,
    language: payload.language,
    currency: payload.currency,
    restaurantName: payload.restaurantName?.trim() || "Restaurante",
    active: payload.active !== false,
    deleted: false,
    createdAt: new Date().toISOString()
  };

  users.push(user);
  saveJson(adminUsersKey, users);
  return user;
}

export async function registerAdminUserAsync(payload) {
  try {
    const user = await requestAdminApi("/api/admin/users", {
      method: "POST",
      body: JSON.stringify(payload)
    });
    const users = readAdminUsers().filter(item => item.id !== user.id);
    users.push(user);
    saveJson(adminUsersKey, users);
    return user;
  } catch (error) {
    if (error.message === "Failed to fetch") return registerAdminUser(payload);
    throw error;
  }
}

export function registerWaiterUser(payload) {
  return registerAdminUser({
    ...payload,
    profile: "waiter",
    confirmPassword: payload.confirmPassword || payload.password,
    restaurantName: payload.restaurantName || "Restaurante"
  });
}

export async function registerWaiterUserAsync(payload) {
  return registerAdminUserAsync({
    ...payload,
    profile: "waiter",
    confirmPassword: payload.confirmPassword || payload.password,
    restaurantName: payload.restaurantName || "Restaurante"
  });
}

export function updateWaiterUser(userId, payload) {
  const users = readAdminUsers();
  const index = users.findIndex(user => user.id === userId && user.profile === "waiter" && user.deleted !== true);
  if (index < 0) throw new Error("Garçom não encontrado.");

  const nextWhatsapp = String(payload.whatsapp || users[index].whatsapp).trim();
  const nextEmail = String(payload.email || users[index].email || "").trim().toLowerCase();
  if (users.some(user => user.id !== userId && user.deleted !== true && user.whatsapp === nextWhatsapp)) {
    throw new Error("Este Telefone já está em outro cadastro.");
  }
  if (nextEmail && users.some(user => user.id !== userId && user.deleted !== true && user.email === nextEmail)) {
    throw new Error("Este e-mail já está em outro cadastro.");
  }
  if (payload.password || payload.confirmPassword) {
    if (payload.password !== payload.confirmPassword) throw new Error("As senhas não conferem.");
    if (!validatePassword(payload.password)) throw new Error("A senha precisa ter 8 caracteres, uma maiúscula e um número.");
  }

  users[index] = {
    ...users[index],
    whatsapp: nextWhatsapp,
    email: nextEmail,
    address: payload.address?.trim() || "",
    password: payload.password || users[index].password,
    updatedAt: new Date().toISOString()
  };
  saveJson(adminUsersKey, users);
  return users[index];
}

export async function updateWaiterUserAsync(userId, payload) {
  try {
    const user = await requestAdminApi(`/api/admin/users/${encodeURIComponent(userId)}`, {
      method: "PATCH",
      body: JSON.stringify(payload)
    });
    const users = readAdminUsers();
    const index = users.findIndex(item => item.id === userId);
    if (index >= 0) users[index] = { ...users[index], ...user };
    else users.push(user);
    saveJson(adminUsersKey, users);
    return user;
  } catch (error) {
    if (error.message === "Failed to fetch") return updateWaiterUser(userId, payload);
    throw error;
  }
}

export function setWaiterAccess(userId, active) {
  const users = readAdminUsers();
  const index = users.findIndex(user => user.id === userId && user.profile === "waiter" && user.deleted !== true);
  if (index < 0) throw new Error("Garçom não encontrado.");
  users[index] = {
    ...users[index],
    active: Boolean(active),
    accessChangedAt: new Date().toISOString()
  };
  saveJson(adminUsersKey, users);
  return users[index];
}

export async function setWaiterAccessAsync(userId, active) {
  try {
    const user = await requestAdminApi(`/api/admin/users/${encodeURIComponent(userId)}`, {
      method: "PATCH",
      body: JSON.stringify({ active })
    });
    const users = readAdminUsers();
    const index = users.findIndex(item => item.id === userId);
    if (index >= 0) users[index] = { ...users[index], ...user };
    saveJson(adminUsersKey, users);
    return user;
  } catch (error) {
    if (error.message === "Failed to fetch") return setWaiterAccess(userId, active);
    throw error;
  }
}

export function deleteWaiterUser(userId) {
  const users = readAdminUsers();
  const index = users.findIndex(user => user.id === userId && user.profile === "waiter");
  if (index < 0) throw new Error("Garçom não encontrado.");
  users.splice(index, 1);
  saveJson(adminUsersKey, users);
  return true;
}

export async function deleteWaiterUserAsync(userId) {
  try {
    await requestAdminApi(`/api/admin/users/${encodeURIComponent(userId)}`, { method: "DELETE" });
    const users = readAdminUsers().filter(user => user.id !== userId);
    saveJson(adminUsersKey, users);
    return true;
  } catch (error) {
    if (error.message === "Failed to fetch") return deleteWaiterUser(userId);
    throw error;
  }
}

export function loginAdminUser({ login, password, profile = "", countryCode }) {
  const normalizedLogin = String(login || "").trim().toLowerCase();
  if (!countryCode) throw new Error("Escolha o país antes de entrar.");
  if (!normalizedLogin || !password) throw new Error("Informe login e senha.");

  const user = readAdminUsers().find(item =>
    (!profile || item.profile === profile) &&
    (item.email === normalizedLogin || item.whatsapp === String(login || "").trim()) &&
    item.password === password
  );

  if (!user) throw new Error("Usuário ou senha inválidos.");

  if (user.profile === "waiter" && user.active === false) {
    throw new Error("Acesso bloqueado. Procure o gerente.");
  }

  return createAdminSession(user, { countryCode });
}

export async function loginAdminUserAsync({ login, password, profile = "", countryCode }) {
  try {
    const payload = await requestAdminApi("/api/admin/login", {
      method: "POST",
      body: JSON.stringify({ login, password, profile, countryCode })
    });
    if (payload.user) {
      const users = readAdminUsers().filter(user => user.id !== payload.user.id);
      users.push(payload.user);
      saveJson(adminUsersKey, users);
    }
    return payload.session;
  } catch (error) {
    if (error.message === "Failed to fetch") return loginAdminUser({ login, password, profile, countryCode });
    throw error;
  }
}

export function findOrRegisterAdminUser(payload) {
  const whatsapp = String(payload.whatsapp || "").trim();
  const existing = readAdminUsers().find(user => user.whatsapp === whatsapp);
  if (existing) {
    if (existing.password !== payload.password) throw new Error("Senha inválida para este telefone.");
    return existing;
  }
  return registerAdminUser({
    ...payload,
    email: payload.email || `${whatsapp.replace(/\D/g, "") || Date.now()}@local.esfera`,
    restaurantName: payload.restaurantName || "Restaurante"
  });
}

export function updateAdminProfile(userId, payload) {
  const users = readAdminUsers();
  const index = users.findIndex(user => user.id === userId);
  if (index < 0) throw new Error("Usuário não encontrado.");

  const nextWhatsapp = String(payload.whatsapp || users[index].whatsapp).trim();
  if (users.some(user => user.id !== userId && user.whatsapp === nextWhatsapp)) {
    throw new Error("Este Telefone já está em outro cadastro.");
  }

  users[index] = {
    ...users[index],
    name: payload.name?.trim() || users[index].name,
    whatsapp: nextWhatsapp,
    countryCode: payload.countryCode || users[index].countryCode,
    language: payload.language || users[index].language,
    currency: payload.currency || users[index].currency,
    updatedAt: new Date().toISOString()
  };
  saveJson(adminUsersKey, users);
  return users[index];
}

export function changeAdminPassword(userId, currentPassword, nextPassword, confirmPassword) {
  const users = readAdminUsers();
  const index = users.findIndex(user => user.id === userId);
  if (index < 0) throw new Error("Usuário não encontrado.");
  if (users[index].password !== currentPassword) throw new Error("Senha atual incorreta.");
  if (nextPassword !== confirmPassword) throw new Error("As senhas não conferem.");
  if (!validatePassword(nextPassword)) throw new Error("A nova senha precisa ter 8 caracteres, uma maiúscula e um número.");
  users[index].password = nextPassword;
  users[index].passwordChangedAt = new Date().toISOString();
  saveJson(adminUsersKey, users);
  return true;
}

export function createAdminSession(user, context = {}) {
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

function inferGenderFromName(name) {
  const normalized = String(name || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
  const femaleEndings = ["a", "e"];
  const knownFemale = ["ana", "fernanda", "mariana", "bianca", "maria", "julia", "laura"];
  if (knownFemale.includes(normalized.split(" ")[0])) return "female";
  return femaleEndings.includes(normalized.slice(-1)) ? "female" : "male";
}

export function saveAdminSession(session) {
  writeStorage("session", adminSessionKey, JSON.stringify(session));
}

export function readAdminSession() {
  try {
    const raw = readStorage("session", adminSessionKey);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function clearAdminSession() {
  removeStorage("session", adminSessionKey);
}
