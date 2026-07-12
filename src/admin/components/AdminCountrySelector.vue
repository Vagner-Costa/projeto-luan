<template>
  <div class="country-select admin-country-widget" :class="{ open }">
    <div class="country-select-label">{{ labelText }}</div>
    <div class="country-control-row">
      <button class="country-search" type="button" @click.stop="toggle">
        <span class="country-selected-primary"><img class="admin-country-flag-img" :src="countryFlagSrc(selectedCountry)" :alt="selectedCountry?.code || 'BR'" /> {{ selectedCountry?.nativeName || selectedCountry?.label || "Brasil" }}</span>
        <span class="country-selected-secondary">{{ secondaryLabel(selectedCountry) }}</span>
      </button>
    </div>
    <div v-if="open" class="country-list" @click.stop>
      <input
        ref="inputRef"
        :value="query"
        type="search"
        inputmode="search"
        class="country-filter-input"
        :placeholder="searchPlaceholder"
        autocomplete="off"
        @input="updateQuery"
        @keyup="updateQuery"
      />
      <div class="country-options">
        <button
          v-for="country in filteredCountries"
          :key="country.code"
          :class="{ active: country.code === modelValue }"
          type="button"
          @click="selectCountry(country.code)"
        >
          <span class="country-option-label">
            <strong><img class="admin-country-flag-img" :src="countryFlagSrc(country)" :alt="country.code" /> {{ country.nativeName || country.label }}</strong>
            <span>{{ secondaryLabel(country) }}</span>
          </span>
          <small>{{ country.currency }}</small>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from "vue";
import { countryFlagImage, normalizeAdminSearch } from "../services/adminLocaleService.js";

const props = defineProps({
  modelValue: { type: String, default: "" },
  countries: { type: Array, required: true },
  language: { type: String, default: "en" },
  label: { type: String, default: "Country" },
  searchPlaceholder: { type: String, default: "Search country..." }
});
const emit = defineEmits(["update:modelValue", "change"]);

const open = ref(false);
const query = ref("");
const inputRef = ref(null);

const selectedCountry = computed(() => props.countries.find(country => country.code === props.modelValue) || props.countries[0]);
const labelText = computed(() => {
  const text = props.label || "Country";
  return normalizeAdminSearch(text) === "country" ? "Country" : `Country/${text}`;
});
const filteredCountries = computed(() => {
  const normalizedQuery = normalizeAdminSearch(query.value);
  return props.countries
    .filter(country => {
      if (!normalizedQuery) return true;
      return normalizeAdminSearch([
        country.code,
        country.nativeName,
        country.englishName,
        country.label,
        country.localLabel,
        country.currency,
        ...(country.searchTerms || []),
        ...Object.values(country.localizedNames || {})
      ].filter(Boolean).join(" ")).includes(normalizedQuery);
    });
});

function secondaryLabel(country) {
  if (!country) return "";
  const localized = country.localizedNames?.[props.language] || country.localizedNames?.en || country.label || country.englishName;
  return normalizeAdminSearch(localized) === normalizeAdminSearch(country.englishName)
    ? country.englishName
    : `${localized} - ${country.englishName}`;
}

function toggle() {
  open.value = !open.value;
}

function updateQuery(event) {
  query.value = event?.target?.value || "";
}

function selectCountry(code) {
  emit("update:modelValue", code);
  emit("change", code);
  query.value = "";
  open.value = false;
}

function countryFlagSrc(country) {
  return countryFlagImage(country?.code || "BR");
}
</script>
