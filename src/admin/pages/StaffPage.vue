<template>
  <section class="staff-page staff-immersive-page" :class="{ 'staff-modal-open': modalOpen || confirmOpen }">
    <article class="admin-card staff-frame">
      <button class="admin-tables-close staff-page-close" type="button" :aria-label="t('cancel')" @click="$emit('close')"></button>
      <EsferaLogo :title="t('brandName')" :subtitle="t('brandSubtitle')" />

      <button class="auth-primary-btn staff-add-btn notranslate" type="button" translate="no" @click="openAddModal">{{ t("addWaiter") }}</button>

      <section class="staff-card-carousel">
        <div
          v-if="waiters.length"
          class="staff-card-grid"
          @touchstart.passive="startStaffSwipe"
          @touchend.passive="finishStaffSwipe"
        >
          <template v-for="waiter in visibleWaiters" :key="waiter.id">
            <span v-if="waiter.placeholder" class="staff-user-card placeholder" aria-hidden="true"></span>
            <button
              v-else
              class="staff-user-card"
              :class="{ blocked: !waiter.active }"
              type="button"
              @click="openEditModal(waiter)"
            >
              <span class="staff-avatar-line" aria-hidden="true"></span>
              <strong>{{ waiter.name }}</strong>
              <small>{{ waiter.whatsapp || "-" }}</small>
              <em>{{ waiter.active ? t("active") : t("blocked") }}</em>
            </button>
          </template>
        </div>

        <div v-if="waiterPages.length > 1" class="table-carousel-controls staff-carousel-controls">
          <button class="table-carousel-arrow table-carousel-arrow-prev" type="button" aria-label="Anterior" @click="goWaiterPage(-1)"></button>
          <div class="table-page-dots">
            <button
              v-for="(_, index) in waiterPages"
              :key="index"
              type="button"
              :class="{ active: waiterPage === index }"
              @click="waiterPage = index"
            >
              {{ index + 1 }}
            </button>
          </div>
          <button class="table-carousel-arrow table-carousel-arrow-next" type="button" aria-label="Proximo" @click="goWaiterPage(1)"></button>
        </div>
        <p v-else class="staff-empty">{{ t("noRegisteredWaiters") }}</p>
      </section>
    </article>

    <div v-if="modalOpen" class="admin-modal-layer" @touchmove.self.prevent>
      <article class="admin-card table-detail-modal staff-form-modal" @click.stop @touchstart.stop>
        <button class="admin-tables-close admin-modal-close-btn" type="button" :aria-label="t('cancel')" @click="closeModal"></button>
        <EsferaLogo :title="t('brandName')" :subtitle="t('brandSubtitle')" />
        <h2 class="notranslate" translate="no">{{ editingWaiter ? t("editWaiter") : t("addWaiter") }}</h2>
        <dl v-if="editingWaiter" class="staff-detail-summary">
          <div><dt>{{ t("name") }}</dt><dd>{{ editingWaiter.name }}</dd></div>
          <div><dt>{{ t("cpf") }}</dt><dd>{{ editingWaiter.cpf || "-" }}</dd></div>
          <div><dt>{{ t("birthDate") }}</dt><dd>{{ editingWaiter.birthDate || "-" }}</dd></div>
          <div class="staff-status-row">
            <dt>{{ t("status") }}</dt>
            <dd>
              <span>{{ editingWaiter.active ? t("active") : t("blocked") }}</span>
              <span class="staff-status-actions">
                <button class="staff-icon-btn delete" type="button" :aria-label="t('deleteWaiter')" @click="askDelete(editingWaiter)">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M6 6l12 12"></path>
                    <path d="M18 6L6 18"></path>
                  </svg>
                </button>
                <button
                  class="staff-icon-btn lock"
                  :class="{ locked: !editingWaiter.active }"
                  type="button"
                  :aria-label="editingWaiter.active ? t('blockAccess') : t('unblockAccess')"
                  @click="askToggleAccess(editingWaiter)"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <rect x="6.5" y="10.5" width="11" height="9" rx="2.2"></rect>
                    <path d="M8.5 10.5V8.4a3.5 3.5 0 0 1 7 0v2.1"></path>
                    <path d="M12 14.1v2.4"></path>
                  </svg>
                </button>
              </span>
            </dd>
          </div>
        </dl>
        <form class="staff-register-form" @submit.prevent="submitWaiter">
          <label>{{ t("name") }}<input v-model="form.name" :readonly="Boolean(editingWaiter)" autocomplete="name" /></label>
          <label>{{ t("cpf") }}<input v-model="form.cpf" :readonly="Boolean(editingWaiter)" inputmode="numeric" placeholder="000.000.000-00" /></label>
          <label>{{ t("birthDate") }}<input v-model="form.birthDate" :readonly="Boolean(editingWaiter)" inputmode="numeric" maxlength="10" placeholder="00/00/0000" @input="formatBirthDateInput" /></label>
          <label>{{ t("whatsapp") }}<input v-model="form.whatsapp" autocomplete="tel" placeholder="+55 12 99999-9999" /></label>
          <label>{{ t("address") }}<input v-model="form.address" autocomplete="street-address" /></label>
          <label>{{ t("email") }}<input v-model="form.email" autocomplete="email" type="email" /></label>
          <label>{{ t("password") }}<input v-model="form.password" autocomplete="new-password" type="password" placeholder="********" /></label>
          <label>{{ t("confirmPassword") }}<input v-model="form.confirmPassword" autocomplete="new-password" type="password" placeholder="********" /></label>

          <p v-if="message" :class="['admin-form-message', messageType]">{{ message }}</p>
          <div class="compact-confirm-actions">
            <button type="button" @click="closeModal">{{ t("cancel") }}</button>
            <button class="admin-ok-button" type="submit">{{ t("saveWaiterAccess") }}</button>
          </div>
        </form>
      </article>
    </div>

    <div v-if="confirmOpen" class="admin-modal-layer compact-confirm-layer" @click.self="confirmOpen = false" @touchmove.self.prevent>
      <article class="admin-card compact-confirm-modal">
        <EsferaLogo :title="t('brandName')" :subtitle="t('brandSubtitle')" />
        <h2>{{ confirmTitle }}</h2>
        <p>{{ confirmText }}</p>
        <div class="compact-confirm-actions">
          <button type="button" @click="confirmOpen = false">{{ t("cancel") }}</button>
          <button class="admin-ok-button" type="button" @click="runConfirmAction">{{ t("ok") }}</button>
        </div>
      </article>
    </div>
  </section>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, reactive, ref } from "vue";
import EsferaLogo from "../../shared/components/EsferaLogo.vue";
import { adminT } from "../services/adminI18nService.js";
import {
  readWaiterUsers,
  registerWaiterUserAsync,
  setWaiterAccessAsync,
  syncAdminUsersFromApi,
  updateWaiterUserAsync,
  deleteWaiterUserAsync
} from "../services/adminAuthService.js";

const props = defineProps({
  session: { type: Object, required: true },
  restaurant: { type: Object, required: true },
  language: { type: String, default: "en" }
});

const form = reactive(createEmptyForm());
const waitersVersion = ref(0);
const message = ref("");
const messageType = ref("success");
const modalOpen = ref(false);
const editingWaiter = ref(null);
const confirmOpen = ref(false);
const confirmMode = ref("");
const pendingWaiter = ref(null);
const waiterPage = ref(0);
let staffSwipeStartX = 0;
let staffSwipeStartY = 0;
let staffAddModalTouchY = 0;
let staffAddModalScrollTarget = null;

const waiters = computed(() => {
  waitersVersion.value;
  return readWaiterUsers();
});
const waiterPages = computed(() => paginateWaiters(waiters.value, 8));
const visibleWaiters = computed(() => waiterPages.value[waiterPage.value] || []);
const confirmTitle = computed(() => {
  if (confirmMode.value === "delete") return t("deleteWaiter");
  return pendingWaiter.value?.active ? t("blockAccess") : t("unblockAccess");
});
const confirmText = computed(() => {
  if (!pendingWaiter.value) return "";
  if (confirmMode.value === "delete") return t("confirmDeleteWaiter").replace("{name}", pendingWaiter.value.name);
  const key = pendingWaiter.value.active ? "confirmBlockWaiter" : "confirmUnblockWaiter";
  return t(key).replace("{name}", pendingWaiter.value.name);
});

function t(key) {
  return adminT(props.language, key);
}

function openAddModal() {
  editingWaiter.value = null;
  Object.assign(form, createEmptyForm());
  message.value = "";
  modalOpen.value = true;
}

function openEditModal(waiter) {
  editingWaiter.value = waiter;
  Object.assign(form, {
    name: waiter.name,
    cpf: waiter.cpf,
    birthDate: waiter.birthDate,
    whatsapp: waiter.whatsapp,
    address: waiter.address,
    email: waiter.email,
    password: "",
    confirmPassword: ""
  });
  message.value = "";
  modalOpen.value = true;
}

function closeModal() {
  modalOpen.value = false;
  editingWaiter.value = null;
  message.value = "";
}

async function submitWaiter() {
  try {
    if (editingWaiter.value) {
      await updateWaiterUserAsync(editingWaiter.value.id, form);
      message.value = t("waiterUpdated");
    } else {
      await registerWaiterUserAsync({
        ...form,
        countryCode: props.session.countryCode || props.restaurant.countryCode,
        language: props.session.language || props.restaurant.language,
        currency: props.session.currency || props.restaurant.currency,
        restaurantName: props.session.restaurantName || props.restaurant.name
      });
      message.value = t("waiterSaved");
    }
    messageType.value = "success";
    waitersVersion.value += 1;
    window.setTimeout(closeModal, 220);
  } catch (error) {
    message.value = error.message;
    messageType.value = "error";
  }
}

function formatBirthDateInput() {
  if (editingWaiter.value) return;
  const digits = String(form.birthDate || "").replace(/\D/g, "").slice(0, 8);
  const day = digits.slice(0, 2);
  const month = digits.slice(2, 4);
  const year = digits.slice(4, 8);
  form.birthDate = [day, month, year].filter(Boolean).join("/");
}

function askDelete(waiter) {
  pendingWaiter.value = waiter;
  confirmMode.value = "delete";
  confirmOpen.value = true;
}

function askToggleAccess(waiter) {
  pendingWaiter.value = waiter;
  confirmMode.value = "access";
  confirmOpen.value = true;
}

async function runConfirmAction() {
  if (!pendingWaiter.value) return;
  try {
    if (confirmMode.value === "delete") {
      await deleteWaiterUserAsync(pendingWaiter.value.id);
      if (editingWaiter.value?.id === pendingWaiter.value.id) closeModal();
    } else {
      await setWaiterAccessAsync(pendingWaiter.value.id, !pendingWaiter.value.active);
    }
  } catch (error) {
    message.value = error.message;
    messageType.value = "error";
    confirmOpen.value = false;
    return;
  }
  confirmOpen.value = false;
  pendingWaiter.value = null;
  waitersVersion.value += 1;
  if (waiterPage.value >= waiterPages.value.length) waiterPage.value = Math.max(0, waiterPages.value.length - 1);
}

syncAdminUsersFromApi()
  .then(() => { waitersVersion.value += 1; })
  .catch(() => {});

onMounted(() => {
  document.addEventListener("touchstart", startStaffAddModalTouch, { passive: true });
  document.addEventListener("touchmove", blockStaffModalPullRefresh, { passive: false });
});

onBeforeUnmount(() => {
  document.removeEventListener("touchstart", startStaffAddModalTouch);
  document.removeEventListener("touchmove", blockStaffModalPullRefresh);
});

function paginateWaiters(list, pageSize) {
  const pages = [];
  for (let index = 0; index < list.length; index += pageSize) {
    const page = list.slice(index, index + pageSize);
    while (page.length < pageSize) {
      page.push({ id: `staff-placeholder-${index}-${page.length}`, placeholder: true });
    }
    pages.push(page);
  }
  return pages;
}

function goWaiterPage(direction) {
  if (waiterPages.value.length <= 1) return;
  const total = waiterPages.value.length;
  waiterPage.value = (waiterPage.value + direction + total) % total;
}

function startStaffSwipe(event) {
  const touch = event.changedTouches?.[0];
  staffSwipeStartX = touch?.clientX || 0;
  staffSwipeStartY = touch?.clientY || 0;
}

function finishStaffSwipe(event) {
  const touch = event.changedTouches?.[0];
  if (!touch) return;
  const deltaX = touch.clientX - staffSwipeStartX;
  const deltaY = touch.clientY - staffSwipeStartY;
  if (Math.abs(deltaX) > 42 && Math.abs(deltaX) > Math.abs(deltaY) * 1.4) {
    goWaiterPage(deltaX < 0 ? 1 : -1);
  }
}

function startStaffAddModalTouch(event) {
  if (!isStaffAddTabletModal()) return;
  const modal = event.target?.closest?.(".staff-form-modal");
  const touch = event.touches?.[0];
  staffAddModalScrollTarget = modal || null;
  staffAddModalTouchY = touch?.clientY || 0;
}

function blockStaffModalPullRefresh(event) {
  if (!modalOpen.value || !isStaffTabletViewport()) return;

  if (!editingWaiter.value) {
    const modal = event.target?.closest?.(".staff-form-modal") || staffAddModalScrollTarget;
    if (!modal) {
      event.preventDefault();
      return;
    }
    const touch = event.touches?.[0];
    if (touch && staffAddModalTouchY) {
      modal.scrollTop += staffAddModalTouchY - touch.clientY;
      staffAddModalTouchY = touch.clientY;
    }
    event.preventDefault();
    return;
  }

  const modal = event.target?.closest?.(".staff-form-modal");
  if (!modal) {
    event.preventDefault();
  }
}

function isStaffAddTabletModal() {
  return Boolean(modalOpen.value && !editingWaiter.value && isStaffTabletViewport());
}

function isStaffTabletViewport() {
  return Boolean(window.matchMedia?.("(min-width: 700px)")?.matches);
}

function createEmptyForm() {
  return {
    name: "",
    cpf: "",
    birthDate: "",
    whatsapp: "",
    address: "",
    email: "",
    password: "",
    confirmPassword: ""
  };
}
</script>
