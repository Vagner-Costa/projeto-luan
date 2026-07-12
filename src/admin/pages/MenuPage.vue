<template>
  <section class="admin-menu-page staff-immersive-page">
    <article class="admin-card admin-menu-frame">
      <button class="admin-tables-close admin-menu-close" type="button" :aria-label="t('cancel')" @click="$emit('close')"></button>
      <EsferaLogo :title="t('brandName')" :subtitle="t('brandSubtitle')" />

      <div class="menu-page-actions">
        <button class="auth-primary-btn staff-add-btn" type="button" @click="openAddModal">{{ t("addMenuItem") }}</button>
        <button class="auth-primary-btn staff-add-btn" type="button" @click="categoryModalOpen = true">{{ t("createCategory") }}</button>
      </div>

      <div class="menu-category-picker" @click.stop>
        <button class="menu-category-trigger" type="button" :style="{ '--category-color': selectedCategoryColor }" @click="toggleCategoryPicker">
          <span>{{ selectedCategoryLabel }}</span>
          <b>⌄</b>
        </button>
        <div v-if="categoryPickerOpen" class="menu-category-dropdown">
          <button type="button" @click="selectCategory('all')"><i></i>{{ t("allCategories") }}</button>
          <button
            v-for="category in activeCategories"
            :key="category.id"
            type="button"
            :style="{ '--category-color': category.color }"
            @click="selectCategory(category.id)"
          ><i></i>{{ getCategoryLabel(category) }}</button>
        </div>
      </div>

      <section class="staff-card-carousel menu-card-carousel">
        <div
          v-if="products.length"
          class="staff-card-grid menu-product-grid"
          @touchstart.passive="startSwipe"
          @touchend.passive="finishSwipe"
        >
          <template v-for="product in visibleProducts" :key="product.id">
            <span v-if="product.placeholder" class="staff-user-card menu-product-card placeholder" aria-hidden="true"></span>
            <button
              v-else
              class="staff-user-card menu-product-card"
              :class="{ blocked: !product.available }"
              :style="{ '--category-color': getCategory(product.category)?.color || '#d7a84f' }"
              type="button"
              @click="openEditModal(product)"
            >
              <span class="menu-dish-icon" aria-hidden="true">
                <svg viewBox="0 0 96 52" focusable="false">
                  <path class="dish-fork" d="M16 7v15M22 7v15M28 7v15M22 22v23M14 22h16" />
                  <circle class="dish-plate" cx="48" cy="26" r="17" />
                  <circle class="dish-plate-inner" cx="48" cy="26" r="9" />
                  <path class="dish-knife" d="M78 7c7 8 7 20 0 27v11M78 7v38" />
                </svg>
              </span>
              <strong>{{ getProductName(product) }}</strong>
              <small>{{ product.sku }} · {{ getCategoryLabel(getCategory(product.category)) || product.category }}</small>
              <em class="menu-product-status">
                <span>{{ product.available ? t("available") : t("unavailable") }}</span>
                <span class="menu-product-stock">{{ product.available ? getProductStock(product) : 0 }}</span>
              </em>
            </button>
          </template>
        </div>

        <div v-if="productPages.length > 1" class="table-carousel-controls staff-carousel-controls">
          <button class="table-carousel-arrow table-carousel-arrow-prev" type="button" :aria-label="t('previousPage')" @click="goPage(-1)"></button>
          <div class="table-page-dots">
            <button
              v-for="(_, index) in productPages"
              :key="index"
              type="button"
              :class="{ active: productPage === index }"
              @click="productPage = index"
            >
              {{ index + 1 }}
            </button>
          </div>
          <button class="table-carousel-arrow table-carousel-arrow-next" type="button" :aria-label="t('nextPage')" @click="goPage(1)"></button>
        </div>
        <p v-else-if="!products.length" class="staff-empty">{{ t("noMenuItems") }}</p>
      </section>
    </article>

    <div v-if="modalOpen" class="admin-modal-layer" @click.self="closeModal">
      <article class="admin-card table-detail-modal staff-form-modal menu-form-modal">
        <button class="admin-tables-close admin-modal-close-btn" type="button" :aria-label="t('cancel')" @click="closeModal"></button>
        <EsferaLogo :title="t('brandName')" :subtitle="t('brandSubtitle')" />
        <h2>{{ editingProduct ? t("editMenuItem") : t("addMenuItem") }}</h2>
        <dl v-if="editingProduct" class="staff-detail-summary">
          <div><dt>{{ t("status") }}</dt><dd><span>{{ form.quantity > 0 ? t("available") : t("unavailable") }}</span><span class="staff-status-actions">
            <button class="staff-icon-btn delete" type="button" :aria-label="t('deleteMenuItem')" @click="askDelete(editingProduct)">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12"></path><path d="M18 6L6 18"></path></svg>
            </button>
            <button class="staff-icon-btn lock" :class="{ locked: form.quantity <= 0 }" type="button" :aria-label="form.quantity > 0 ? t('markUnavailable') : t('markAvailable')" @click="askToggleAvailability">
              <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6.5" y="10.5" width="11" height="9" rx="2.2"></rect><path d="M8.5 10.5V8.4a3.5 3.5 0 0 1 7 0v2.1"></path><path d="M12 14.1v2.4"></path></svg>
            </button>
          </span></dd></div>
        </dl>

        <form class="staff-register-form menu-register-form" @submit.prevent="submitProduct">
          <label>{{ t("dishName") }}<input v-model="form.name" autocomplete="off" /></label>
          <label class="menu-form-category-field">{{ t("category") }}
            <button class="menu-category-trigger form-trigger" type="button" :style="{ '--category-color': formCategoryColor }" @click.stop="formCategoryOpen = !formCategoryOpen">
              <span>{{ formCategoryLabel }}</span>
              <b>⌄</b>
            </button>
            <div v-if="formCategoryOpen" class="menu-category-dropdown form-dropdown" @click.stop>
              <button
                v-for="category in activeCategories"
                :key="category.id"
                type="button"
                :style="{ '--category-color': category.color }"
                @click="selectFormCategory(category.id)"
              ><i></i>{{ getCategoryLabel(category) }}</button>
            </div>
          </label>
          <label>{{ t("availableQuantity") }}<input v-model.number="form.quantity" inputmode="numeric" type="number" min="0" /></label>
          <label>{{ t("dishPrice") }}<input v-model.number="form.priceUSD" inputmode="decimal" type="number" min="0" step="0.01" /></label>
          <label>{{ t("dishDescription") }}<textarea v-model="form.description"></textarea></label>
          <label>{{ t("ingredients") }}<textarea v-model="form.ingredientsText"></textarea></label>
          <label>{{ t("pairing") }}<textarea v-model="form.pairing"></textarea></label>
          <label>{{ t("intolerance") }}<textarea v-model="form.intolerance"></textarea></label>

          <label class="menu-upload-field">{{ t("dishPhotos") }}
            <input type="file" accept="image/*" multiple @change="handleImages" />
            <small>{{ form.images.length }}/3</small>
          </label>
          <label class="menu-upload-field">{{ t("dishVideo") }}
            <input type="file" accept="video/*" @change="handleVideo" />
            <small>{{ form.video ? "1/1" : "0/1" }}</small>
          </label>

          <p v-if="message" :class="['admin-form-message', messageType]">{{ message }}</p>
          <div class="compact-confirm-actions">
            <button type="button" @click="closeModal">{{ t("cancel") }}</button>
            <button class="admin-ok-button" type="submit">{{ t("save") }}</button>
          </div>
        </form>
      </article>
    </div>

    <div v-if="categoryModalOpen" class="admin-modal-layer compact-confirm-layer" @click.self="categoryModalOpen = false">
      <article class="admin-card compact-confirm-modal menu-category-modal">
        <button class="admin-tables-close admin-modal-close-btn" type="button" :aria-label="t('cancel')" @click="categoryModalOpen = false"></button>
        <EsferaLogo :title="t('brandName')" :subtitle="t('brandSubtitle')" />
        <h2>{{ t("createCategory") }}</h2>
        <label>{{ t("category") }}<input v-model="categoryForm.name" autocomplete="off" /></label>
        <div class="menu-category-color-picker">
          <span :style="{ background: categoryForm.color }"></span>
          <input v-model="categoryForm.color" type="color" :aria-label="t('categoryColor')" />
          <strong>{{ categoryForm.color }}</strong>
        </div>
        <div class="menu-category-sort-list">
          <button
            v-for="category in activeCategories"
            :key="category.id"
            class="menu-category-sort-item"
            type="button"
            draggable="false"
            :data-category-id="category.id"
            :class="{ dragging: categoryDrag.sourceId === category.id && categoryDrag.active, 'drop-target': categoryDrag.targetId === category.id }"
            :style="categoryDragStyle(category, { '--category-color': category.color })"
            @click="handleCategorySortClick(category)"
            @pointerdown="startCategoryPointer(category.id, $event)"
          >
            <span class="category-drag-handle" aria-hidden="true"></span>
            <i :style="{ background: category.color }"></i>
            <strong>{{ getCategoryLabel(category) }}</strong>
            <em>{{ t("moveCategory") }}</em>
            <span class="category-delete-btn" role="button" tabindex="0" :aria-label="t('deleteCategory')" @click.stop="askDeleteCategory(category)" @keydown.enter.stop.prevent="askDeleteCategory(category)"></span>
          </button>
        </div>
        <div class="compact-confirm-actions">
          <button type="button" @click="categoryModalOpen = false">{{ t("cancel") }}</button>
          <button class="admin-ok-button" type="button" @click="saveCategory">{{ t("save") }}</button>
        </div>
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
import { computed, onBeforeUnmount, onMounted, reactive, ref } from "vue";
import EsferaLogo from "../../shared/components/EsferaLogo.vue";
import { adminT } from "../services/adminI18nService.js";
import { deleteMenuCategory, deleteMenuItem, fetchMenuDraft, saveMenuCategoriesOrder, saveMenuCategory, saveMenuItem, uploadMenuAsset } from "../services/adminMenuService.js";

const props = defineProps({
  language: { type: String, default: "en" }
});

defineEmits(["close"]);

const products = ref([]);
const categories = ref([]);
const selectedCategory = ref("all");
const categoryPickerOpen = ref(false);
const formCategoryOpen = ref(false);
const categoryModalOpen = ref(false);
const categoryForm = reactive({ name: "", color: "#d7a84f" });
const DEFAULT_CATEGORY_KEYS = {
  starters: "starterItem",
  mains: "mainItem",
  desserts: "dessertCategory",
  drinks: "drinkItem"
};
const productPage = ref(0);
const modalOpen = ref(false);
const editingProduct = ref(null);
const confirmOpen = ref(false);
const confirmMode = ref("");
const pendingProduct = ref(null);
const pendingCategory = ref(null);
const categoryDrag = reactive({
  active: false,
  sourceId: "",
  targetId: "",
  startX: 0,
  startY: 0,
  x: 0,
  y: 0,
  moved: false,
  pointerId: null
});
const message = ref("");
const messageType = ref("success");
const form = reactive(createEmptyForm());
let swipeStartX = 0;
let swipeStartY = 0;
let menuSyncTimer = null;
let menuDraftSignature = "";

const activeCategories = computed(() => categories.value.filter(category => category.active !== false));
const filteredProducts = computed(() => selectedCategory.value === "all" ? products.value : products.value.filter(product => product.category === selectedCategory.value));
const productPages = computed(() => paginateProducts(filteredProducts.value, 8));
const visibleProducts = computed(() => productPages.value[productPage.value] || []);
const selectedCategoryLabel = computed(() => selectedCategory.value === "all" ? t("allCategories") : getCategoryLabel(getCategory(selectedCategory.value)) || t("allCategories"));
const selectedCategoryColor = computed(() => selectedCategory.value === "all" ? "#d7a84f" : getCategory(selectedCategory.value)?.color || "#d7a84f");
const formCategoryLabel = computed(() => getCategoryLabel(getCategory(form.category)) || t("category"));
const formCategoryColor = computed(() => getCategory(form.category)?.color || "#d7a84f");
const confirmTitle = computed(() => confirmMode.value === "availability"
  ? (form.quantity > 0 ? t("markUnavailable") : t("markAvailable"))
  : confirmMode.value === "category"
    ? t("deleteCategory")
    : t("deleteMenuItem"));
const confirmText = computed(() => {
  if (confirmMode.value === "availability") {
    return form.quantity > 0 ? t("confirmUnavailableDish") : t("confirmAvailableDish");
  }
  if (confirmMode.value === "category") {
    return t("confirmDeleteCategory").replace("{name}", getCategoryLabel(pendingCategory.value) || "");
  }
  return t("confirmDeleteMenuItem").replace("{name}", getProductName(pendingProduct.value) || "");
});

function t(key) {
  return adminT(props.language, key);
}

function getLocalizedText(texts, field, fallback = "") {
  if (!texts || typeof texts !== "object") return fallback;
  return texts[props.language]?.[field]
    || texts.en?.[field]
    || texts.pt?.[field]
    || fallback;
}

function getProductName(product) {
  if (!product) return "";
  return getLocalizedText(product.texts, "name", product.name || product.itemName || product.id || "");
}

function getCategoryLabel(category) {
  if (!category) return "";
  const translationKey = DEFAULT_CATEGORY_KEYS[category.id];
  return translationKey ? t(translationKey) : category.name;
}

async function loadProducts() {
  const draft = await fetchMenuDraft();
  products.value = draft.products || [];
  categories.value = draft.categories || [];
  menuDraftSignature = getMenuDraftSignature(draft);
}

function getMenuDraftSignature(draft = { products: products.value, categories: categories.value }) {
  return JSON.stringify({
    categories: (draft.categories || []).map(category => ({
      id: category.id,
      name: category.name,
      color: category.color,
      active: category.active !== false
    })),
    products: (draft.products || []).map(product => ({
      id: product.id,
      sku: product.sku,
      category: product.category,
      quantity: product.quantity,
      available: product.available !== false,
      priceUSD: product.priceUSD,
      updatedAt: product.updatedAt || ""
    }))
  });
}

async function refreshProductsFromApi() {
  const draft = await fetchMenuDraft();
  const nextSignature = getMenuDraftSignature(draft);
  if (nextSignature === menuDraftSignature) return;
  menuDraftSignature = nextSignature;
  products.value = draft.products || [];
  categories.value = draft.categories || [];
  if (productPage.value >= productPages.value.length) productPage.value = Math.max(0, productPages.value.length - 1);
  if (selectedCategory.value !== "all" && !categories.value.some(category => category.id === selectedCategory.value && category.active !== false)) {
    selectedCategory.value = "all";
  }
  if (editingProduct.value) {
    const refreshed = products.value.find(product => product.id === editingProduct.value.id);
    if (refreshed) editingProduct.value = refreshed;
  }
}

function closePickers() {
  categoryPickerOpen.value = false;
  formCategoryOpen.value = false;
}

function toggleCategoryPicker() {
  categoryPickerOpen.value = !categoryPickerOpen.value;
}

function selectCategory(categoryId) {
  selectedCategory.value = categoryId;
  productPage.value = 0;
  categoryPickerOpen.value = false;
}

function selectFormCategory(categoryId) {
  form.category = categoryId;
  formCategoryOpen.value = false;
}

function handleCategorySortClick(category) {
  if (categoryDrag.moved) return;
  selectedCategory.value = category.id;
}

function openAddModal() {
  editingProduct.value = null;
  Object.assign(form, createEmptyForm());
  message.value = "";
  modalOpen.value = true;
}

function openEditModal(product) {
  editingProduct.value = product;
  Object.assign(form, {
    ...createEmptyForm(),
    ...product,
    images: [...(product.images || [])],
    video: product.video || null
  });
  message.value = "";
  modalOpen.value = true;
}

function closeModal() {
  modalOpen.value = false;
  editingProduct.value = null;
  message.value = "";
}

async function submitProduct() {
  try {
    const saved = await saveMenuItem({
      ...form,
      id: editingProduct.value?.id || form.id,
      sku: editingProduct.value?.sku || form.sku,
      createdAt: editingProduct.value?.createdAt || form.createdAt
    });
    const index = products.value.findIndex(item => item.id === saved.id);
    products.value = index >= 0
      ? products.value.map(item => item.id === saved.id ? saved : item)
      : [...products.value, saved];
    message.value = t("menuItemSaved");
    messageType.value = "success";
    window.setTimeout(closeModal, 220);
  } catch (error) {
    message.value = error.message || t("menuItemError");
    messageType.value = "error";
  }
}

function askToggleAvailability() {
  confirmMode.value = "availability";
  pendingProduct.value = editingProduct.value;
  confirmOpen.value = true;
}

function toggleAvailability() {
  form.quantity = Number(form.quantity || 0) > 0 ? 0 : 1;
}

function askDelete(product) {
  pendingProduct.value = product;
  confirmMode.value = "delete";
  confirmOpen.value = true;
}

async function runConfirmAction() {
  if (confirmMode.value === "availability") {
    toggleAvailability();
    if (editingProduct.value) {
      const saved = await saveMenuItem({
        ...editingProduct.value,
        quantity: form.quantity,
        available: Number(form.quantity || 0) > 0
      });
      products.value = products.value.map(item => item.id === saved.id ? saved : item);
      editingProduct.value = saved;
    }
    confirmOpen.value = false;
    return;
  }
  if (confirmMode.value === "category") {
    await removeCategory();
    return;
  }
  await deleteProduct();
}

function moveCategoryBefore(sourceId, targetId) {
  if (!sourceId || !targetId || sourceId === targetId) return;
  const list = [...categories.value];
  const sourceIndex = list.findIndex(category => category.id === sourceId);
  const targetIndex = list.findIndex(category => category.id === targetId);
  if (sourceIndex < 0 || targetIndex < 0) return;
  [list[sourceIndex], list[targetIndex]] = [list[targetIndex], list[sourceIndex]];
  categories.value = list;
  productPage.value = 0;
}

function startCategoryPointer(categoryId, event) {
  if (event.target?.closest?.(".category-delete-btn")) return;
  event.preventDefault?.();
  window.getSelection?.()?.removeAllRanges?.();
  document.body.classList.add("category-dragging-active");
  categoryDrag.active = true;
  categoryDrag.sourceId = categoryId;
  categoryDrag.targetId = "";
  categoryDrag.startX = event.clientX || 0;
  categoryDrag.startY = event.clientY || 0;
  categoryDrag.x = 0;
  categoryDrag.y = 0;
  categoryDrag.moved = false;
  categoryDrag.pointerId = event.pointerId;
  event.currentTarget?.setPointerCapture?.(event.pointerId);
  window.addEventListener("pointermove", moveCategoryPointer);
  window.addEventListener("pointerup", finishCategoryPointer, { once: true });
  window.addEventListener("pointercancel", cancelCategoryPointer, { once: true });
}

function moveCategoryPointer(event) {
  if (!categoryDrag.active) return;
  categoryDrag.x = (event.clientX || 0) - categoryDrag.startX;
  categoryDrag.y = (event.clientY || 0) - categoryDrag.startY;
  if (Math.abs(categoryDrag.x) + Math.abs(categoryDrag.y) > 12) {
    categoryDrag.moved = true;
    event.preventDefault?.();
  }
  categoryDrag.targetId = findCategoryDropTarget(event.clientX || 0, event.clientY || 0, categoryDrag.sourceId);
}

async function finishCategoryPointer(event) {
  if (!categoryDrag.active) return;
  moveCategoryPointer(event);
  const sourceId = categoryDrag.sourceId;
  const targetId = categoryDrag.targetId;
  const moved = categoryDrag.moved;
  resetCategoryDrag();
  if (moved && targetId) moveCategoryBefore(sourceId, targetId);
}

function findCategoryDropTarget(clientX, clientY, sourceId) {
  const elements = document.elementsFromPoint(clientX, clientY);
  const target = elements
    .map(element => element.closest?.(".menu-category-sort-item"))
    .find(element => element?.dataset?.categoryId && element.dataset.categoryId !== sourceId);
  return target?.dataset?.categoryId || "";
}

function cancelCategoryPointer(event) {
  resetCategoryDrag();
}

function resetCategoryDrag() {
  window.removeEventListener("pointermove", moveCategoryPointer);
  document.body.classList.remove("category-dragging-active");
  categoryDrag.active = false;
  categoryDrag.sourceId = "";
  categoryDrag.targetId = "";
  categoryDrag.x = 0;
  categoryDrag.y = 0;
  categoryDrag.pointerId = null;
  window.setTimeout(() => {
    categoryDrag.moved = false;
  }, 0);
}

function categoryDragStyle(category, baseStyle = {}) {
  if (!categoryDrag.active || categoryDrag.sourceId !== category.id) return baseStyle;
  return {
    ...baseStyle,
    transform: `translate(${categoryDrag.x}px, ${categoryDrag.y}px) scale(1.025)`,
    zIndex: 24
  };
}

function askDeleteCategory(category) {
  pendingCategory.value = category;
  confirmMode.value = "category";
  confirmOpen.value = true;
}

async function removeCategory() {
  if (!pendingCategory.value) return;
  categories.value = await deleteMenuCategory(pendingCategory.value.id);
  if (selectedCategory.value === pendingCategory.value.id) selectedCategory.value = "all";
  if (form.category === pendingCategory.value.id) form.category = activeCategories.value[0]?.id || "starters";
  pendingCategory.value = null;
  confirmOpen.value = false;
}

async function deleteProduct() {
  if (!pendingProduct.value) return;
  products.value = await deleteMenuItem(pendingProduct.value.id);
  confirmOpen.value = false;
  if (editingProduct.value?.id === pendingProduct.value.id) closeModal();
  pendingProduct.value = null;
}

async function handleImages(event) {
  const files = Array.from(event.target.files || []).slice(0, 3);
  const uploads = await Promise.all(files.map(uploadMenuAsset));
  form.images = uploads.map(upload => upload.url);
}

async function handleVideo(event) {
  const file = Array.from(event.target.files || [])[0];
  const upload = file ? await uploadMenuAsset(file) : null;
  form.video = upload ? { type: "video", src: upload.url, poster: form.images[0] || "" } : null;
}

async function saveCategory() {
  if (categoryForm.name.trim()) {
    categories.value = await saveMenuCategory({ name: categoryForm.name.trim(), color: categoryForm.color });
  }
  categories.value = await saveMenuCategoriesOrder(categories.value);
  categoryForm.name = "";
  categoryModalOpen.value = false;
}

function getCategory(categoryId) {
  return categories.value.find(category => category.id === categoryId) || null;
}

function getProductStock(product) {
  const quantity = Math.floor(Number(product?.quantity ?? 0));
  return Number.isFinite(quantity) ? Math.max(0, quantity) : 0;
}

function paginateProducts(list, pageSize) {
  const pages = [];
  for (let index = 0; index < list.length; index += pageSize) {
    const page = list.slice(index, index + pageSize);
    while (page.length < pageSize) page.push({ id: `menu-placeholder-${index}-${page.length}`, placeholder: true });
    pages.push(page);
  }
  return pages;
}

function goPage(direction) {
  if (productPages.value.length <= 1) return;
  const total = productPages.value.length;
  productPage.value = (productPage.value + direction + total) % total;
}

function startSwipe(event) {
  const touch = event.changedTouches?.[0];
  swipeStartX = touch?.clientX || 0;
  swipeStartY = touch?.clientY || 0;
}

function finishSwipe(event) {
  const touch = event.changedTouches?.[0];
  if (!touch) return;
  const deltaX = touch.clientX - swipeStartX;
  const deltaY = touch.clientY - swipeStartY;
  if (Math.abs(deltaX) > 42 && Math.abs(deltaX) > Math.abs(deltaY) * 1.4) {
    goPage(deltaX < 0 ? 1 : -1);
  }
}

function createEmptyForm() {
  return {
    id: "",
    sku: "",
    name: "",
    category: "starters",
    quantity: 1,
    description: "",
    priceUSD: 0,
    ingredientsText: "",
    pairing: "",
    intolerance: "",
    images: [],
    video: null
  };
}

onMounted(() => {
  loadProducts();
  document.addEventListener("click", closePickers);
  menuSyncTimer = window.setInterval(() => {
    if (document.hidden) return;
    void refreshProductsFromApi();
  }, 5000);
  window.addEventListener("focus", refreshProductsFromApi);
  document.addEventListener("visibilitychange", handleMenuVisibility);
});

onBeforeUnmount(() => {
  document.removeEventListener("click", closePickers);
  if (menuSyncTimer) window.clearInterval(menuSyncTimer);
  window.removeEventListener("focus", refreshProductsFromApi);
  document.removeEventListener("visibilitychange", handleMenuVisibility);
});

function handleMenuVisibility() {
  if (!document.hidden) void refreshProductsFromApi();
}
</script>
