import { computed, ref } from "vue";
import { adminModules } from "../data/adminMockData.js";

const ACTIVE_MODULE_KEY = "esfera_admin_active_module";
const OPEN_TABLE_STATE_KEY = "esfera_admin_open_table_state";

export function useAdminModules(initialModule = "dashboard") {
  const activeId = ref(readActiveModule(initialModule));
  const modules = [{ id: "profile", label: "Perfil", icon: "USER", kicker: "Conta" }, ...adminModules];
  const activeModule = computed(() => modules.find(module => module.id === activeId.value) || modules[0]);

  function selectModule(id) {
    activeId.value = id;
    writeActiveModule(id);
  }

  return {
    modules,
    activeId,
    activeModule,
    selectModule
  };
}

function readActiveModule(fallback) {
  try {
    if (window?.sessionStorage?.getItem(OPEN_TABLE_STATE_KEY)) return "dashboard";
    const navigation = window?.performance?.getEntriesByType?.("navigation")?.[0];
    const isReload = navigation?.type === "reload";
    return isReload ? window?.sessionStorage?.getItem(ACTIVE_MODULE_KEY) || fallback : fallback;
  } catch {
    return fallback;
  }
}

function writeActiveModule(id) {
  try {
    window?.sessionStorage?.setItem(ACTIVE_MODULE_KEY, id);
  } catch {}
}
