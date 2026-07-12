export const BASE_CURRENCY = "USD";

const fallbackRates = {
  USD: 1,
  BRL: 5,
  EUR: 0.92,
  GBP: 0.78,
  CNY: 7.2,
  JPY: 155,
  ARS: 900,
  PYG: 7300
};

const currencyLocales = {
  USD: "en-US",
  BRL: "pt-BR",
  EUR: "de-DE",
  GBP: "en-GB",
  CNY: "zh-CN",
  JPY: "ja-JP",
  ARS: "es-AR",
  PYG: "es-PY"
};

const currencyAliases = {
  CKD: "NZD",
  CUC: "CUP",
  KPW: "USD"
};

export function resolveRestaurantCurrency(restaurantCountry, countries = {}) {
  return resolveCountryCurrency(restaurantCountry, countries);
}

export function resolveCustomerCurrency(customerCountry, countries = {}) {
  return resolveCountryCurrency(customerCountry, countries);
}

export function convertAmount(amount, fromCurrency, toCurrency, exchangeRates = {}) {
  const value = Number(amount || 0);
  const from = normalizeCurrency(fromCurrency);
  const to = normalizeCurrency(toCurrency);
  if (from === to) return value;

  const rates = normalizeExchangeRates(exchangeRates);
  const fromRate = Number(rates[from] || fallbackRates[from] || 1);
  const toRate = Number(rates[to] || fallbackRates[to] || 1);
  const amountInUsd = from === BASE_CURRENCY ? value : value / fromRate;
  return to === BASE_CURRENCY ? amountInUsd : amountInUsd * toRate;
}

export function formatCurrency(amount, currency, locale) {
  const normalizedCurrency = normalizeCurrency(currency);
  if (normalizedCurrency === BASE_CURRENCY) {
    return `US$ ${Number(amount || 0).toFixed(2)}`;
  }
  const resolvedLocale = locale || currencyLocales[normalizedCurrency] || "en-US";
  try {
    return new Intl.NumberFormat(resolvedLocale, {
      style: "currency",
      currency: normalizedCurrency
    }).format(Number(amount || 0));
  } catch {
    return `${normalizedCurrency} ${Number(amount || 0).toFixed(2)}`;
  }
}

export function getCustomerPriceDisplay(amount, restaurantCurrency, customerCurrency, options = {}) {
  const exchangeRates = options.exchangeRates || {};
  const restaurantLocale = options.restaurantLocale || options.locale;
  const customerLocale = options.customerLocale || options.locale;
  const sourceCurrency = normalizeCurrency(options.sourceCurrency || restaurantCurrency);
  const payableAmount = convertAmount(amount, sourceCurrency, restaurantCurrency, exchangeRates);
  const usdAmount = convertAmount(payableAmount, restaurantCurrency, BASE_CURRENCY, exchangeRates);
  const customerAmount = convertAmount(payableAmount, restaurantCurrency, customerCurrency, exchangeRates);

  return {
    payable: createDisplayValue(payableAmount, restaurantCurrency, restaurantLocale, false),
    usd: createDisplayValue(usdAmount, BASE_CURRENCY, "en-US", true),
    customer: createDisplayValue(customerAmount, customerCurrency, customerLocale, true)
  };
}

export function getBackofficePriceDisplay(amount, restaurantCurrency, options = {}) {
  const exchangeRates = options.exchangeRates || {};
  const locale = options.locale;
  const sourceCurrency = normalizeCurrency(options.sourceCurrency || restaurantCurrency);
  const payableAmount = convertAmount(amount, sourceCurrency, restaurantCurrency, exchangeRates);
  const usdAmount = convertAmount(payableAmount, restaurantCurrency, BASE_CURRENCY, exchangeRates);

  return {
    payable: createDisplayValue(payableAmount, restaurantCurrency, locale, false),
    usd: createDisplayValue(usdAmount, BASE_CURRENCY, "en-US", true)
  };
}

export function getCustomerPriceDisplayFromBase(amountUsd, restaurantCurrency, customerCurrency, options = {}) {
  return getCustomerPriceDisplay(amountUsd, restaurantCurrency, customerCurrency, {
    ...options,
    sourceCurrency: BASE_CURRENCY
  });
}

export function getBackofficePriceDisplayFromBase(amountUsd, restaurantCurrency, options = {}) {
  return getBackofficePriceDisplay(amountUsd, restaurantCurrency, {
    ...options,
    sourceCurrency: BASE_CURRENCY
  });
}

export function createCurrencySnapshot({
  amount,
  restaurantCurrency,
  customerCurrency,
  customerCountry,
  restaurantCountry,
  exchangeRates = {},
  sourceCurrency
}) {
  const display = getCustomerPriceDisplay(amount, restaurantCurrency, customerCurrency, { exchangeRates, sourceCurrency });
  return {
    originalAmount: display.payable.amount,
    restaurantCurrency: display.payable.currency,
    usdApproxAmount: display.usd.amount,
    customerCurrency: display.customer.currency,
    customerApproxAmount: display.customer.amount,
    exchangeRateSnapshot: normalizeExchangeRates(exchangeRates),
    exchangeRateDate: new Date().toISOString(),
    customerCountry,
    restaurantCountry
  };
}

export function renderCustomerPrice(display) {
  return getUniqueCurrencyDisplays([
    display.payable,
    display.usd,
    display.customer
  ]).map((item, index) => index === 0 || !item.approximate ? item.label : `≈ ${item.label}`).join(" · ");
}

export function renderBackofficePrice(display) {
  return getUniqueCurrencyDisplays([
    display.payable,
    display.usd
  ]).map((item, index) => index === 0 || !item.approximate ? item.label : `≈ ${item.label}`).join(" · ");
}

function resolveCountryCurrency(countryCode, countries) {
  const code = String(countryCode || "").toUpperCase();
  const country = Array.isArray(countries)
    ? countries.find(item => item.code === code)
    : countries[code];
  return normalizeCurrency(country?.currency || BASE_CURRENCY);
}

function createDisplayValue(amount, currency, locale, approximate) {
  const normalizedCurrency = normalizeCurrency(currency);
  return {
    amount,
    currency: normalizedCurrency,
    label: formatCurrency(amount, normalizedCurrency, locale),
    approximate
  };
}

function normalizeCurrency(currency) {
  const code = String(currency || BASE_CURRENCY).toUpperCase();
  return currencyAliases[code] || code;
}

function normalizeExchangeRates(exchangeRates = {}) {
  return {
    ...fallbackRates,
    ...exchangeRates,
    USD: 1
  };
}

function getUniqueCurrencyDisplays(items) {
  const seen = new Set();
  return items.filter(item => {
    const currency = normalizeCurrency(item?.currency);
    if (seen.has(currency)) return false;
    seen.add(currency);
    return true;
  });
}
