<template>
  <section class="backoffice-home">
    <div class="backoffice-home-frame">
      <header class="backoffice-home-header" :class="{ 'waiter-header': session.profile === 'waiter' }">
        <div class="backoffice-left-tools">
          <div class="backoffice-compact-country" :class="{ open: countryOpen }">
            <button class="backoffice-country-trigger" type="button" @click.stop="toggleCountry">
              <img class="admin-country-flag-img" :src="countryFlagSrc(activeCountry)" :alt="activeCountry?.code || 'BR'" />
              <strong>{{ activeCountry?.code || "BR" }}</strong>
            </button>
            <div v-if="countryOpen" class="backoffice-country-menu" @click.stop>
              <input
                :value="countryQuery"
                type="search"
                inputmode="search"
                autocomplete="off"
                :placeholder="t('searchCountry')"
                @input="updateCountryQuery"
                @keyup="updateCountryQuery"
              />
              <button
                v-for="country in filteredCountries"
                :key="country.code"
                type="button"
                @click="selectCountry(country.code)"
              >
                <span><img class="admin-country-flag-img" :src="countryFlagSrc(country)" :alt="country.code" /> {{ country.nativeName || country.label }}</span>
                <small>{{ country.code }} &middot; {{ country.currency }}</small>
              </button>
            </div>
          </div>
          <button v-if="session.profile !== 'waiter'" class="backoffice-qr-top-btn" type="button" :aria-label="t('readQrCode')" @click="openQrScanner">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 5h5v5H5z"></path>
              <path d="M14 5h5v5h-5z"></path>
              <path d="M5 14h5v5H5z"></path>
              <path d="M14 14h2.2"></path>
              <path d="M19 14v2.2"></path>
              <path d="M14 19h5"></path>
              <path d="M19 19v-2.2"></path>
            </svg>
          </button>
        </div>

        <EsferaLogo :title="t('brandName')" :subtitle="t('brandSubtitle')" />

        <div class="admin-table-status-legend backoffice-status-legend" aria-label="Status das mesas">
          <span><i class="legend-sphere free" aria-hidden="true"></i>{{ t("legendTableFree") }}</span>
          <span><i class="legend-dot occupied" aria-hidden="true"></i>{{ t("legendTableOccupied") }}</span>
          <span><i class="legend-sphere order" aria-hidden="true"></i>{{ t("legendTableOrder") }}</span>
          <span><i class="legend-sphere bill" aria-hidden="true"></i>{{ t("legendTableBill") }}</span>
          <span><i class="legend-reserved-slip" aria-hidden="true">{{ t("tableReserved") }}</i>{{ t("legendTableReserved") }}</span>
          <span><i class="legend-sphere cleaning" aria-hidden="true"></i>{{ t("legendTableCleaning") }}</span>
        </div>

        <div class="backoffice-top-actions">
          <button class="backoffice-sound-btn" :class="{ muted: soundMuted }" type="button" @click="soundMuted = !soundMuted" :aria-pressed="!soundMuted">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 9h4l5-4v14l-5-4H4z"></path>
              <path v-if="!soundMuted" d="M16 8c1.2 1.1 1.8 2.4 1.8 4s-.6 2.9-1.8 4"></path>
              <path v-if="!soundMuted" d="M19 6c1.8 1.7 2.8 3.7 2.8 6s-1 4.3-2.8 6"></path>
            </svg>
          </button>
          <div class="backoffice-profile-wrap">
            <button class="backoffice-profile-btn" type="button" @click.stop="profileOpen = !profileOpen">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="8" r="4"></circle>
                <path d="M4.5 20c1.4-4 4-6 7.5-6s6.1 2 7.5 6"></path>
              </svg>
            </button>
            <div v-if="profileOpen" class="backoffice-profile-menu" @click.stop>
              <button type="button" @click="runProfileAction('editProfile')">{{ t("updateRegistration") }}</button>
              <button type="button" @click="runProfileAction('logout')">{{ t("logout") }}</button>
            </div>
          </div>
        </div>
      </header>

      <section class="backoffice-table-section">
        <div class="backoffice-section-title">
          <i></i>
          <h1>{{ t("restaurantTables") }}</h1>
          <i></i>
        </div>

        <div
          v-if="dashboardTables.length"
          class="backoffice-table-grid"
          @touchstart.passive="startTableSwipe"
          @touchend.passive="finishTableSwipe"
        >
          <template v-for="table in visibleTables" :key="table.id">
            <span v-if="table.placeholder" class="backoffice-table-card table-placeholder" aria-hidden="true"></span>
            <button
              v-else
            class="backoffice-table-card"
            :data-table-id="table.id"
            :class="[`status-${table.status}`, { alert: table.hasAlert, 'order-alert': table.hasOrderAlert, 'draggable-table': canDragTable(table), dragging: dragState.sourceId === table.id && dragState.active, 'drop-target': dragState.targetId === table.id }]"
            :style="dragTableStyle(table)"
            type="button"
            @pointerdown="startTableDrag($event, table)"
            @click="handleTableClick($event, table)"
          >
            <span
              v-if="table.status === 'free' || table.status === 'cleaning' || table.hasAlert || table.hasOrderAlert"
              :class="[
                'table-alert-sphere',
                {
                    'free-alert': table.status === 'free',
                    'cleaning-alert': table.status === 'cleaning',
                    'order-alert': table.hasOrderAlert
                }
              ]"
              aria-hidden="true"
            ></span>
            <span class="table-shape" aria-hidden="true">
              <b></b>
            </span>
            <span v-if="table.status === 'reserved'" class="table-reserved-slip">{{ t("tableReserved") }}</span>
            <strong :class="{ 'two-digits': table.number >= 10 }">{{ table.number }}</strong>
            <em></em>
            <span class="table-waiter">
              <i aria-hidden="true"></i>
              {{ displayTableWaiterName(table.waiter) }}
            </span>
            </button>
          </template>
        </div>
        <div v-else class="backoffice-empty-tables">
          <p>{{ t("noTablesRegistered") }}</p>
          <button type="button" @click="$emit('select-module', 'tables')">{{ t("addTable") }}</button>
        </div>

        <div v-if="tablePages.length > 1" class="table-carousel-controls">
          <button class="table-carousel-arrow table-carousel-arrow-prev" type="button" :aria-label="t('previousPage')" @click="goTablePage(-1)"></button>
          <div class="table-page-dots">
            <button
              v-for="(_, index) in tablePages"
              :key="index"
              :class="{ active: index === tablePage }"
              type="button"
              @click="tablePage = index"
            >
              {{ index + 1 }}
            </button>
          </div>
          <button class="table-carousel-arrow table-carousel-arrow-next" type="button" :aria-label="t('nextPage')" @click="goTablePage(1)"></button>
          <button
            class="table-carousel-toggle"
            :class="{ paused: carouselPaused }"
            type="button"
            :aria-label="carouselPaused ? t('autoPlay') : t('pauseCarousel')"
            @click="carouselPaused = !carouselPaused"
          ></button>
        </div>
      </section>

      <section class="backoffice-module-grid" :class="{ 'waiter-module-grid': session.profile === 'waiter' }" aria-label="Backoffice modules">
        <button
          v-for="moduleCard in visibleModuleCards"
          :key="moduleCard.id"
          class="backoffice-module-card"
          type="button"
          @click="handleModuleCardClick(moduleCard)"
        >
          <span v-if="moduleCard.icon === 'trophy'" class="module-line-icon trophy" aria-hidden="true">
            <svg viewBox="0 0 96 96" focusable="false">
              <path d="M31 18h34v20c0 12.4-7.4 22-17 22s-17-9.6-17-22V18Z"></path>
              <path d="M31 27H18v7.5C18 44.2 24.4 51.8 34 53"></path>
              <path d="M65 27h13v7.5C78 44.2 71.6 51.8 62 53"></path>
              <path d="M48 60v10"></path>
              <path d="M39 70h18l5 9H34l5-9Z"></path>
              <path d="M31 82h34"></path>
              <path d="M40 29h16"></path>
              <path d="M40 38h16"></path>
              <path d="M48 25v20"></path>
              <path d="M23 18c-3 1.4-5.2 3.9-6.6 7"></path>
              <path d="M73 18c3 1.4 5.2 3.9 6.6 7"></path>
            </svg>
          </span>
          <span v-else :class="['module-line-icon', moduleCard.icon]" aria-hidden="true"></span>
          <strong :class="{ notranslate: moduleCard.id === 'staff' }" :translate="moduleCard.id === 'staff' ? 'no' : 'yes'">{{ t(moduleCard.titleKey) }}</strong>
          <small>{{ t(moduleCard.descKey) }}</small>
        </button>
      </section>

      <footer class="backoffice-home-footer">
        <strong>{{ t("footerBrand") }}</strong>
        <span>{{ t("versionLabel") }} 1.0.0</span>
      </footer>
    </div>

    <div v-if="selectedTable" class="admin-modal-layer" @click.self="closeTableModal">
      <article class="admin-card table-detail-modal">
        <button class="admin-tables-close admin-modal-close-btn" type="button" :aria-label="t('cancel')" @click="closeTableModal"></button>
        <EsferaLogo :title="t('brandName')" :subtitle="t('brandSubtitle')" />
        <h2>{{ t("table") }} {{ selectedTable.number }}</h2>
        <dl>
          <div>
            <dt>{{ t("status") }}</dt>
            <dd class="table-status-value">
              {{ tableStatusLabel(selectedTable) }}
            </dd>
          </div>
          <div>
              <dt>{{ t("responsible") }}</dt>
              <dd class="table-waiter-editor">
                <button class="table-waiter-trigger" type="button" @click="openWaiterSearch">
                {{ displayTableWaiterName(selectedTable.waiter) }}
              </button>
            </dd>
          </div>
          <div v-if="registeredCustomer(selectedTable)" class="table-registered-customer-row">
            <dt>{{ t("customer") }}</dt>
            <dd>
              <button
                v-if="session.profile !== 'waiter'"
                class="table-customer-link"
                type="button"
                @click="openRegisteredCustomer(selectedTable)"
              >
                <strong>{{ registeredCustomer(selectedTable).displayName }}</strong>
                <small>{{ registeredCustomer(selectedTable).phone }}</small>
              </button>
              <span v-else class="table-customer-readonly">
                <strong>{{ registeredCustomer(selectedTable).displayName }}</strong>
                <small>{{ registeredCustomer(selectedTable).phone }}</small>
              </span>
            </dd>
          </div>
          <div>
            <dt>{{ t("currentBill") }}</dt>
            <dd>{{ formatBackofficeBill(selectedTable) }}</dd>
          </div>
        </dl>
        <section v-if="canOpenCommand(selectedTable)" class="table-command-panel">
          <div class="table-command-head">
            <strong>{{ t("tableCommand") }}</strong>
            <div class="table-command-icon-actions">
              <button type="button" :aria-label="t('printCommand')" :title="t('printCommand')" @click.stop="openPrintConfirm">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7 8V4h10v4"></path>
                  <path d="M6 17H4v-7h16v7h-2"></path>
                  <path d="M7 14h10v6H7z"></path>
                  <path d="M17 12h.01"></path>
                </svg>
              </button>
              <button type="button" :aria-label="t('closeCommand')" :title="t('closeCommand')" @click.stop="openCloseCommandConfirm">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 12l4 4L19 6"></path>
                  <path d="M5 20h14"></path>
                </svg>
              </button>
            </div>
          </div>
          <div class="table-command-items">
            <div v-for="item in getCommandItems(selectedTable)" :key="item.itemId || item.name">
              <span>{{ item.qty }}x {{ item.displayName || item.name }}</span>
              <strong>{{ formatCommandItemPrice(item) }}</strong>
            </div>
          </div>
          <p>{{ t("localCurrencyNote") }}</p>
        </section>
        <div class="table-modal-actions">
          <button v-if="selectedTable.hasOrderAlert" type="button" @click="markOrderDelivered(selectedTable)">{{ t("sendOrder") }}</button>
          <button v-if="canReleaseZeroTable(selectedTable)" type="button" @click="openReleaseZeroConfirm">{{ t("releaseTableNoConsumption") }}</button>
          <button v-if="session.profile !== 'waiter'" type="button" @click="openWaiterNotice">{{ t("callWaiter") }}</button>
        </div>
      </article>
    </div>

    <div v-if="waiterNoticeOpen" class="admin-modal-layer compact-confirm-layer" @click.self="waiterNoticeOpen = false">
      <article class="admin-card compact-confirm-modal">
        <EsferaLogo :title="t('brandName')" :subtitle="t('brandSubtitle')" />
        <h2>{{ t("waiterNotifiedTitle") }}</h2>
        <p>{{ waiterNoticeText }}</p>
        <div class="compact-confirm-actions single">
          <button class="admin-ok-button" type="button" @click="waiterNoticeOpen = false">{{ t("ok") }}</button>
        </div>
      </article>
    </div>

    <div v-if="incomingNotice" class="admin-modal-layer compact-confirm-layer" @click.self="dismissIncomingNotice">
      <article class="admin-card compact-confirm-modal">
        <EsferaLogo :title="t('brandName')" :subtitle="t('brandSubtitle')" />
        <h2 v-if="incomingNoticeTitle">{{ incomingNoticeTitle }}</h2>
        <p>{{ incomingNoticeText }}</p>
        <div class="compact-confirm-actions single">
          <button class="admin-ok-button" type="button" @click="handleIncomingNoticePrimary">{{ incomingNoticeButtonText }}</button>
        </div>
      </article>
    </div>

    <div v-if="incomingNoticeDetailsOpen" class="admin-modal-layer compact-confirm-layer" @click.self="incomingNoticeDetailsOpen = false">
      <article class="admin-card compact-confirm-modal notice-command-modal">
        <EsferaLogo :title="t('brandName')" :subtitle="t('brandSubtitle')" />
        <h2>{{ t("tableCommand") }} {{ incomingNotice?.payload?.tableNumber || "" }}</h2>
        <div class="table-command-items notice-command-items">
          <div v-for="item in incomingNoticeItems" :key="item.itemId || item.name">
            <span>{{ item.qty }}x {{ item.displayName || item.name }}</span>
            <strong>{{ formatCommandItemPrice(item) }}</strong>
          </div>
        </div>
        <p>{{ t("localCurrencyNote") }}</p>
        <div class="compact-confirm-actions">
          <button type="button" @click="printCommand">{{ t("printCommand") }}</button>
          <button class="admin-ok-button" type="button" @click="confirmIncomingNotice">{{ t("ok") }}</button>
        </div>
      </article>
    </div>

    <div v-if="waiterSearchOpen" class="admin-modal-layer compact-confirm-layer" @click.self="closeWaiterSearch">
      <article class="admin-card compact-confirm-modal waiter-select-modal">
        <EsferaLogo :title="t('brandName')" :subtitle="t('brandSubtitle')" />
        <h2>{{ t("selectWaiter") }}</h2>
        <label class="table-waiter-search-field waiter-modal-search-field" @click.stop>
          {{ t("searchWaiter") }}
          <span class="table-waiter-search-box" :class="{ open: waiterPickerOpen }">
            <input
              v-model="waiterQuery"
              :placeholder="t('searchWaiter')"
              readonly
              @pointerdown="handleWaiterPickerPointerDown"
            />
            <span aria-hidden="true"></span>
            <div v-if="waiterPickerOpen" class="waiter-select-list table-config-waiters">
              <button
                v-for="waiter in filteredWaiters"
                :key="waiter.name"
                type="button"
                @mousedown.prevent
                @click="assignWaiter(waiter)"
              >
                {{ displayWaiterName(waiter.name) }}
              </button>
              <small v-if="!filteredWaiters.length">{{ t("noWaitersFound") }}</small>
            </div>
          </span>
        </label>
      </article>
    </div>

    <div v-if="profileModalOpen" class="admin-modal-layer" @click.self="closeProfileModal">
      <article class="admin-card table-detail-modal profile-update-modal">
        <button class="admin-tables-close admin-modal-close-btn" type="button" :aria-label="t('cancel')" @click="closeProfileModal"></button>
        <EsferaLogo :title="t('brandName')" :subtitle="t('brandSubtitle')" />
        <h2>{{ t("updateRegistration") }}</h2>
        <form class="profile-update-form" @submit.prevent="saveProfileUpdate">
          <label>{{ t("whatsapp") }}<input v-model="profileForm.whatsapp" autocomplete="tel" /></label>
          <label>{{ t("currentPassword") }}<input v-model="profileForm.currentPassword" type="text" autocomplete="current-password" /></label>
          <label>{{ t("newPassword") }}<input v-model="profileForm.newPassword" type="password" autocomplete="new-password" /></label>
          <label>{{ t("confirmNewPassword") }}<input v-model="profileForm.confirmPassword" type="password" autocomplete="new-password" /></label>
          <p v-if="profileMessage" :class="['admin-form-message', profileMessageType]">{{ profileMessage }}</p>
          <button type="submit">{{ t("saveProfile") }}</button>
        </form>
      </article>
    </div>

    <div v-if="confirmPrintOpen" class="admin-modal-layer compact-confirm-layer" @click.self="confirmPrintOpen = false">
      <article class="admin-card compact-confirm-modal">
        <EsferaLogo :title="t('brandName')" :subtitle="t('brandSubtitle')" />
        <h2>{{ t("printCommand") }}</h2>
        <p>{{ t("printCommandQuestion") }}</p>
        <div class="compact-confirm-actions">
          <button type="button" @click="confirmPrintOpen = false">{{ t("cancel") }}</button>
          <button class="admin-ok-button" type="button" @click="printCommand">{{ t("ok") }}</button>
        </div>
      </article>
    </div>

    <div v-if="confirmCloseCommandOpen" class="admin-modal-layer compact-confirm-layer" @click.self="confirmCloseCommandOpen = false">
      <article class="admin-card compact-confirm-modal">
        <EsferaLogo :title="t('brandName')" :subtitle="t('brandSubtitle')" />
        <h2>{{ t("closeCommand") }}</h2>
        <p>{{ t("closeCommandQuestion") }}</p>
        <div class="compact-confirm-actions">
          <button type="button" @click="confirmCloseCommandOpen = false">{{ t("cancel") }}</button>
          <button class="admin-ok-button" type="button" @click="confirmCloseCommand">{{ t("ok") }}</button>
        </div>
      </article>
    </div>

    <div v-if="confirmReleaseZeroOpen" class="admin-modal-layer compact-confirm-layer" @click.self="confirmReleaseZeroOpen = false">
      <article class="admin-card compact-confirm-modal">
        <EsferaLogo :title="t('brandName')" :subtitle="t('brandSubtitle')" />
        <h2>{{ t("releaseTableNoConsumption") }}</h2>
        <p>{{ t("releaseTableNoConsumptionQuestion") }}</p>
        <div class="compact-confirm-actions">
          <button type="button" @click="confirmReleaseZeroOpen = false">{{ t("cancel") }}</button>
          <button class="admin-ok-button" type="button" @click="confirmReleaseZeroTable">{{ t("ok") }}</button>
        </div>
      </article>
    </div>

    <div v-if="pendingTableTransfer" class="admin-modal-layer compact-confirm-layer" @click.self="pendingTableTransfer = null">
      <article class="admin-card compact-confirm-modal">
        <EsferaLogo :title="t('brandName')" :subtitle="t('brandSubtitle')" />
        <h2>{{ t("transferTable") }}</h2>
        <p>{{ transferTableQuestion }}</p>
        <div class="compact-confirm-actions">
          <button type="button" @click="pendingTableTransfer = null">{{ t("cancel") }}</button>
          <button class="admin-ok-button" type="button" @click="confirmTableTransfer">{{ t("ok") }}</button>
        </div>
      </article>
    </div>

    <div v-if="qrScannerOpen" class="admin-modal-layer" @click.self="closeQrScanner">
      <article class="admin-card table-detail-modal qr-scanner-modal">
        <button class="admin-tables-close admin-modal-close-btn" type="button" :aria-label="t('cancel')" @click="closeQrScanner"></button>
        <EsferaLogo :title="t('brandName')" :subtitle="t('brandSubtitle')" />
        <h2>{{ t("readQrCode") }}</h2>
        <div class="qr-camera-frame">
          <video ref="qrVideoRef" autoplay playsinline muted></video>
          <span aria-hidden="true"></span>
        </div>
        <p v-if="qrScannerMessage" class="admin-form-message error">{{ qrScannerMessage }}</p>
      </article>
    </div>

    <div v-if="rewardRedeemNoticeOpen" class="admin-modal-layer compact-confirm-layer" @click.self="rewardRedeemNoticeOpen = false">
      <article class="admin-card compact-confirm-modal">
        <EsferaLogo :title="t('brandName')" :subtitle="t('brandSubtitle')" />
        <h2>{{ t("rewardQrRedeemed") }}</h2>
        <div class="compact-confirm-actions single">
          <button class="admin-ok-button" type="button" @click="rewardRedeemNoticeOpen = false">{{ t("ok") }}</button>
        </div>
      </article>
    </div>
  </section>
</template>

<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, reactive, ref, watch } from "vue";
import EsferaLogo from "../../shared/components/EsferaLogo.vue";
import { menuItems as baseMenuItems, staticMenuCopies } from "../../data/menuItems.js";
import { adminT } from "../services/adminI18nService.js";
import { countryFlag, countryFlagImage, normalizeAdminSearch } from "../services/adminLocaleService.js";
import { changeAdminPassword, readAdminUser, updateAdminProfile } from "../services/adminAuthService.js";
import { saveClosedCommandRecord } from "../services/adminClosedCommandService.js";
import { useAdminTables } from "../composables/useAdminTables.js";
import { runSpherePortal } from "../../shared/utils/spherePortal.js";
import {
  BASE_CURRENCY,
  getBackofficePriceDisplay,
  renderBackofficePrice
} from "../../shared/services/currencyDisplayService.js";

const props = defineProps({
  countries: { type: Array, required: true },
  selectedCountry: { type: Object, default: null },
  language: { type: String, default: "en" },
  session: { type: Object, required: true }
});
const emit = defineEmits(["country-change", "select-module", "select-customer", "logout", "session-updated", "command-closed"]);

const OPEN_TABLE_STATE_KEY = "esfera_admin_open_table_state";
const ACTIVE_MODULE_KEY = "esfera_admin_active_module";
const TABLE_TRANSFER_SESSION_KEY = "esfera_admin_table_transfers";
const soundMuted = ref(false);
const countryOpen = ref(false);
const profileOpen = ref(false);
const countryQuery = ref("");
const selectedTable = ref(null);
const tablePage = ref(0);
const carouselPaused = ref(false);
const tablePortalActive = ref(false);
const qrScannerOpen = ref(false);
const qrScannerMessage = ref("");
const rewardRedeemNoticeOpen = ref(false);
const qrVideoRef = ref(null);
let qrStream = null;
let qrScanFrame = null;
let qrDetector = null;
let qrScanProcessing = false;
let tableCarouselTimer = null;
let tableSyncTimer = null;
let notificationSyncTimer = null;
let tableSwipeStartX = 0;
let tableSwipeStartY = 0;
const waiterSearchOpen = ref(false);
const waiterPickerOpen = ref(false);
const waiterQuery = ref("");
const confirmPrintOpen = ref(false);
const confirmCloseCommandOpen = ref(false);
const confirmReleaseZeroOpen = ref(false);
const waiterNoticeOpen = ref(false);
const incomingNotice = ref(null);
const incomingNoticeQueue = ref([]);
const incomingNoticeDetailsOpen = ref(false);
const lastNotificationSeenAt = ref(new Date().toISOString());
const exchangeRates = ref({});
const profileModalOpen = ref(false);
const pendingTableTransfer = ref(null);
const dragState = reactive({
  active: false,
  sourceId: "",
  targetId: "",
  startX: 0,
  startY: 0,
  x: 0,
  y: 0,
  pointerId: null,
  moved: false
});
const profileMessage = ref("");
const profileMessageType = ref("success");
const profileForm = reactive({
  whatsapp: "",
  currentPassword: "",
  newPassword: "",
  confirmPassword: ""
});
const { activeTables: tables, waiters, saveTables, refreshTablesFromApi, paginateTables } = useAdminTables();
const baseMenuTextById = new Map(baseMenuItems.map(item => {
  const texts = { ...(item.texts || {}) };
  Object.entries(staticMenuCopies).forEach(([lang, copies]) => {
    if (copies?.[item.id]?.text) texts[lang] = copies[item.id].text;
  });
  return [item.id, texts];
}));

const moduleCards = [
  { id: "staff", target: "staff", icon: "waiter", titleKey: "moduleWaiter", descKey: "moduleWaiterDesc" },
  { id: "menu", target: "menu", icon: "menu", titleKey: "moduleMenu", descKey: "moduleMenuDesc" },
  { id: "tables", target: "tables", icon: "tables", titleKey: "moduleTables", descKey: "moduleTablesDesc" },
  { id: "reports", target: "reports", icon: "reports", titleKey: "moduleReports", descKey: "moduleReportsDesc" },
  { id: "rewards", target: "loyalty", icon: "trophy", titleKey: "moduleRewards", descKey: "moduleRewardsDesc" },
  { id: "customers", target: "customers", icon: "soon", titleKey: "moduleCustomers", descKey: "moduleCustomersDesc" }
];
const visibleModuleCards = computed(() => {
  if (props.session?.profile !== "waiter") return moduleCards;
  return [
    ...moduleCards.filter(moduleCard => ["tables"].includes(moduleCard.target)),
    { id: "qr-scan", target: "qr-scan", icon: "qr", titleKey: "readQrCode", descKey: "readQrCodeDesc" }
  ];
});

const filteredCountries = computed(() => {
  const query = normalizeAdminSearch(countryQuery.value);
  return props.countries
    .filter(country => {
      if (!query) return true;
      return normalizeAdminSearch([
        country.code,
        country.nativeName,
        country.englishName,
        country.label,
        country.currency,
        ...(country.searchTerms || []),
        ...Object.values(country.localizedNames || {})
      ].filter(Boolean).join(" ")).includes(query);
    });
});
const activeCountry = computed(() => {
  const code = props.selectedCountry?.code || props.session?.countryCode || "BR";
  return props.countries.find(country => country.code === code)
    || props.selectedCountry
    || props.countries.find(country => country.code === "BR")
    || null;
});
const dashboardTables = computed(() => {
  if (props.session?.profile !== "waiter") return tables.value;
  const waiterId = String(props.session?.userId || "");
  return tables.value.filter(table => String(table.waiterId || "") === waiterId);
});
const tablePages = computed(() => paginateTables(dashboardTables.value, 12, true));
const visibleTables = computed(() => tablePages.value[tablePage.value] || []);
const filteredWaiters = computed(() => {
  const query = normalizeAdminSearch(waiterQuery.value);
  return waiters.filter(waiter => !query || normalizeAdminSearch([
    waiter.name,
    displayWaiterName(waiter.name)
  ].join(" ")).includes(query));
});
const waiterNoticeText = computed(() => {
  const waiter = displayWaiterName(selectedTable.value?.waiter) || t("waiter");
  const gender = getWaiterGender(waiter);
  const key = gender === "female" ? "waiterNotifiedTextFemale" : "waiterNotifiedText";
  return adminT(props.language, key, { waiter, gender });
});
const incomingNoticeTitle = computed(() => {
  const type = incomingNotice.value?.type || "";
  if (type === "new_order") return t("newOrderNoticeTitle");
  if (type === "bill_request") return t("payBill");
  return "";
});
const incomingNoticeText = computed(() => {
  const note = incomingNotice.value;
  if (!note) return "";
  const payload = note.payload || {};
  const tableNumber = payload.tableNumber || "";
  if (note.type === "new_order") return adminT(props.language, "newOrderNoticeText", { table: tableNumber });
  if (note.type === "bill_request") return adminT(props.language, "billRequestNoticeText", { table: tableNumber });
  if (payload.source === "manager") return adminT(props.language, "managerCallNoticeText", { table: tableNumber });
  return adminT(props.language, "clientCallNoticeText", { table: tableNumber });
});
const incomingNoticeButtonText = computed(() => {
  return ["new_order", "bill_request"].includes(incomingNotice.value?.type) ? t("orderDetailsButton") : t("ok");
});
const incomingNoticeTable = computed(() => {
  const tableNumber = Number(incomingNotice.value?.payload?.tableNumber || 0);
  return tables.value.find(table => Number(table.number) === tableNumber) || null;
});
const incomingNoticeItems = computed(() => {
  if (incomingNotice.value?.type === "new_order" && Array.isArray(incomingNotice.value?.payload?.items)) {
    return incomingNotice.value.payload.items.map(localizeCommandItem);
  }
  return getCommandItems(incomingNoticeTable.value);
});
const blockingModalOpen = computed(() => Boolean(
  selectedTable.value
  || waiterSearchOpen.value
  || confirmPrintOpen.value
  || confirmCloseCommandOpen.value
  || confirmReleaseZeroOpen.value
  || pendingTableTransfer.value
  || waiterNoticeOpen.value
  || incomingNotice.value
  || qrScannerOpen.value
  || rewardRedeemNoticeOpen.value
  || profileModalOpen.value
));
const transferTableQuestion = computed(() => {
  const source = pendingTableTransfer.value?.source;
  const target = pendingTableTransfer.value?.target;
  if (!source || !target) return "";
  return adminT(props.language, "transferTableQuestion", { from: source.number, to: target.number });
});

function t(key) {
  return adminT(props.language, key);
}

function displayCountryFlag(country) {
  const code = String(country?.code || "BR").toUpperCase();
  const flag = String(country?.flag || "");
  return flag && flag !== code && !/^[A-Z]{2}$/.test(flag) ? flag : countryFlag(code);
}

function countryFlagSrc(country) {
  return countryFlagImage(country?.code || "BR");
}

function toggleCountry() {
  countryOpen.value = !countryOpen.value;
}

function updateCountryQuery(event) {
  countryQuery.value = event?.target?.value || "";
}

function selectCountry(code) {
  emit("country-change", code);
  countryOpen.value = false;
  countryQuery.value = "";
}

function handleModuleCardClick(moduleCard) {
  if (moduleCard.target === "qr-scan") {
    openQrScanner();
    return;
  }
  emit("select-module", moduleCard.target);
}

async function openQrScanner() {
  if (!isMobileQrDevice()) return;
  closeFloatingMenus();
  qrScannerMessage.value = "";
  qrScannerOpen.value = true;
  await nextTick();
  try {
    if (!window.isSecureContext) {
      qrScannerMessage.value = t("cameraRequiresHttps");
      return;
    }
    if (!navigator.mediaDevices?.getUserMedia) {
      qrScannerMessage.value = t("cameraUnavailable");
      return;
    }
    qrStream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: { ideal: "environment" } },
      audio: false
    });
    if (qrVideoRef.value) {
      qrVideoRef.value.srcObject = qrStream;
      await qrVideoRef.value.play?.();
      startQrScanLoop();
    }
  } catch {
    qrScannerMessage.value = t("cameraPermissionError");
  }
}

function isMobileQrDevice() {
  return window.matchMedia?.("(pointer: coarse)")?.matches || /Android|iPhone|iPad|iPod/i.test(navigator.userAgent || "");
}

function startQrScanLoop() {
  stopQrScanLoop();
  if (!("BarcodeDetector" in window)) {
    qrScannerMessage.value = t("qrScannerReady");
    return;
  }
  try {
    qrDetector = new window.BarcodeDetector({ formats: ["qr_code"] });
  } catch {
    qrScannerMessage.value = t("qrScannerReady");
    return;
  }
  const scan = async () => {
    if (!qrScannerOpen.value || !qrVideoRef.value || !qrDetector) return;
    try {
      const video = qrVideoRef.value;
      if (video.readyState >= 2) {
        const codes = await qrDetector.detect(video);
        const rawValue = codes?.[0]?.rawValue || "";
        if (rawValue) {
          await handleScannedQrCode(rawValue);
          return;
        }
      }
    } catch {
      qrScannerMessage.value = t("qrScannerReady");
    }
    qrScanFrame = window.requestAnimationFrame(scan);
  };
  qrScanFrame = window.requestAnimationFrame(scan);
}

function parseRewardTicketFromQr(rawValue) {
  const value = String(rawValue || "").trim();
  if (!value) return "";
  const internalMatch = value.match(/^ESFERA-REWARD:([^:\s]+)(?::CARD:\d+)?$/i);
  if (internalMatch) return internalMatch[1];
  try {
    const parsed = new URL(value);
    return parsed.searchParams.get("rewardCode") || parsed.searchParams.get("rewardTicket") || "";
  } catch {
    const match = value.match(/(?:rewardCode|rewardTicket)=([^&\s]+)/i);
    return match ? decodeURIComponent(match[1]) : "";
  }
}

async function handleScannedQrCode(rawValue) {
  if (qrScanProcessing) return;
  qrScanProcessing = true;
  const ticket = parseRewardTicketFromQr(rawValue);
  if (!ticket) {
    qrScannerMessage.value = `${t("qrCodeRead")}: ${rawValue}`;
    qrScanProcessing = false;
    return;
  }
  try {
    const response = await fetch(`/api/admin/rewards/${encodeURIComponent(ticket)}/redeem`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Admin-User-Id": props.session.userId,
        "X-Admin-Profile": props.session.profile
      }
    });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(payload.error || t("rewardQrRedeemError"));
    closeQrScanner();
    rewardRedeemNoticeOpen.value = true;
  } catch (error) {
    qrScannerMessage.value = error.message || t("rewardQrRedeemError");
    window.setTimeout(() => {
      qrScanProcessing = false;
      if (qrScannerOpen.value) startQrScanLoop();
    }, 1200);
  }
}

function stopQrScanLoop() {
  if (qrScanFrame) window.cancelAnimationFrame(qrScanFrame);
  qrScanFrame = null;
  qrDetector = null;
}

function closeQrScanner() {
  stopQrScanLoop();
  if (qrStream) {
    qrStream.getTracks().forEach(track => track.stop());
    qrStream = null;
  }
  qrScannerOpen.value = false;
  qrScannerMessage.value = "";
  qrScanProcessing = false;
}

function openTable(table) {
  profileOpen.value = false;
  selectedTable.value = table;
  writeOpenTableState(table?.id || "");
  writeActiveModuleState("dashboard");
  waiterSearchOpen.value = false;
  waiterQuery.value = "";
}

function tablePortalVariant(table) {
  if (table?.status === "reserved") return null;
  if (table?.status === "cleaning") return "cleaning";
  if (table?.status === "free") return "free";
  if (table?.hasAlert || table?.status === "occupied-bill") return "gold";
  if (table?.hasOrderAlert || table?.status === "occupied-order" || table?.status === "occupied") return "order";
  return "order";
}

async function handleTableClick(event, table) {
  if (dragState.moved) {
    dragState.moved = false;
    return;
  }
  if (tablePortalActive.value) return;
  const portalVariant = tablePortalVariant(table);
  if (!portalVariant) {
    openTable(table);
    return;
  }
  tablePortalActive.value = true;
  await runSpherePortal(event?.currentTarget, {
    variant: portalVariant,
    duration: 1650,
    midpoint: 900,
    onMidpoint: () => openTable(table),
    onComplete: () => {
      tablePortalActive.value = false;
    }
  });
}

function closeTableModal() {
  selectedTable.value = null;
  writeOpenTableState("");
}

function canDragTable(table) {
  return Boolean(table && table.active !== false && table.status !== "free" && table.status !== "cleaning");
}

function canReceiveTableTransfer(table) {
  return Boolean(table
    && table.active !== false
    && table.status === "free"
    && table.status !== "cleaning"
    && !table.hasAlert
    && !table.hasOrderAlert
    && !table.pendingOrderAlert
    && !table.activeSessionToken
    && parseBillAmount(table.bill) <= 0
    && (!Array.isArray(table.commandItems) || table.commandItems.length === 0));
}

function startTableDrag(event, table) {
  if (!canDragTable(table) || event.button > 0) return;
  event.stopPropagation();
  dragState.active = true;
  dragState.sourceId = table.id;
  dragState.targetId = "";
  dragState.startX = event.clientX;
  dragState.startY = event.clientY;
  dragState.x = 0;
  dragState.y = 0;
  dragState.pointerId = event.pointerId;
  dragState.moved = false;
  event.currentTarget?.setPointerCapture?.(event.pointerId);
  window.addEventListener("pointermove", moveTableDrag);
  window.addEventListener("pointerup", finishTableDrag, { once: true });
  window.addEventListener("pointercancel", cancelTableDrag, { once: true });
}

function moveTableDrag(event) {
  if (!dragState.active) return;
  dragState.x = event.clientX - dragState.startX;
  dragState.y = event.clientY - dragState.startY;
  if (Math.abs(dragState.x) + Math.abs(dragState.y) > 8) dragState.moved = true;
  dragState.targetId = findDropTargetId(event.clientX, event.clientY);
}

function finishTableDrag(event) {
  if (!dragState.active) return;
  moveTableDrag(event);
  const source = tables.value.find(table => table.id === dragState.sourceId);
  const target = tables.value.find(table => table.id === dragState.targetId);
  const moved = dragState.moved;
  resetDragListeners();
  if (moved && source && target && source.id !== target.id && canReceiveTableTransfer(target)) {
    pendingTableTransfer.value = { source, target };
  }
}

function cancelTableDrag() {
  resetDragListeners();
}

function resetDragListeners() {
  window.removeEventListener("pointermove", moveTableDrag);
  dragState.active = false;
  dragState.sourceId = "";
  dragState.targetId = "";
  dragState.x = 0;
  dragState.y = 0;
  dragState.pointerId = null;
  window.setTimeout(() => {
    dragState.moved = false;
  }, 0);
}

function findDropTargetId(clientX, clientY) {
  const cards = Array.from(document.querySelectorAll(".backoffice-table-card[data-table-id]"));
  const targetElement = cards.find(element => {
    const tableId = element?.dataset?.tableId || "";
    if (!tableId || tableId === dragState.sourceId) return false;
    const rect = element.getBoundingClientRect();
    return clientX >= rect.left && clientX <= rect.right && clientY >= rect.top && clientY <= rect.bottom;
  });
  const tableId = targetElement?.dataset?.tableId || "";
  const table = tables.value.find(item => item.id === tableId);
  return canReceiveTableTransfer(table) ? tableId : "";
}

function dragTableStyle(table) {
  if (!dragState.active || dragState.sourceId !== table.id) return null;
  return {
    transform: `translate(${dragState.x}px, ${dragState.y}px) scale(1.04)`,
    zIndex: 25
  };
}

async function confirmTableTransfer() {
  const source = pendingTableTransfer.value?.source;
  const target = pendingTableTransfer.value?.target;
  pendingTableTransfer.value = null;
  if (!source || !target || !canReceiveTableTransfer(target)) return;
  await registerTableTransfer(source, target);
  await syncDashboardTables();
}

async function registerTableTransfer(source, target) {
  try {
    const current = JSON.parse(window.localStorage.getItem(TABLE_TRANSFER_SESSION_KEY) || "{}");
    const sourceQr = source.qrCode || {};
    const token = source.activeSessionToken || source.sessionToken || sourceQr.token || source.id;
    current[token] = {
      fromTableId: source.id,
      fromTableNumber: source.number,
      toTableId: target.id,
      toTableNumber: target.number,
      transferredAt: new Date().toISOString()
    };
    window.localStorage.setItem(TABLE_TRANSFER_SESSION_KEY, JSON.stringify(current));
    await fetch("/api/table-transfers", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token, ...current[token] })
    });
  } catch {}
}

function tableStatusLabel(table) {
  if (table.hasOrderAlert) return `${t(table.statusKey)} / ${t("tablePreparing")}`;
  if (table.hasAlert) return `${t("tableOccupied")} / ${t("tableBill")}`;
  return t(table.statusKey);
}

function statusSphereClass(table) {
  if (table.hasOrderAlert) return "order-alert";
  if (table.hasAlert) return "bill-alert";
  if (table.status === "free") return "free-alert";
  if (table.status === "cleaning") return "cleaning-alert";
  return "";
}

function assignWaiter(waiter) {
  if (!selectedTable.value) return;
  selectedTable.value.waiterId = waiter.id;
  selectedTable.value.waiter = waiter.name;
  persistTables();
  closeWaiterSearch();
}

function getWaiterGender(waiterName) {
  const canonicalName = normalizeSavedWaiterName(waiterName);
  return waiters.find(waiter => waiter.name === canonicalName)?.gender || "male";
}

function displayWaiterName(waiterName) {
  const normalized = normalizeSavedWaiterName(waiterName);
  if (isCounterWaiterName(normalized)) return t("generalCounter");
  return normalized;
}

function displayTableWaiterName(waiterName) {
  return displayWaiterName(waiterName) || t("generalCounter");
}

function registeredCustomer(table) {
  const customer = table?.registeredCustomer || null;
  const phone = String(customer?.phone || customer?.whatsapp || "").trim();
  const name = String(customer?.name || "").trim();
  const displayName = name.split(/\s+/).filter(Boolean)[0] || t("customer");
  if (!phone && !name) return null;
  return {
    id: customer?.id || table?.customerId || "",
    name: name || t("customer"),
    displayName,
    phone
  };
}

function openRegisteredCustomer(table) {
  const customer = registeredCustomer(table);
  if (!customer || props.session.profile === "waiter") return;
  emit("select-customer", customer);
}

function normalizeSavedWaiterName(waiterName) {
  const value = String(waiterName || "");
  const mojibakeJoao = ["J", "o", "\u00c3", "\u00a3", "o"].join("");
  if (value === "Joao" || value === mojibakeJoao) return "João";
  return value;
}

function isCounterWaiterName(waiterName) {
  const value = String(waiterName || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toLowerCase();
  return value === "balcao" || value === "balcao geral" || value === "general counter";
}

function closeWaiterSearch() {
  waiterSearchOpen.value = false;
  waiterPickerOpen.value = false;
  waiterQuery.value = "";
}

function openWaiterSearch() {
  waiterSearchOpen.value = true;
  waiterPickerOpen.value = true;
  waiterQuery.value = "";
}

function handleWaiterPickerPointerDown(event) {
  event.preventDefault();
  waiterPickerOpen.value = !waiterPickerOpen.value;
  if (waiterPickerOpen.value) waiterQuery.value = "";
}

function openPrintConfirm() {
  waiterNoticeOpen.value = false;
  waiterSearchOpen.value = false;
  confirmCloseCommandOpen.value = false;
  confirmPrintOpen.value = true;
}

function openWaiterNotice() {
  confirmPrintOpen.value = false;
  confirmCloseCommandOpen.value = false;
  confirmReleaseZeroOpen.value = false;
  waiterSearchOpen.value = false;
  sendWaiterNotificationFromManager(selectedTable.value);
  waiterNoticeOpen.value = true;
}

function sendWaiterNotificationFromManager(table) {
  if (!table) return;
  try {
    fetch("/api/waiter-calls", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        tableNumber: table.number,
        source: "manager",
        managerId: props.session.userId,
        managerName: props.session.name
      })
    }).catch(() => {});
  } catch {}
}

function openCloseCommandConfirm() {
  waiterNoticeOpen.value = false;
  waiterSearchOpen.value = false;
  confirmPrintOpen.value = false;
  confirmReleaseZeroOpen.value = false;
  confirmCloseCommandOpen.value = true;
}

function openReleaseZeroConfirm() {
  waiterNoticeOpen.value = false;
  waiterSearchOpen.value = false;
  confirmPrintOpen.value = false;
  confirmCloseCommandOpen.value = false;
  confirmReleaseZeroOpen.value = true;
}

async function markOrderDelivered(table) {
  if (!table) return;
  table.hasOrderAlert = false;
  table.pendingOrderAlert = false;
  persistTables();
  try {
    await fetch(`/api/admin/tables/${encodeURIComponent(table.number)}/orders/delivered`, { method: "POST" });
    await syncDashboardTables();
  } catch {}
}

function canOpenCommand(table) {
  return Boolean(table && !["free", "reserved"].includes(table.status) && (table.hasAlert || parseBillAmount(table.bill) > 0));
}

function canReleaseZeroTable(table) {
  return Boolean(table && !["free", "reserved"].includes(table.status) && !table.hasAlert && !table.hasOrderAlert && parseBillAmount(table.bill) <= 0);
}

function releaseTableWithoutConsumption(table) {
  if (!table) return;
  table.status = "free";
  table.statusKey = "tableFree";
  table.bill = "US$ 0.00";
  table.hasAlert = false;
  table.hasOrderAlert = false;
  table.pendingOrderAlert = false;
  table.activeSessionToken = "";
  persistTables();
  closeTableCommandOnApi(table.number, "free");
}

function confirmReleaseZeroTable() {
  const table = selectedTable.value;
  confirmReleaseZeroOpen.value = false;
  releaseTableWithoutConsumption(table);
  closeTableModal();
}

function closeTableCommand(table) {
  if (!table) return;
  const record = saveClosedCommandRecord({
    tableNumber: table.number,
    customer: table.customer || `Mesa ${table.number}`,
    waiter: displayWaiterName(table.waiter),
    bill: formatBackofficeBill(table),
    statusKey: table.statusKey,
    items: getCommandItems(table)
  });
  emit("command-closed", record);
  table.status = "cleaning";
  table.statusKey = "tableCleaning";
  table.bill = "US$ 0.00";
  table.hasAlert = false;
  table.hasOrderAlert = false;
  table.pendingOrderAlert = false;
  table.commandItems = [];
  table.customer = null;
  table.openedAt = "";
  table.activeSessionToken = "";
  persistTables();
  closeTableCommandOnApi(table.number, "cleaning");
}

function closeTableCommandOnApi(tableNumber, nextStatus = "free") {
  if (!tableNumber) return;
  try {
    fetch(`/api/admin/tables/${encodeURIComponent(tableNumber)}/close-command`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nextStatus }),
      keepalive: true
    })
      .then(() => syncDashboardTables())
      .catch(() => {});
  } catch {}
}

function confirmCloseCommand() {
  const table = selectedTable.value;
  confirmCloseCommandOpen.value = false;
  closeTableCommand(table);
  closeTableModal();
}

function persistTables() {
  saveTables(tables.value);
}

async function syncDashboardTables() {
  const openTableId = selectedTable.value?.id || "";
  const wasOpenWithCommand = Boolean(selectedTable.value && selectedTable.value.status !== "free");
  await refreshTablesFromApi();
  const noticeTableNumber = Number(incomingNotice.value?.payload?.tableNumber || 0);
  if (noticeTableNumber) {
    const noticeTable = tables.value.find(table => Number(table.number) === noticeTableNumber);
    if (incomingNotice.value?.type !== "waiter_call" && noticeTable?.status === "free" && parseBillAmount(noticeTable.bill) <= 0) {
      incomingNotice.value = null;
      incomingNoticeDetailsOpen.value = false;
    }
  }
  if (openTableId) {
    const refreshedTable = tables.value.find(table => table.id === openTableId && table.active !== false) || null;
    if (wasOpenWithCommand && refreshedTable?.status === "free" && parseBillAmount(refreshedTable.bill) <= 0) {
      selectedTable.value = null;
      writeOpenTableState("");
      incomingNotice.value = null;
      incomingNoticeDetailsOpen.value = false;
    } else {
      selectedTable.value = refreshedTable;
    }
  }
}

async function loadExchangeRates() {
  try {
    const response = await fetch("/api/exchange-rates", { cache: "no-store" });
    if (!response.ok) return;
    const data = await response.json();
    exchangeRates.value = data.rates || {};
  } catch {}
}

async function syncIncomingNotifications() {
  try {
    const params = new URLSearchParams({
      profile: props.session.profile,
      userId: props.session.userId,
      since: lastNotificationSeenAt.value
    });
    const response = await fetch(`/api/notifications?${params.toString()}`, { cache: "no-store" });
    if (!response.ok) return;
    const notes = await response.json();
    if (!Array.isArray(notes) || !notes.length) return;
    const relevant = notes
      .filter(note => ["waiter_call", "new_order", "bill_request"].includes(note.type))
      .sort((a, b) => Date.parse(a.createdAt || "") - Date.parse(b.createdAt || ""));
    if (!relevant.length) return;
    lastNotificationSeenAt.value = relevant[relevant.length - 1].createdAt || new Date().toISOString();
    const knownIds = new Set([
      incomingNotice.value?.id,
      ...incomingNoticeQueue.value.map(note => note.id)
    ].filter(Boolean));
    const fresh = relevant.filter(note => !knownIds.has(note.id));
    if (!incomingNotice.value && fresh.length) {
      incomingNotice.value = fresh.shift();
    }
    if (fresh.length) {
      incomingNoticeQueue.value = [...incomingNoticeQueue.value, ...fresh];
    }
    await syncDashboardTables();
  } catch {}
}

function showNextIncomingNotice() {
  const [next, ...rest] = incomingNoticeQueue.value;
  incomingNoticeQueue.value = rest;
  incomingNotice.value = next || null;
}

function dismissIncomingNotice() {
  incomingNoticeDetailsOpen.value = false;
  showNextIncomingNotice();
}

function handleIncomingNoticePrimary() {
  if (["new_order", "bill_request"].includes(incomingNotice.value?.type)) {
    incomingNoticeDetailsOpen.value = true;
    return;
  }
  dismissIncomingNotice();
}

async function confirmIncomingNotice() {
  const note = incomingNotice.value;
  incomingNoticeDetailsOpen.value = false;
  showNextIncomingNotice();
  if (note?.type !== "new_order") return;
  const tableNumber = note.payload?.tableNumber;
  if (!tableNumber) return;
  try {
    await fetch(`/api/admin/tables/${encodeURIComponent(tableNumber)}/orders/ack`, { method: "POST" });
    await syncDashboardTables();
  } catch {}
}

function printCommand() {
  confirmPrintOpen.value = false;
  window.print();
}

function handleTableModalRefresh(event) {
  if (!selectedTable.value) return;
  const wantsRefresh = event.key === "F5" || ((event.ctrlKey || event.metaKey) && event.key?.toLowerCase() === "r");
  if (!wantsRefresh) return;
  writeOpenTableState(selectedTable.value.id);
  writeActiveModuleState("dashboard");
  window.location.reload();
}

function writeOpenTableState(tableId) {
  try {
    if (tableId) {
      window?.sessionStorage?.setItem(OPEN_TABLE_STATE_KEY, tableId);
    } else {
      window?.sessionStorage?.removeItem(OPEN_TABLE_STATE_KEY);
    }
  } catch {}
}

function writeActiveModuleState(moduleId) {
  try {
    window?.sessionStorage?.setItem(ACTIVE_MODULE_KEY, moduleId);
  } catch {}
}

function readOpenTableState() {
  try {
    return window?.sessionStorage?.getItem(OPEN_TABLE_STATE_KEY) || "";
  } catch {
    return "";
  }
}

function restoreOpenTable() {
  const tableId = readOpenTableState();
  if (!tableId) return;
  const table = tables.value.find(item => item.id === tableId && item.active !== false);
  if (table) {
    selectedTable.value = table;
  } else {
    writeOpenTableState("");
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

function formatLikeBill(reference, amount) {
  return formatBackofficeAmount(amount, getBillSourceCurrency(reference));
}

function restaurantCurrency() {
  return props.selectedCountry?.currency || "BRL";
}

function restaurantLocale() {
  return props.selectedCountry?.locale || "pt-BR";
}

function getBillSourceCurrency(reference) {
  const raw = String(reference || "").trim().toUpperCase();
  if (raw.startsWith("US$") || raw.startsWith("USD")) return BASE_CURRENCY;
  return restaurantCurrency();
}

function formatBackofficeAmount(amount, sourceCurrency = restaurantCurrency()) {
  return renderBackofficePrice(getBackofficePriceDisplay(amount, restaurantCurrency(), {
    sourceCurrency,
    locale: restaurantLocale(),
    exchangeRates: exchangeRates.value
  }));
}

function formatBackofficeBill(table) {
  if (!table) return formatBackofficeAmount(0);
  return formatBackofficeAmount(parseBillAmount(table.bill), getBillSourceCurrency(table.bill));
}

function formatCommandItemPrice(item) {
  const currency = item?.priceCurrency || getBillSourceCurrency(item?.price);
  return formatBackofficeAmount(parseBillAmount(item?.price), currency);
}

function getLocalizedMenuText(texts, field, fallback = "") {
  if (!texts || typeof texts !== "object") return fallback;
  return texts[props.language]?.[field]
    || texts.en?.[field]
    || texts.pt?.[field]
    || fallback;
}

function localizeCommandItem(item) {
  const texts = item?.texts && Object.keys(item.texts).length
    ? item.texts
    : baseMenuTextById.get(item?.itemId) || {};
  const catalogTexts = baseMenuTextById.get(item?.itemId) || {};
  const mergedTexts = {
    ...texts,
    ...catalogTexts
  };
  return {
    ...item,
    displayName: getLocalizedMenuText(
      mergedTexts,
      "name",
      getLocalizedMenuText(catalogTexts, "name", item?.name || item?.itemName || item?.itemId || "")
    )
  };
}

function getCommandItems(table) {
  if (!table || table.status === "free") return [];
  if (Array.isArray(table.commandItems) && table.commandItems.length) return table.commandItems.map(localizeCommandItem);
  const total = parseBillAmount(table.bill);
  if (!total) return [];
  const cents = Math.round(total * 100);
  const starter = Math.round(cents * 0.28);
  const main = Math.round(cents * 0.57);
  const drink = cents - starter - main;
  return [
    { qty: 1, name: t("starterItem"), displayName: t("starterItem"), price: formatLikeBill(table.bill, starter / 100) },
    { qty: 1, name: t("mainItem"), displayName: t("mainItem"), price: formatLikeBill(table.bill, main / 100) },
    { qty: 1, name: t("drinkItem"), displayName: t("drinkItem"), price: formatLikeBill(table.bill, drink / 100) }
  ];
}

function goTablePage(direction) {
  if (tablePages.value.length <= 1) return;
  const total = tablePages.value.length;
  tablePage.value = (tablePage.value + direction + total) % total;
}

function startTableSwipe(event) {
  const touch = event.changedTouches?.[0];
  if (!touch) return;
  tableSwipeStartX = touch.clientX;
  tableSwipeStartY = touch.clientY;
}

function finishTableSwipe(event) {
  const touch = event.changedTouches?.[0];
  if (!touch || tablePages.value.length <= 1) return;
  const deltaX = touch.clientX - tableSwipeStartX;
  const deltaY = touch.clientY - tableSwipeStartY;
  if (Math.abs(deltaX) < 42 || Math.abs(deltaX) < Math.abs(deltaY) * 1.25) return;
  goTablePage(deltaX < 0 ? 1 : -1);
}

function startTableCarousel() {
  if (tableCarouselTimer) window.clearInterval(tableCarouselTimer);
  tableCarouselTimer = window.setInterval(() => {
    if (document.hidden) return;
    if (!carouselPaused.value && tablePages.value.length > 1 && !selectedTable.value) {
      goTablePage(1);
    }
  }, 5000);
}

function closeFloatingMenus() {
  profileOpen.value = false;
  countryOpen.value = false;
}

function runProfileAction(action) {
  profileOpen.value = false;
  if (action === "logout") {
    emit("logout");
    return;
  }
  if (action === "editProfile") {
    openProfileModal();
    return;
  }
}

function openProfileModal() {
  const user = readAdminUser(props.session.userId);
  profileForm.whatsapp = user?.whatsapp || "";
  profileForm.currentPassword = user?.password || "";
  profileForm.newPassword = "";
  profileForm.confirmPassword = "";
  profileMessage.value = "";
  profileModalOpen.value = true;
}

function closeProfileModal() {
  profileModalOpen.value = false;
  profileMessage.value = "";
}

function saveProfileUpdate() {
  try {
    const user = updateAdminProfile(props.session.userId, {
      whatsapp: profileForm.whatsapp
    });
    if (profileForm.newPassword || profileForm.confirmPassword) {
      changeAdminPassword(
        props.session.userId,
        profileForm.currentPassword,
        profileForm.newPassword,
        profileForm.confirmPassword
      );
    }
    emit("session-updated", {
      ...props.session,
      name: user.name,
      countryCode: user.countryCode,
      language: user.language,
      currency: user.currency
    });
    profileMessage.value = t("profileUpdated");
    profileMessageType.value = "success";
    profileForm.currentPassword = readAdminUser(props.session.userId)?.password || "";
    profileForm.newPassword = "";
    profileForm.confirmPassword = "";
  } catch (error) {
    profileMessage.value = error.message;
    profileMessageType.value = "error";
  }
}

onMounted(() => {
  writeActiveModuleState("dashboard");
  document.addEventListener("click", closeFloatingMenus);
  window.addEventListener("keydown", handleTableModalRefresh, true);
  startTableCarousel();
  void loadExchangeRates();
  void syncDashboardTables();
  tableSyncTimer = window.setInterval(() => {
    if (document.hidden) return;
    void syncDashboardTables();
  }, 4000);
  void syncIncomingNotifications();
  notificationSyncTimer = window.setInterval(() => {
    if (document.hidden) return;
    void syncIncomingNotifications();
  }, 3500);
  restoreOpenTable();
});

onBeforeUnmount(() => {
  document.removeEventListener("click", closeFloatingMenus);
  window.removeEventListener("keydown", handleTableModalRefresh, true);
  if (tableCarouselTimer) window.clearInterval(tableCarouselTimer);
  if (tableSyncTimer) window.clearInterval(tableSyncTimer);
  if (notificationSyncTimer) window.clearInterval(notificationSyncTimer);
  closeQrScanner();
  document.body.classList.remove("admin-modal-open");
  document.documentElement.classList.remove("admin-modal-open");
});

watch(tablePages, pages => {
  if (tablePage.value >= pages.length) tablePage.value = 0;
});

watch(blockingModalOpen, isOpen => {
  document.body.classList.toggle("admin-modal-open", isOpen);
  document.documentElement.classList.toggle("admin-modal-open", isOpen);
}, { immediate: true });
</script>


