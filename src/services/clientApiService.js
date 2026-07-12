async function request(path, options = {}) {
  try {
    const response = await fetch(path, {
      headers: { "Content-Type": "application/json", ...(options.headers || {}) },
      ...options
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) return { ok: false, status: response.status, ...data };
    return data;
  } catch (error) {
    console.warn("[client-api]", path, error.message);
    return null;
  }
}

export function sendClientOrder(payload) {
  return request("/api/orders", {
    method: "POST",
    body: JSON.stringify(payload)
  });
}

export function sendWaiterCall(payload) {
  return request("/api/waiter-calls", {
    method: "POST",
    body: JSON.stringify(payload)
  });
}

export function sendBillRequest(payload) {
  return request("/api/bill-requests", {
    method: "POST",
    body: JSON.stringify(payload)
  });
}

export function syncClientCustomer(payload) {
  return request("/api/customers", {
    method: "POST",
    body: JSON.stringify(payload)
  });
}

export function redeemRewardTicket(ticket) {
  return request(`/api/rewards/${encodeURIComponent(ticket)}/redeem`, {
    method: "POST"
  });
}

export function fetchRedeemedRewardTickets() {
  return request("/api/rewards/redeemed", {
    method: "GET"
  });
}
