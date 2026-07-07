export function createCountryCodeSet(csv) {
  return new Set(String(csv || "").split(",").filter(Boolean));
}

export function isCountrySelectable(countryCodes, code) {
  return countryCodes.has(String(code || "").toUpperCase());
}

