export function convertUsdPrice(amount, rate = 1) {
  return Number(amount || 0) * Number(rate || 1);
}

