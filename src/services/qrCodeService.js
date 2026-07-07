import QRCode from "qrcode";

export function buildRewardQrUrl(href, card) {
  const url = new URL(href);
  url.searchParams.set("rewardCode", card.rewardCode);
  url.searchParams.set("rewardCard", String(card.sequence));
  return url.toString();
}

export function renderRewardQrCanvas(canvas, value, options) {
  return QRCode.toCanvas(canvas, value, options);
}

