<template>
  <section class="customers-page staff-immersive-page">
    <article class="admin-card staff-frame customers-frame">
      <button class="admin-tables-close staff-page-close" type="button" :aria-label="t('cancel')" @click="$emit('close')"></button>
      <EsferaLogo :title="t('brandName')" :subtitle="t('brandSubtitle')" />

      <h1>{{ t("moduleCustomers") }}</h1>
      <label class="customer-search-field">
        <span>{{ t("searchCustomer") }}</span>
        <input v-model="query" :placeholder="t('searchCustomerPlaceholder')" autocomplete="off" />
      </label>

      <section class="customers-table">
        <div class="customer-table-head" aria-hidden="true">
          <span>{{ t("name") }}</span>
          <span>{{ t("whatsapp") }}</span>
          <span>{{ t("status") }}</span>
          <span>{{ t("createdAt") }}</span>
          <span>{{ t("actions") }}</span>
        </div>

        <div
          v-for="customer in filteredCustomers"
          :key="customer.id"
          class="customer-list-row"
          :class="{ blocked: customer.active === false }"
          role="button"
          tabindex="0"
          @click="openCustomerEdit(customer)"
          @keydown.enter.prevent="openCustomerEdit(customer)"
          @keydown.space.prevent="openCustomerEdit(customer)"
        >
          <span class="customer-cell customer-name-cell" :data-label="t('name')">
            <strong>{{ customer.name || t("customer") }}</strong>
          </span>
          <span class="customer-cell" :data-label="t('whatsapp')">{{ customer.phone || customer.whatsapp || "-" }}</span>
          <span class="customer-cell customer-status-cell" :data-label="t('status')">
            <em>{{ customer.active === false ? t("blocked") : t("active") }}</em>
          </span>
          <span class="customer-cell" :data-label="t('createdAt')">{{ formatDate(customer.createdAt) }}</span>
          <span class="customer-actions" :data-label="t('actions')">
            <button class="staff-icon-btn gift" type="button" :aria-label="t('earnedRewards')" @click.stop="openRewards(customer)">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12v8H4v-8" /><path d="M2 8h20v4H2z" /><path d="M12 8v12" /><path d="M12 8H7.6a2.6 2.6 0 1 1 2.2-4C10.8 5.5 12 8 12 8z" /><path d="M12 8h4.4a2.6 2.6 0 1 0-2.2-4C13.2 5.5 12 8 12 8z" /></svg>
            </button>
            <button class="staff-icon-btn lock" :class="{ locked: customer.active === false }" type="button" :aria-label="customer.active === false ? t('unblockCustomer') : t('blockCustomer')" @click.stop="askToggle(customer)">
              <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6.25" y="10.25" width="11.5" height="9" rx="2.4" /><path d="M8.75 10.25V8.1a3.25 3.25 0 0 1 6.5 0v2.15" /><path d="M12 14.15v2.2" /><circle cx="12" cy="13.75" r=".55" /></svg>
            </button>
            <button class="staff-icon-btn delete" type="button" :aria-label="t('deleteCustomer')" @click.stop="askDelete(customer)">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12" /><path d="M18 6L6 18" /></svg>
            </button>
          </span>
        </div>
        <p v-if="!filteredCustomers.length" class="staff-empty">{{ t("noCustomersFound") }}</p>
      </section>
    </article>

    <div v-if="rewardsOpen" class="admin-modal-layer" @click.self="closeRewards">
      <article class="admin-card table-detail-modal customer-rewards-modal">
        <button class="admin-tables-close admin-modal-close-btn" type="button" :aria-label="t('cancel')" @click="closeRewards"></button>
        <EsferaLogo :title="t('brandName')" :subtitle="t('brandSubtitle')" />
        <h2>{{ t("earnedRewards") }}</h2>
        <p class="customer-reward-owner">{{ selectedCustomer?.name || t("customer") }} · {{ selectedCustomer?.phone || selectedCustomer?.whatsapp || "-" }}</p>

        <p v-if="!hasCustomerRewards" class="customer-reward-empty">{{ t("noCustomerRewards") }}</p>

        <div v-else class="customer-reward-sections">
          <section v-if="availableRewards.length" class="customer-reward-section">
            <h3>{{ t("availableRewards") }}</h3>
            <div class="customer-reward-scroll-wrap">
              <button class="customer-reward-arrow prev" type="button" :aria-label="t('previousPage')" @click="scrollRewardStrip('available', -1)"></button>
              <div ref="availableRewardStrip" class="customer-reward-grid customer-reward-strip">
                <button
                  v-for="reward in availableRewards"
                  :key="reward.id"
                  class="customer-reward-card"
                  type="button"
                  @click="openRewardDetail(reward)"
                >
                  <span class="reward-mini-gift" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M20 12v8H4v-8" /><path d="M2 8h20v4H2z" /><path d="M12 8v12" /><path d="M12 8H7.6a2.6 2.6 0 1 1 2.2-4C10.8 5.5 12 8 12 8z" /><path d="M12 8h4.4a2.6 2.6 0 1 0-2.2-4C13.2 5.5 12 8 12 8z" /></svg></span>
                  <strong>#{{ reward.sequence || "-" }}</strong>
                  <small>{{ reward.prize || t("rewardPrize") }}</small>
                  <em>{{ rewardStatusLabel(reward) }}</em>
                </button>
              </div>
              <button class="customer-reward-arrow next" type="button" :aria-label="t('nextPage')" @click="scrollRewardStrip('available', 1)"></button>
            </div>
          </section>

          <section v-if="redeemedRewards.length" class="customer-reward-section redeemed">
            <h3>{{ t("redeemedRewards") }}</h3>
            <div class="customer-reward-scroll-wrap">
              <button class="customer-reward-arrow prev" type="button" :aria-label="t('previousPage')" @click="scrollRewardStrip('redeemed', -1)"></button>
              <div ref="redeemedRewardStrip" class="customer-reward-grid customer-reward-strip">
                <button
                  v-for="reward in redeemedRewards"
                  :key="reward.id"
                  class="customer-reward-card redeemed"
                  type="button"
                  @click="openRewardDetail(reward)"
                >
                  <span class="reward-mini-gift" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M20 12v8H4v-8" /><path d="M2 8h20v4H2z" /><path d="M12 8v12" /><path d="M12 8H7.6a2.6 2.6 0 1 1 2.2-4C10.8 5.5 12 8 12 8z" /><path d="M12 8h4.4a2.6 2.6 0 1 0-2.2-4C13.2 5.5 12 8 12 8z" /></svg></span>
                  <strong>#{{ reward.sequence || "-" }}</strong>
                  <small>{{ reward.prize || t("rewardPrize") }}</small>
                  <em>{{ rewardStatusLabel(reward) }}</em>
                </button>
              </div>
              <button class="customer-reward-arrow next" type="button" :aria-label="t('nextPage')" @click="scrollRewardStrip('redeemed', 1)"></button>
            </div>
          </section>
        </div>
      </article>
    </div>

    <div v-if="selectedReward" class="admin-modal-layer" @click.self="closeRewardDetail">
      <article class="admin-card table-detail-modal customer-reward-detail-modal">
        <button class="admin-tables-close admin-modal-close-btn" type="button" :aria-label="t('cancel')" @click="closeRewardDetail"></button>
        <EsferaLogo :title="t('brandName')" :subtitle="t('brandSubtitle')" />
        <h2>{{ t("rewardPrize") }} #{{ selectedReward.sequence || "-" }}</h2>
        <dl class="customer-reward-detail">
          <div><dt>{{ t("rewardCardNumber") }}</dt><dd>#{{ selectedReward.sequence || "-" }}</dd></div>
          <div><dt>{{ t("rewardPrize") }}</dt><dd>{{ selectedReward.prize || "-" }}</dd></div>
          <div><dt>{{ t("rewardGeneratedAt") }}</dt><dd>{{ formatDate(selectedReward.createdAt) }}</dd></div>
          <div><dt>{{ t("rewardEarnedAt") }}</dt><dd>{{ formatDate(selectedReward.completedAt || selectedReward.createdAt) }}</dd></div>
          <div><dt>{{ t("rewardRedeemedAt") }}</dt><dd>{{ formatDate(selectedReward.redeemedAt) }}</dd></div>
          <div><dt>{{ t("redeemedBy") }}</dt><dd>{{ redeemedByLabel(selectedReward) }}</dd></div>
          <div v-if="selectedReward.tableNumber"><dt>{{ t("tableNumber") }}</dt><dd>{{ selectedReward.tableNumber }}</dd></div>
          <div v-if="selectedReward.orderId"><dt>{{ t("orderDetailsButton") }}</dt><dd>{{ selectedReward.orderId }}</dd></div>
          <div><dt>{{ t("status") }}</dt><dd>{{ rewardStatusLabel(selectedReward) }}</dd></div>
        </dl>
      </article>
    </div>

    <div v-if="editOpen" class="admin-modal-layer" @click.self="closeCustomerEdit">
      <article class="admin-card table-detail-modal staff-form-modal customer-edit-modal">
        <button class="admin-tables-close admin-modal-close-btn" type="button" :aria-label="t('cancel')" @click="closeCustomerEdit"></button>
        <EsferaLogo :title="t('brandName')" :subtitle="t('brandSubtitle')" />
        <h2>{{ t("editProfile") }}</h2>
        <form class="staff-register-form" @submit.prevent="saveCustomerEdit">
          <label>
            {{ t("name") }}
            <input v-model="editForm.name" autocomplete="name" disabled />
          </label>
          <label>
            {{ t("whatsapp") }}
            <input v-model="editForm.phone" autocomplete="tel" placeholder="+55 12 99999-9999" />
          </label>
          <label>
            {{ t("newPassword") }}
            <input v-model="editForm.password" autocomplete="new-password" type="password" placeholder="********" />
          </label>
          <p v-if="editMessage" :class="['admin-form-message', editMessageType]">{{ editMessage }}</p>
          <div class="compact-confirm-actions">
            <button type="button" @click="closeCustomerEdit">{{ t("cancel") }}</button>
            <button class="admin-ok-button" type="submit">{{ t("save") }}</button>
          </div>
        </form>
      </article>
    </div>

    <div v-if="confirmOpen" class="admin-modal-layer compact-confirm-layer" @click.self="confirmOpen = false">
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
import { computed, onMounted, ref, watch } from "vue";
import EsferaLogo from "../../shared/components/EsferaLogo.vue";
import { adminT } from "../services/adminI18nService.js";
import { deleteCustomer, fetchCustomerRewards, searchCustomers, setCustomerAccess, updateCustomer } from "../services/adminCustomerService.js";

defineEmits(["close"]);

const props = defineProps({
  language: { type: String, default: "en" }
});

const query = ref("");
const customers = ref([]);
const selectedCustomer = ref(null);
const rewards = ref([]);
const rewardsOpen = ref(false);
const selectedReward = ref(null);
const rewardPage = ref(0);
const availableRewardStrip = ref(null);
const redeemedRewardStrip = ref(null);
const confirmOpen = ref(false);
const confirmMode = ref("");
const pendingCustomer = ref(null);
const editOpen = ref(false);
const editCustomer = ref(null);
const editForm = ref({ name: "", phone: "", password: "" });
const editMessage = ref("");
const editMessageType = ref("success");
let searchTimer = null;

const filteredCustomers = computed(() => customers.value);
const availableRewards = computed(() => rewards.value.filter(reward => String(reward?.status || "") !== "redeemed"));
const redeemedRewards = computed(() => rewards.value.filter(reward => String(reward?.status || "") === "redeemed"));
const hasCustomerRewards = computed(() => availableRewards.value.length > 0 || redeemedRewards.value.length > 0);
const rewardPages = computed(() => paginate(rewards.value, 8));
const confirmTitle = computed(() => confirmMode.value === "delete" ? t("deleteCustomer") : (pendingCustomer.value?.active === false ? t("unblockCustomer") : t("blockCustomer")));
const confirmText = computed(() => {
  if (confirmMode.value === "delete") return t("confirmDeleteCustomer");
  return pendingCustomer.value?.active === false ? t("confirmUnblockCustomer") : t("confirmBlockCustomer");
});

function readCustomerFocusQuery() {
  try {
    const value = window?.sessionStorage?.getItem("esfera.admin.customerFocusQuery") || "";
    if (value) window?.sessionStorage?.removeItem("esfera.admin.customerFocusQuery");
    return value;
  } catch {
    return "";
  }
}

function t(key) {
  return adminT(props.language, key);
}

function formatDate(value) {
  if (!value) return "-";
  try {
    return new Intl.DateTimeFormat(props.language || "pt", { dateStyle: "short", timeStyle: "short" }).format(new Date(value));
  } catch {
    return String(value).slice(0, 10);
  }
}

function paginate(items, size) {
  const pages = [];
  for (let index = 0; index < items.length; index += size) pages.push(items.slice(index, index + size));
  return pages;
}

function rewardStatusLabel(reward) {
  const status = reward?.status || "available";
  if (status === "redeemed") return t("rewardStatusRedeemed");
  if (status === "expired") return t("rewardStatusExpired");
  if (status === "available") return t("rewardStatusAvailable");
  return t("rewardStatusEarned");
}

function redeemedByLabel(reward) {
  const actor = reward?.redeemedBy;
  if (!actor) return "-";
  const profile = actor.profile === "waiter" ? t("waiter") : t("administrator");
  return `${actor.name || profile} · ${profile}`;
}

async function loadCustomers() {
  customers.value = await searchCustomers(query.value);
}

async function openRewards(customer) {
  selectedCustomer.value = customer;
  rewards.value = await fetchCustomerRewards(customer.id);
  selectedReward.value = null;
  rewardPage.value = 0;
  rewardsOpen.value = true;
}

function closeRewards() {
  rewardsOpen.value = false;
  selectedCustomer.value = null;
  selectedReward.value = null;
  rewards.value = [];
}

function openRewardDetail(reward) {
  selectedReward.value = reward;
}

function closeRewardDetail() {
  selectedReward.value = null;
}

function scrollRewardStrip(type, direction) {
  const element = type === "redeemed" ? redeemedRewardStrip.value : availableRewardStrip.value;
  if (!element) return;
  element.scrollBy({
    left: direction * Math.max(150, Math.round(element.clientWidth * 0.82)),
    behavior: "smooth"
  });
}

function openCustomerEdit(customer) {
  editCustomer.value = customer;
  editForm.value = {
    name: customer?.name || "",
    phone: customer?.phone || customer?.whatsapp || "",
    password: ""
  };
  editMessage.value = "";
  editMessageType.value = "success";
  editOpen.value = true;
}

function closeCustomerEdit() {
  editOpen.value = false;
  editCustomer.value = null;
  editMessage.value = "";
  editForm.value = { name: "", phone: "", password: "" };
}

async function saveCustomerEdit() {
  if (!editCustomer.value?.id) return;
  editMessage.value = "";
  try {
    const updated = await updateCustomer(editCustomer.value.id, {
      phone: editForm.value.phone,
      password: editForm.value.password
    });
    customers.value = customers.value.map(customer => customer.id === updated.id ? updated : customer);
    editCustomer.value = updated;
    editForm.value = { name: updated.name || "", phone: updated.phone || updated.whatsapp || "", password: "" };
    editMessageType.value = "success";
    editMessage.value = t("profileUpdated");
  } catch (error) {
    editMessageType.value = "error";
    editMessage.value = error?.message || t("menuItemError");
  }
}

function askDelete(customer) {
  pendingCustomer.value = customer;
  confirmMode.value = "delete";
  confirmOpen.value = true;
}

function askToggle(customer) {
  pendingCustomer.value = customer;
  confirmMode.value = "toggle";
  confirmOpen.value = true;
}

async function runConfirmAction() {
  const customer = pendingCustomer.value;
  if (!customer) return;
  if (confirmMode.value === "delete") {
    await deleteCustomer(customer.id);
  } else {
    await setCustomerAccess(customer.id, customer.active === false);
  }
  confirmOpen.value = false;
  pendingCustomer.value = null;
  await loadCustomers();
}

function goRewardPage(direction) {
  if (!rewardPages.value.length) return;
  rewardPage.value = (rewardPage.value + direction + rewardPages.value.length) % rewardPages.value.length;
}

watch(query, () => {
  window.clearTimeout(searchTimer);
  searchTimer = window.setTimeout(loadCustomers, 180);
});

onMounted(() => {
  const focusQuery = readCustomerFocusQuery();
  if (focusQuery) query.value = focusQuery;
  loadCustomers();
});
</script>
