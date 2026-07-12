<template>
  <section class="admin-tables-page">
    <article class="admin-card admin-tables-frame">
      <button class="admin-tables-close" type="button" :aria-label="t('cancel')" @click="$emit('close')"></button>
      <EsferaLogo :title="t('brandName')" :subtitle="t('brandSubtitle')" />
      <div class="admin-table-status-legend admin-tables-status-legend" aria-label="Status das mesas">
        <span><i class="legend-sphere free" aria-hidden="true"></i>{{ t("legendTableFree") }}</span>
        <span><i class="legend-dot occupied" aria-hidden="true"></i>{{ t("legendTableOccupied") }}</span>
        <span><i class="legend-sphere order" aria-hidden="true"></i>{{ t("legendTableOrder") }}</span>
        <span><i class="legend-sphere bill" aria-hidden="true"></i>{{ t("legendTableBill") }}</span>
        <span><i class="legend-reserved-slip" aria-hidden="true">{{ t("tableReserved") }}</i>{{ t("legendTableReserved") }}</span>
        <span><i class="legend-sphere cleaning" aria-hidden="true"></i>{{ t("legendTableCleaning") }}</span>
      </div>
      <div class="admin-tables-head">
        <div>
          <h1>{{ t("manageTables") }}</h1>
        </div>
        <div class="admin-tables-head-actions">
          <button class="auth-primary-btn" type="button" @click="openAddModal">{{ t("addTable") }}</button>
          <div v-if="visibleSessionTables.length" class="admin-bulk-compact-actions">
            <button
              class="admin-bulk-check-btn"
              :class="{ checked: allDeletableSelected }"
              type="button"
              :aria-label="t('selectAll')"
              :aria-pressed="allDeletableSelected"
              @click="toggleAllBulkSelection"
            ></button>
            <button class="admin-bulk-delete-btn table-delete-btn" type="button" :disabled="!selectedTableIds.size" @click="openBulkDeleteConfirm">{{ t("deleteTables") }}</button>
          </div>
        </div>
      </div>

      <section v-if="!visibleSessionTables.length" class="admin-empty-table-frame">
        <p class="admin-empty-copy">{{ t("noTablesRegistered") }}</p>
        <button class="auth-primary-btn" type="button" @click="openAddModal">{{ t("addTable") }}</button>
      </section>

      <template v-else>
        <div
          class="admin-config-table-grid"
          @touchstart.passive="startTableSwipe"
          @touchend.passive="finishTableSwipe"
        >
          <template v-for="table in visibleTables" :key="table.id">
            <div v-if="table.placeholder" class="backoffice-table-card admin-config-table-card placeholder" aria-hidden="true"></div>
            <button
              v-else
              class="backoffice-table-card admin-config-table-card"
              :class="[`status-${table.status}`, { alert: table.hasAlert, 'order-alert': table.hasOrderAlert, 'bulk-selecting': bulkSelectionActive, selected: selectedTableIds.has(table.id), 'not-selectable': bulkSelectionActive && !canBulkDeleteTable(table) }]"
              type="button"
              @click="handleTableCardClick(table)"
            >
              <span v-if="bulkSelectionActive" class="bulk-checkmark" aria-hidden="true"></span>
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
              <span class="table-shape" aria-hidden="true"><b></b></span>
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

        <div v-if="tablePages.length > 1" class="table-carousel-controls admin-tables-carousel-controls">
          <button class="table-carousel-arrow table-carousel-arrow-prev" type="button" aria-label="Anterior" @click="goTablePage(-1)"></button>
          <div class="table-page-dots">
            <button
              v-for="(_, index) in tablePages"
              :key="index"
              type="button"
              :class="{ active: tablePage === index }"
              @click="tablePage = index"
            >
              {{ index + 1 }}
            </button>
          </div>
          <button class="table-carousel-arrow table-carousel-arrow-next" type="button" aria-label="Proximo" @click="goTablePage(1)"></button>
          <button
            class="table-carousel-toggle"
            :class="{ paused: carouselPaused }"
            type="button"
            :aria-label="carouselPaused ? 'Reproduzir' : 'Pausar'"
            @click="carouselPaused = !carouselPaused"
          ></button>
        </div>
      </template>
    </article>

    <div v-if="modalOpen" class="admin-modal-layer" @click.self="closeModal">
      <article
        class="admin-card table-detail-modal table-config-modal"
        @click="closeSearchPickers"
        @touchstart.passive="startModalRefreshGesture"
        @touchmove.passive="moveModalRefreshGesture"
        @touchend.passive="finishModalRefreshGesture"
      >
        <button class="admin-tables-close admin-modal-close-btn" type="button" :aria-label="t('cancel')" @click="closeModal"></button>
        <div
          v-if="modalPullDistance > 0 || modalRefreshing"
          class="table-modal-refresh-indicator"
          :class="{ ready: modalPullDistance > 90, refreshing: modalRefreshing }"
          :style="{ transform: `translate(-50%, ${Math.min(modalPullDistance, 52)}px)` }"
          aria-hidden="true"
        ></div>
        <EsferaLogo :title="t('brandName')" :subtitle="t('brandSubtitle')" />
        <h2>{{ editingTable ? t("editTable") : t("addTable") }}</h2>

        <form class="table-config-form" @click="closeSearchPickers" @submit.prevent="saveTable">
          <label
            v-if="statusEditable"
            class="table-status-picker table-search-select-field"
            :class="{ 'picker-open': statusPickerOpen }"
            @click.stop
          >
            {{ t("status") }}
            <span class="table-search-select-box" :class="{ open: statusPickerOpen }">
              <input
                v-model="statusQuery"
                :placeholder="selectedStatusLabel"
                readonly
                @pointerdown="handleStatusSearchPointerDown"
              />
              <span aria-hidden="true"></span>
              <div v-if="statusPickerOpen" class="waiter-select-list table-config-waiters table-status-options">
                <button
                  v-for="option in filteredStatusOptions"
                  :key="option.value"
                  type="button"
                  :class="{ active: form.status === option.value }"
                  @mousedown.prevent
                  @click="selectStatus(option)"
                >
                  {{ option.label }}
                </button>
              </div>
            </span>
          </label>
          <section v-else class="table-status-readonly">
            <span>{{ t("status") }}</span>
            <strong>{{ statusLabel(form.status) }}</strong>
          </section>

          <label class="table-number-search-field" :class="{ 'picker-open': numberPickerOpen }" @click.stop>
            {{ t("tableNumber") }}
            <span class="table-number-search-box" :class="{ open: numberPickerOpen }">
              <input
                v-model="numberQuery"
                inputmode="numeric"
                placeholder="0"
                readonly
                @pointerdown="handleNumberSearchPointerDown"
              />
              <span aria-hidden="true"></span>
              <div v-if="numberPickerOpen" class="waiter-select-list table-config-waiters table-number-options">
                <button
                  v-for="number in filteredTableNumbers"
                  :key="number"
                  type="button"
                  :class="{ active: numberQuery === String(number) }"
                  @mousedown.prevent
                  @click="selectTableNumber(number)"
                >
                  {{ number }}
                </button>
              </div>
            </span>
          </label>

          <label class="table-waiter-search-field" @click.stop>
            {{ t("searchWaiter") }}
            <span class="table-waiter-search-box" :class="{ open: waiterPickerOpen }">
              <input
                v-model="waiterQuery"
                :placeholder="t('searchWaiter')"
                readonly
                @pointerdown="handleWaiterSearchPointerDown"
              />
              <span aria-hidden="true"></span>
              <div v-if="waiterPickerOpen" class="waiter-select-list table-config-waiters">
                <button
                  v-for="waiter in filteredWaiters"
                  :key="waiter.id"
                  type="button"
                  :class="{ active: form.waiterId === waiter.id }"
                  @mousedown.prevent
                  @click="selectWaiter(waiter)"
                >
                  {{ waiter.name }}
                </button>
                <small v-if="!filteredWaiters.length">{{ t("noWaitersFound") }}</small>
              </div>
            </span>
          </label>

          <section v-if="currentQrCode" class="table-qr-preview">
            <strong>{{ t("qrCode") }}</strong>
            <div>
              <canvas ref="tableQrCanvas" aria-label="QR Code"></canvas>
            </div>
            <small>{{ currentQrCode.url }}</small>
          </section>

          <p v-if="message" :class="['admin-form-message', messageType]">{{ message }}</p>

          <div class="compact-confirm-actions" :class="{ single: editingTable }">
            <button v-if="!editingTable" type="button" @click="closeModal">{{ t("cancel") }}</button>
            <button class="admin-ok-button" type="submit">{{ t("saveProfile") }}</button>
          </div>
          <button v-if="canReleaseOccupiedTable(editingTable)" type="button" class="table-release-link" @click="confirmReleaseZeroOpen = true">{{ t("releaseTableNoConsumption") }}</button>
          <button v-if="editingTable" type="button" class="table-delete-btn table-delete-link" @click="openDeleteConfirm">{{ t("deleteTable") }}</button>
        </form>
      </article>
    </div>

    <div v-if="confirmDeleteOpen" class="admin-modal-layer compact-confirm-layer" @click.self="confirmDeleteOpen = false">
      <article class="admin-card compact-confirm-modal">
        <EsferaLogo :title="t('brandName')" :subtitle="t('brandSubtitle')" />
        <h2>{{ deleteBlocked ? t("deleteTableBlockedTitle") : t("deleteTable") }}</h2>
        <p>{{ deleteBlocked ? t("deleteTableBlockedText") : t("deleteTableQuestion") }}</p>
        <div v-if="deleteBlocked" class="compact-confirm-actions single">
          <button class="admin-ok-button" type="button" @click="confirmDeleteOpen = false">{{ t("ok") }}</button>
        </div>
        <div v-else class="compact-confirm-actions">
          <button type="button" @click="confirmDeleteOpen = false">{{ t("cancel") }}</button>
          <button class="admin-ok-button table-delete-btn" type="button" @click="deleteCurrentTable">{{ t("ok") }}</button>
        </div>
      </article>
    </div>

    <div v-if="confirmBulkDeleteOpen" class="admin-modal-layer compact-confirm-layer" @click.self="confirmBulkDeleteOpen = false">
      <article class="admin-card compact-confirm-modal">
        <EsferaLogo :title="t('brandName')" :subtitle="t('brandSubtitle')" />
        <h2>{{ t("deleteSelectedTables") }}</h2>
        <p>{{ t("deleteSelectedTablesQuestion") }}</p>
        <div class="compact-confirm-actions">
          <button type="button" @click="confirmBulkDeleteOpen = false">{{ t("cancel") }}</button>
          <button class="admin-ok-button table-delete-btn" type="button" @click="deleteSelectedTables">{{ t("ok") }}</button>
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
          <button class="admin-ok-button" type="button" @click="releaseCurrentZeroTable">{{ t("ok") }}</button>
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
          <div v-for="item in incomingNoticeItems" :key="`${item.itemId || item.name}-${item.qty}-${item.price}`">
            <span>{{ item.qty }}x {{ item.displayName || item.name }}</span>
            <strong>{{ formatNoticeItemPrice(item) }}</strong>
          </div>
        </div>
        <p>{{ t("localCurrencyNote") }}</p>
        <div class="compact-confirm-actions">
          <button type="button" @click="printNoticeCommand">{{ t("printCommand") }}</button>
          <button class="admin-ok-button" type="button" @click="confirmIncomingNotice">{{ t("ok") }}</button>
        </div>
      </article>
    </div>
  </section>
</template>

<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, reactive, ref, watch } from "vue";
import EsferaLogo from "../../shared/components/EsferaLogo.vue";
import { menuItems as baseMenuItems } from "../../data/menuItems.js";
import { renderTableQrCanvas } from "../../services/qrCodeService.js";
import { readWaiterUsers, syncAdminUsersFromApi } from "../services/adminAuthService.js";
import { adminT } from "../services/adminI18nService.js";
import { normalizeAdminSearch } from "../services/adminLocaleService.js";
import { useAdminTables } from "../composables/useAdminTables.js";

const props = defineProps({
  language: { type: String, default: "en" },
  session: { type: Object, default: null }
});
const emit = defineEmits(["close", "select-customer"]);

const TABLE_MODAL_STATE_KEY = "esfera_admin_table_modal_state";
const { activeTables, waiters, createTable, updateTable, deleteTable, refreshTablesFromApi, paginateTables, generateTableQRCode } = useAdminTables();
const baseMenuTextById = new Map(baseMenuItems.map(item => [item.id, item.texts || {}]));
const tables = activeTables;
const modalOpen = ref(false);
const editingTable = ref(null);
const statusQuery = ref("");
const statusPickerOpen = ref(false);
const numberQuery = ref("");
const numberPickerOpen = ref(false);
const waiterQuery = ref("");
const waiterPickerOpen = ref(false);
const message = ref("");
const messageType = ref("error");
const confirmDeleteOpen = ref(false);
const confirmBulkDeleteOpen = ref(false);
const confirmReleaseZeroOpen = ref(false);
const deleteBlocked = ref(false);
const bulkSelectionActive = ref(false);
const selectedTableIds = ref(new Set());
const tablePage = ref(0);
const carouselPaused = ref(false);
const draftQrCode = ref(null);
const tableQrCanvas = ref(null);
const waitersVersion = ref(0);
const incomingNotice = ref(null);
const incomingNoticeQueue = ref([]);
const incomingNoticeDetailsOpen = ref(false);
const lastNotificationSeenAt = ref(new Date().toISOString());
let carouselTimer = null;
let tableSyncTimer = null;
let swipeStartX = 0;
let swipeStartY = 0;
let modalRefreshStartY = 0;
const modalPullDistance = ref(0);
const modalRefreshing = ref(false);
const form = reactive({
  number: "",
  status: "free",
  waiterId: null,
  waiterName: ""
});

const isWaiterSession = computed(() => props.session?.profile === "waiter");
const availableWaiters = computed(() => {
  waitersVersion.value;
  const registered = readWaiterUsers().filter(waiter => waiter.active !== false);
  return registered.length ? registered : waiters;
});
const currentWaiterOption = computed(() => {
  if (!isWaiterSession.value) return null;
  const userId = String(props.session?.userId || "");
  const sessionName = props.session?.name || t("generalCounter");
  return availableWaiters.value.find(waiter => String(waiter.id) === userId)
    || { id: userId, name: sessionName };
});
const visibleSessionTables = computed(() => {
  if (!isWaiterSession.value) return tables.value;
  const waiterId = String(props.session?.userId || "");
  return tables.value.filter(table => String(table.waiterId || "") === waiterId);
});
const filteredWaiters = computed(() => {
  if (isWaiterSession.value) return currentWaiterOption.value ? [currentWaiterOption.value] : [];
  return [...availableWaiters.value].sort((a, b) => normalizeAdminSearch(a.name).localeCompare(normalizeAdminSearch(b.name)));
});
const tablePages = computed(() => paginateTables(visibleSessionTables.value, 12, true));
const visibleTables = computed(() => tablePages.value[tablePage.value] || []);
const currentQrCode = computed(() => editingTable.value?.qrCode || draftQrCode.value);
const deletableTables = computed(() => visibleSessionTables.value.filter(canBulkDeleteTable));
const allDeletableSelected = computed(() => Boolean(deletableTables.value.length) && deletableTables.value.every(table => selectedTableIds.value.has(table.id)));
const statusEditable = computed(() => !editingTable.value || canChangeTableStatus(editingTable.value));
const tableStatusOptions = computed(() => [
  { value: "free", label: t("tableFree") },
  { value: "reserved", label: t("tableReserved") },
  { value: "occupied", label: t("tableOccupied") },
  { value: "bill", label: t("tableOccupiedBill") },
  { value: "order", label: t("tableOccupiedOrder") }
].sort((a, b) => normalizeAdminSearch(a.label).localeCompare(normalizeAdminSearch(b.label))));
const selectedStatusLabel = computed(() => tableStatusOptions.value.find(option => option.value === form.status)?.label || t("status"));
const filteredStatusOptions = computed(() => {
  return tableStatusOptions.value;
});
const tableNumberOptions = computed(() => Array.from({ length: 200 }, (_, index) => index + 1));
const usedTableNumbers = computed(() => new Set(
  tables.value
    .filter(table => !editingTable.value || table.id !== editingTable.value.id)
    .map(table => Number(table.number))
    .filter(Number.isInteger)
));
const filteredTableNumbers = computed(() => {
  return tableNumberOptions.value
    .filter(number => !usedTableNumbers.value.has(number))
    .slice(0, 80);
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
  return Array.isArray(incomingNoticeTable.value?.commandItems) ? incomingNoticeTable.value.commandItems.map(localizeCommandItem) : [];
});

function t(key) {
  return adminT(props.language, key);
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
  return {
    ...item,
    displayName: getLocalizedMenuText(texts, "name", item?.name || item?.itemName || item?.itemId || "")
  };
}

function openAddModal() {
  writeTableModalState("add");
  editingTable.value = null;
  const number = nextTableNumber();
  const waiter = currentWaiterOption.value;
  Object.assign(form, {
    number,
    status: "free",
    waiterId: waiter?.id || null,
    waiterName: waiter?.name || ""
  });
  draftQrCode.value = generateTableQRCode(number);
  statusQuery.value = selectedStatusLabel.value;
  statusPickerOpen.value = false;
  numberQuery.value = "";
  numberPickerOpen.value = false;
  waiterQuery.value = waiter?.name || "";
  waiterPickerOpen.value = false;
  message.value = "";
  modalOpen.value = true;
}

function openEditModal(table) {
  if (isWaiterSession.value && String(table.waiterId || "") !== String(props.session?.userId || "")) return;
  writeTableModalState(`edit:${table.id}`);
  editingTable.value = table;
  draftQrCode.value = null;
  Object.assign(form, {
    number: table.number,
    status: formStatusFromTable(table),
    waiterId: table.waiterId || null,
    waiterName: table.waiter || ""
  });
  statusQuery.value = selectedStatusLabel.value;
  statusPickerOpen.value = false;
  numberQuery.value = String(table.number || "");
  numberPickerOpen.value = false;
  waiterQuery.value = "";
  waiterPickerOpen.value = false;
  message.value = "";
  modalOpen.value = true;
}

function handleTableCardClick(table) {
  if (bulkSelectionActive.value) {
    toggleTableSelection(table);
    return;
  }
  openEditModal(table);
}

function toggleAllBulkSelection() {
  if (allDeletableSelected.value) {
    bulkSelectionActive.value = false;
    clearBulkSelection();
    return;
  }
  bulkSelectionActive.value = true;
  selectedTableIds.value = new Set(deletableTables.value.map(table => table.id));
}

function clearBulkSelection() {
  selectedTableIds.value = new Set();
}

function toggleTableSelection(table) {
  if (!canBulkDeleteTable(table)) return;
  const next = new Set(selectedTableIds.value);
  if (next.has(table.id)) {
    next.delete(table.id);
  } else {
    next.add(table.id);
  }
  selectedTableIds.value = next;
  if (!next.size) bulkSelectionActive.value = false;
}

function openBulkDeleteConfirm() {
  if (!selectedTableIds.value.size) return;
  confirmBulkDeleteOpen.value = true;
}

function deleteSelectedTables() {
  const ids = new Set(selectedTableIds.value);
  tables.value
    .filter(table => ids.has(table.id) && canBulkDeleteTable(table))
    .forEach(table => deleteTable(table.id));
  confirmBulkDeleteOpen.value = false;
  bulkSelectionActive.value = false;
  clearBulkSelection();
}

function closeModal() {
  modalOpen.value = false;
  confirmDeleteOpen.value = false;
  confirmBulkDeleteOpen.value = false;
  confirmReleaseZeroOpen.value = false;
  draftQrCode.value = null;
  statusPickerOpen.value = false;
  numberPickerOpen.value = false;
  writeTableModalState("");
}

function openStatusPicker() {
  numberPickerOpen.value = false;
  waiterPickerOpen.value = false;
  statusQuery.value = "";
  statusPickerOpen.value = true;
}

function handleStatusSearchPointerDown(event) {
  event.preventDefault();
  if (statusPickerOpen.value) {
    statusPickerOpen.value = false;
    return;
  }
  openStatusPicker();
}

function selectStatus(option) {
  form.status = option.value;
  statusQuery.value = option.label;
  statusPickerOpen.value = false;
}

function handleWaiterSearchPointerDown(event) {
  event.preventDefault();
  if (waiterPickerOpen.value) {
    waiterPickerOpen.value = false;
    return;
  }
  openWaiterPicker();
}

function openWaiterPicker() {
  statusPickerOpen.value = false;
  numberPickerOpen.value = false;
  waiterQuery.value = "";
  waiterPickerOpen.value = true;
}

function openNumberPicker() {
  statusPickerOpen.value = false;
  waiterPickerOpen.value = false;
  numberQuery.value = "";
  numberPickerOpen.value = true;
}

function handleNumberSearchPointerDown(event) {
  event.preventDefault();
  if (numberPickerOpen.value) {
    numberPickerOpen.value = false;
    return;
  }
  openNumberPicker();
}

function selectTableNumber(number) {
  form.number = number;
  numberQuery.value = String(number);
  numberPickerOpen.value = false;
}

function closeSearchPickers() {
  statusPickerOpen.value = false;
  numberPickerOpen.value = false;
  waiterPickerOpen.value = false;
}

function selectWaiter(waiter) {
  const selected = isWaiterSession.value ? currentWaiterOption.value : waiter;
  form.waiterId = selected?.id || null;
  form.waiterName = selected?.name || "";
  waiterQuery.value = selected?.name || "";
  waiterPickerOpen.value = false;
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
  if (!customer || isWaiterSession.value) return;
  emit("select-customer", customer);
}

function saveTable() {
  try {
    const waiter = currentWaiterOption.value;
    const tablePayload = isWaiterSession.value
      ? { ...form, waiterId: waiter?.id || null, waiterName: waiter?.name || "" }
      : { ...form };
    if (editingTable.value) {
      if (isWaiterSession.value && String(editingTable.value.waiterId || "") !== String(props.session?.userId || "")) {
        throw new Error(t("tableAccessDenied"));
      }
      updateTable(editingTable.value.id, {
        ...tablePayload,
        status: canChangeTableStatus(editingTable.value) ? form.status : formStatusFromTable(editingTable.value)
      });
    } else {
      createTable({ ...tablePayload, qrCode: draftQrCode.value });
    }
    messageType.value = "success";
    message.value = t("tableSaved");
    window.setTimeout(closeModal, 260);
  } catch (error) {
    messageType.value = "error";
    message.value = error.message;
  }
}

function openDeleteConfirm() {
  if (!editingTable.value) return;
  deleteBlocked.value = !canDeleteTable(editingTable.value);
  confirmDeleteOpen.value = true;
}

function deleteCurrentTable() {
  if (!editingTable.value) return;
  if (!canDeleteTable(editingTable.value)) {
    deleteBlocked.value = true;
    confirmDeleteOpen.value = true;
    return;
  }
  deleteTable(editingTable.value.id);
  confirmDeleteOpen.value = false;
  closeModal();
}

function canDeleteTable(table) {
  return Boolean(table && ["free", "reserved"].includes(table.status) && !table.hasAlert && !table.hasOrderAlert);
}

function canBulkDeleteTable(table) {
  return canDeleteTable(table);
}

function canReleaseOccupiedTable(table) {
  return Boolean(table && !["free", "reserved"].includes(table.status));
}

function releaseCurrentZeroTable() {
  if (!editingTable.value || !canReleaseOccupiedTable(editingTable.value)) return;
  const tableNumber = editingTable.value.number;
  updateTable(editingTable.value.id, {
    number: editingTable.value.number,
    status: "free",
    waiterId: editingTable.value.waiterId || null,
    waiterName: editingTable.value.waiter || ""
  });
  closeTableCommandOnApi(tableNumber);
  confirmReleaseZeroOpen.value = false;
  closeModal();
}

function closeTableCommandOnApi(tableNumber) {
  if (!tableNumber) return;
  try {
    fetch(`/api/admin/tables/${encodeURIComponent(tableNumber)}/close-command`, {
      method: "POST",
      keepalive: true
    }).catch(() => {});
  } catch {}
}

function parseBillAmount(value) {
  const raw = String(value || "0");
  const numberText = raw.match(/[\d.,]+/)?.[0] || "0";
  const normalized = numberText.includes(",") && !numberText.includes(".")
    ? numberText.replace(",", ".")
    : numberText.replace(/,/g, "");
  return Number(normalized) || 0;
}

function canChangeTableStatus(table) {
  return canDeleteTable(table);
}

function statusLabel(status) {
  const statusKey = {
    free: "tableFree",
    reserved: "tableReserved",
    occupied: "tableOccupied",
    bill: "tableOccupiedBill",
    order: "tableOccupiedOrder",
    cleaning: "tableCleaning"
  }[status] || "tableOccupied";
  return t(statusKey);
}

function statusOptionClass(status) {
  return {
    free: "free",
    reserved: "reserved",
    occupied: "occupied",
    bill: "bill",
    order: "order",
    cleaning: "cleaning"
  }[status] || "occupied";
}

function displayTableWaiterName(waiterName) {
  const normalized = normalizeSavedWaiterName(waiterName);
  return isCounterWaiterName(normalized) ? t("generalCounter") : normalized || t("generalCounter");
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

function formStatusFromTable(table) {
  if (table?.hasOrderAlert) return "order";
  if (table?.hasAlert) return "bill";
  return table?.status || "free";
}

function nextTableNumber() {
  return Math.max(0, ...tables.value.map(table => Number(table.number) || 0)) + 1;
}

function printQr() {
  window.print();
}

function downloadQr() {
  messageType.value = "success";
  message.value = t("qrReady");
}

function goTablePage(direction) {
  if (tablePages.value.length <= 1) return;
  const total = tablePages.value.length;
  tablePage.value = (tablePage.value + direction + total) % total;
}

function startTableSwipe(event) {
  const touch = event.changedTouches?.[0];
  if (!touch) return;
  swipeStartX = touch.clientX;
  swipeStartY = touch.clientY;
}

function finishTableSwipe(event) {
  const touch = event.changedTouches?.[0];
  if (!touch || tablePages.value.length <= 1) return;
  const deltaX = touch.clientX - swipeStartX;
  const deltaY = touch.clientY - swipeStartY;
  if (Math.abs(deltaX) < 42 || Math.abs(deltaX) < Math.abs(deltaY) * 1.25) return;
  goTablePage(deltaX < 0 ? 1 : -1);
}

function startModalRefreshGesture(event) {
  const touch = event.changedTouches?.[0];
  modalRefreshStartY = touch?.clientY || 0;
  modalPullDistance.value = 0;
}

function moveModalRefreshGesture(event) {
  const touch = event.changedTouches?.[0];
  if (!touch || !modalOpen.value || modalRefreshing.value) return;
  const deltaY = touch.clientY - modalRefreshStartY;
  modalPullDistance.value = Math.max(0, Math.min(deltaY, 130));
}

function finishModalRefreshGesture(event) {
  const touch = event.changedTouches?.[0];
  if (!touch || !modalOpen.value) return;
  const deltaY = touch.clientY - modalRefreshStartY;
  if (deltaY > 110) {
    modalRefreshing.value = true;
    modalPullDistance.value = 96;
    window.setTimeout(reloadTableModal, 180);
    return;
  }
  modalPullDistance.value = 0;
}

function startCarousel() {
  if (carouselTimer) window.clearInterval(carouselTimer);
  carouselTimer = window.setInterval(() => {
    if (document.hidden) return;
    if (!carouselPaused.value && tablePages.value.length > 1 && !modalOpen.value) {
      goTablePage(1);
    }
  }, 5000);
}

async function syncTablesPage() {
  await refreshTablesFromApi();
  if (!editingTable.value) return;
  const refreshed = tables.value.find(table => table.id === editingTable.value.id && table.active !== false) || null;
  if (!refreshed || (isWaiterSession.value && String(refreshed.waiterId || "") !== String(props.session?.userId || ""))) {
    closeModal();
    return;
  }
  editingTable.value = refreshed;
}

async function syncWaitersDirectory() {
  try {
    await syncAdminUsersFromApi();
    waitersVersion.value += 1;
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
    await syncTablesPage();
  } catch {}
}

function formatNoticeItemPrice(item) {
  return String(item?.price || item?.total || "");
}

function printNoticeCommand() {
  window.print();
}

function handleTableModalRefresh(event) {
  if (!modalOpen.value) return;
  const wantsRefresh = event.key === "F5" || ((event.ctrlKey || event.metaKey) && event.key?.toLowerCase() === "r");
  if (!wantsRefresh) return;
  reloadTableModal();
}

function reloadTableModal() {
  if (editingTable.value) {
    writeTableModalState(`edit:${editingTable.value.id}`);
  } else {
    writeTableModalState("add");
  }
  window.location.reload();
}

function writeTableModalState(value) {
  try {
    if (value) {
      window?.sessionStorage?.setItem(TABLE_MODAL_STATE_KEY, value);
    } else {
      window?.sessionStorage?.removeItem(TABLE_MODAL_STATE_KEY);
    }
  } catch {}
}

function readTableModalState() {
  try {
    return window?.sessionStorage?.getItem(TABLE_MODAL_STATE_KEY) || "";
  } catch {
    return "";
  }
}

watch([modalOpen, confirmDeleteOpen, confirmBulkDeleteOpen, confirmReleaseZeroOpen], ([isModalOpen, isDeleteOpen, isBulkDeleteOpen, isReleaseOpen]) => {
  const isOpen = isModalOpen || isDeleteOpen || isBulkDeleteOpen || isReleaseOpen;
  document.body.classList.toggle("admin-modal-open", isOpen);
  document.documentElement.classList.toggle("admin-modal-open", isOpen);
}, { immediate: true });

watch(tablePages, pages => {
  if (tablePage.value >= pages.length) tablePage.value = 0;
});

watch(() => form.number, number => {
  if (editingTable.value || !modalOpen.value) return;
  const normalizedNumber = Number(number) || nextTableNumber();
  draftQrCode.value = generateTableQRCode(normalizedNumber);
});

watch([currentQrCode, modalOpen], async ([qrCode, isOpen]) => {
  if (!qrCode || !isOpen) return;
  await nextTick();
  if (!tableQrCanvas.value) return;
  try {
    await renderTableQrCanvas(tableQrCanvas.value, qrCode.url || qrCode.payload, {
      width: 184,
      margin: 2,
      color: { dark: "#000000", light: "#ffffff" }
    });
  } catch {
    const context = tableQrCanvas.value.getContext("2d");
    context?.clearRect(0, 0, tableQrCanvas.value.width, tableQrCanvas.value.height);
  }
}, { immediate: true });

onMounted(() => {
  startCarousel();
  void syncWaitersDirectory();
  void syncTablesPage();
  void syncIncomingNotifications();
  tableSyncTimer = window.setInterval(() => {
    if (document.hidden) return;
    void syncTablesPage().then(() => syncIncomingNotifications());
  }, 4000);
  window.addEventListener("keydown", handleTableModalRefresh, true);
  const modalState = readTableModalState();
  if (modalState === "add") {
    openAddModal();
  } else if (modalState.startsWith("edit:")) {
    const tableId = modalState.slice(5);
    const table = tables.value.find(item => item.id === tableId && item.active !== false);
    if (table) {
      openEditModal(table);
    } else {
      writeTableModalState("");
    }
  }
});

onBeforeUnmount(() => {
  document.body.classList.remove("admin-modal-open");
  document.documentElement.classList.remove("admin-modal-open");
  window.removeEventListener("keydown", handleTableModalRefresh, true);
  if (carouselTimer) window.clearInterval(carouselTimer);
  if (tableSyncTimer) window.clearInterval(tableSyncTimer);
});
</script>
