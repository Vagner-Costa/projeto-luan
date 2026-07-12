import QRCode from "qrcode";

export function buildRewardQrUrl(href, card) {
  const url = new URL(href);
  url.searchParams.set("rewardCode", card.rewardCode);
  url.searchParams.set("rewardCard", String(card.sequence));
  url.searchParams.set("rewardRedeem", "1");
  return url.toString();
}

export function buildRewardQrPayload(card) {
  return `ESFERA-REWARD:${String(card.rewardCode || "").toUpperCase()}:CARD:${Number(card.sequence) || 0}`;
}

export function renderRewardQrCanvas(canvas, value, options) {
  return QRCode.toCanvas(canvas, value, options);
}

export function renderTableQrCanvas(canvas, value, options) {
  return QRCode.toCanvas(canvas, value, options);
}
