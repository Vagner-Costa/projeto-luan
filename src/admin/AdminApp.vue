<template>
  <div
    class="admin-shell"
    :class="{ 'auth-mode': !session, 'home-mode': session && isImmersiveModule }"
    @touchstart.passive="startPageRefreshGesture"
    @touchmove.passive="movePageRefreshGesture"
    @touchend.passive="finishPageRefreshGesture"
  >
    <div
      v-if="pagePullDistance > 0 || pageRefreshing"
      class="admin-page-refresh-indicator"
      :class="{ ready: pagePullDistance > 90, refreshing: pageRefreshing }"
      :style="{ transform: `translate(-50%, ${Math.min(pagePullDistance, 58)}px)` }"
      aria-hidden="true"
    ></div>
    <aside v-if="session && !isImmersiveModule" class="admin-sidebar">
      <div class="admin-brand">
        <span>ESFERA</span>
        <small>Backoffice</small>
      </div>
      <nav aria-label="Navegacao administrativa">
        <button
          v-for="module in visibleModules"
          :key="module.id"
          :class="{ active: activeModule.id === module.id }"
          type="button"
          @click="selectAllowedModule(module.id)"
        >
          <span>{{ module.icon }}</span>
          {{ module.label }}
        </button>
      </nav>
    </aside>

    <main class="admin-main">
      <header v-if="session && !isImmersiveModule" class="admin-topbar">
        <div>
          <small>{{ activeModule.kicker }}</small>
          <h1>{{ activeModule.label }}</h1>
        </div>
        <div class="admin-context">
          <span>{{ selectedCountry?.label || "Brasil" }}</span>
          <strong>{{ selectedCountry?.language?.toUpperCase() || "PT" }} - {{ selectedCountry?.currency || "BRL" }}</strong>
        </div>
      </header>

      <AuthPage
        v-if="!session"
        :selected-country-code="selectedCountryCode"
        :country="selectedCountry"
        :countries="countries"
        :language="activeLanguage"
        @country-change="persistCountry"
        @authenticated="handleAuthenticated"
      />

      <template v-else>
        <div v-if="!isImmersiveModule" class="admin-session-bar">
          <span>{{ session.name }} - {{ session.profile === "waiter" ? t("waiter") : t("administrator") }}</span>
          <div class="admin-session-actions">
            <button v-if="session.profile !== 'waiter'" type="button" @click="selectAllowedModule('profile')">{{ t("profile") }}</button>
            <button type="button" @click="logout">{{ t("logout") }}</button>
          </div>
        </div>
        <ProfilePage
          v-if="activeModule.id === 'profile'"
          :session="session"
          :language="activeLanguage"
          @session-updated="handleSessionUpdated"
        />
        <DashboardPage
          v-else-if="activeModule.id === 'dashboard'"
          :countries="countries"
          :selected-country="selectedCountry"
          :language="activeLanguage"
          :session="session"
          @country-change="persistCountry"
          @select-module="selectAllowedModule"
          @select-customer="openCustomerFromTable"
          @session-updated="handleSessionUpdated"
          @command-closed="handleCommandClosed"
          @logout="logout"
        />
        <AdminTablesPage
          v-else-if="activeModule.id === 'tables'"
          :language="activeLanguage"
          :session="session"
          @close="selectAllowedModule('dashboard')"
          @select-customer="openCustomerFromTable"
        />
        <StaffPage
          v-else-if="activeModule.id === 'staff'"
          :session="session"
          :restaurant="restaurant"
          :language="activeLanguage"
          @close="selectAllowedModule('dashboard')"
        />
        <MenuPage
          v-else-if="activeModule.id === 'menu'"
          :language="activeLanguage"
          @close="selectAllowedModule('dashboard')"
        />
        <RewardsPage
          v-else-if="activeModule.id === 'loyalty'"
          :restaurant="restaurant"
          :language="activeLanguage"
          @close="selectAllowedModule('dashboard')"
        />
        <ReportsPage
          v-else-if="activeModule.id === 'reports'"
          :restaurant="restaurant"
          :language="activeLanguage"
          :closed-command-records="closedCommandRecords"
          @close="selectAllowedModule('dashboard')"
        />
        <CustomersPage
          v-else-if="activeModule.id === 'customers'"
          :language="activeLanguage"
          @close="selectAllowedModule('dashboard')"
        />
        <component
          v-else
          :is="activeComponent"
          :module="activeModule"
          :restaurant="restaurant"
          :language="activeLanguage"
          :closed-command-records="closedCommandRecords"
          @close="selectAllowedModule('dashboard')"
        />
      </template>
    </main>
  </div>
</template>

<script setup>
import { computed, onMounted, ref, watch } from "vue";
import AuthPage from "./pages/AuthPage.vue";
import ProfilePage from "./pages/ProfilePage.vue";
import ModulePage from "./pages/ModulePage.vue";
import DashboardPage from "./pages/DashboardPage.vue";
import AdminTablesPage from "./pages/AdminTablesPage.vue";
import StaffPage from "./pages/StaffPage.vue";
import MenuPage from "./pages/MenuPage.vue";
import RewardsPage from "./pages/RewardsPage.vue";
import ReportsPage from "./pages/ReportsPage.vue";
import CustomersPage from "./pages/CustomersPage.vue";
import { adminRestaurantMock } from "./data/adminMockData.js";
import { useAdminModules } from "./composables/useAdminModules.js";
import { clearAdminSession, readAdminSession, saveAdminSession } from "./services/adminAuthService.js";
import { readClosedCommandRecords } from "./services/adminClosedCommandService.js";
import {
  detectAdminCountryByIp,
  getAdminCountries,
  readSelectedAdminCountry,
  resolveAdminCountry,
  saveSelectedAdminCountry
} from "./services/adminLocaleService.js";
import { adminT } from "./services/adminI18nService.js";

const countries = getAdminCountries();
const session = ref(readAdminSession());
const selectedCountryCode = ref(readSelectedAdminCountry() || session.value?.countryCode || "");
const closedCommandRecords = ref(readClosedCommandRecords());
const { modules, activeModule, selectModule } = useAdminModules("dashboard");
const waiterAllowedModules = new Set(["dashboard", "tables"]);
const pagePullDistance = ref(0);
const pageRefreshing = ref(false);
let pageRefreshStartY = 0;

const selectedCountry = computed(() => {
  const code = selectedCountryCode.value || session.value?.countryCode || "BR";
  return resolveAdminCountry(code) || resolveAdminCountry("BR");
});
const activeLanguage = computed(() => selectedCountry.value?.language || session.value?.language || "en");
const restaurant = computed(() => ({
  ...adminRestaurantMock,
  country: selectedCountry.value?.label || adminRestaurantMock.country,
  countryCode: selectedCountry.value?.code || adminRestaurantMock.countryCode,
  language: activeLanguage.value,
  currency: selectedCountry.value?.currency || adminRestaurantMock.currency,
  name: session.value?.restaurantName || adminRestaurantMock.name
}));
const activeComponent = computed(() => activeModule.value.id === "dashboard" ? DashboardPage : ModulePage);
const isImmersiveModule = computed(() => ["dashboard", "tables", "staff", "menu", "reports", "loyalty", "customers"].includes(activeModule.value.id));
const visibleModules = computed(() => {
  if (session.value?.profile !== "waiter") return modules;
  return modules.filter(module => waiterAllowedModules.has(module.id));
});

function t(key) {
  return adminT(activeLanguage.value, key);
}

function persistCountry(code = selectedCountryCode.value) {
  selectedCountryCode.value = code;
  saveSelectedAdminCountry(code);
  syncRestaurantCountry(code);
}

function syncRestaurantCountry(code = selectedCountryCode.value) {
  const country = resolveAdminCountry(code);
  if (!country) return;
  fetch("/api/restaurant", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      country: country.label,
      countryCode: country.code,
      language: country.language,
      currency: country.currency
    })
  }).catch(() => {});
}

async function loadRestaurantCountry() {
  try {
    const response = await fetch("/api/restaurant", { cache: "no-store" });
    if (!response.ok) return false;
    const data = await response.json();
    const code = String(data.countryCode || "").toUpperCase();
    if (!resolveAdminCountry(code)) return false;
    selectedCountryCode.value = code;
    saveSelectedAdminCountry(code);
    return true;
  } catch {
    return false;
  }
}

function canAccessModule(id) {
  if (session.value?.profile !== "waiter") return true;
  return waiterAllowedModules.has(id);
}

function selectAllowedModule(id) {
  selectModule(canAccessModule(id) ? id : "dashboard");
}

function openCustomerFromTable(customer) {
  if (session.value?.profile === "waiter") return;
  try {
    const query = String(customer?.phone || customer?.whatsapp || customer?.name || "");
    window?.sessionStorage?.setItem("esfera.admin.customerFocusQuery", query);
  } catch {}
  selectAllowedModule("customers");
}

function handleAuthenticated(nextSession) {
  session.value = nextSession;
  saveAdminSession(nextSession);
  selectModule("dashboard");
  selectedCountryCode.value = nextSession.countryCode || selectedCountryCode.value || "BR";
  persistCountry();
}

function handleSessionUpdated(nextSession) {
  session.value = nextSession;
  saveAdminSession(nextSession);
  selectedCountryCode.value = nextSession.countryCode || selectedCountryCode.value || "BR";
  persistCountry();
}

function handleCommandClosed() {
  closedCommandRecords.value = readClosedCommandRecords();
}

function logout() {
  clearAdminSession();
  session.value = null;
  selectModule("dashboard");
}

watch([session, () => activeModule.value.id], () => {
  if (session.value && !canAccessModule(activeModule.value.id)) {
    selectModule("dashboard");
  }
});

function startPageRefreshGesture(event) {
  if (isModalGesture(event) || isStaffTabletModalRefreshBlocked()) return;
  const touch = event.changedTouches?.[0];
  pageRefreshStartY = touch?.clientY || 0;
  pagePullDistance.value = 0;
}

function movePageRefreshGesture(event) {
  if (isModalGesture(event) || isStaffTabletModalRefreshBlocked() || pageRefreshing.value) return;
  const touch = event.changedTouches?.[0];
  if (!touch || pageRefreshStartY > 110) return;
  const deltaY = touch.clientY - pageRefreshStartY;
  pagePullDistance.value = Math.max(0, Math.min(deltaY, 140));
}

function finishPageRefreshGesture(event) {
  if (isModalGesture(event) || isStaffTabletModalRefreshBlocked()) {
    pagePullDistance.value = 0;
    return;
  }
  const touch = event.changedTouches?.[0];
  if (!touch) return;
  const deltaY = touch.clientY - pageRefreshStartY;
  if (pageRefreshStartY <= 110 && deltaY > 110) {
    pageRefreshing.value = true;
    pagePullDistance.value = 100;
    window.setTimeout(() => window.location.reload(), 180);
    return;
  }
  pagePullDistance.value = 0;
}

function isModalGesture(event) {
  return Boolean(event.target?.closest?.(".admin-modal-layer"));
}

function isStaffTabletModalRefreshBlocked() {
  const isTabletOrLarger = window.matchMedia?.("(min-width: 700px)")?.matches;
  return Boolean(isTabletOrLarger && document.querySelector(".staff-page.staff-modal-open .staff-form-modal"));
}

onMounted(async () => {
  const loadedRestaurantCountry = await loadRestaurantCountry();
  if (!loadedRestaurantCountry && !selectedCountryCode.value) {
    persistCountry(await detectAdminCountryByIp());
  }
});
</script>
