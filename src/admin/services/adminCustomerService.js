async function requestAdminCustomerApi(path, options = {}) {
  const response = await fetch(path, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {})
    }
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(payload.error || "Erro ao acessar clientes.");
  return payload;
}

export async function searchCustomers(query = "") {
  const params = new URLSearchParams();
  if (query) params.set("q", query);
  return requestAdminCustomerApi(`/api/admin/customers${params.toString() ? `?${params}` : ""}`, {
    cache: "no-store"
  });
}

export async function setCustomerAccess(customerId, active) {
  return requestAdminCustomerApi(`/api/admin/customers/${encodeURIComponent(customerId)}`, {
    method: "PATCH",
    body: JSON.stringify({ active })
  });
}

export async function updateCustomer(customerId, payload = {}) {
  return requestAdminCustomerApi(`/api/admin/customers/${encodeURIComponent(customerId)}`, {
    method: "PATCH",
    body: JSON.stringify(payload)
  });
}

export async function deleteCustomer(customerId) {
  return requestAdminCustomerApi(`/api/admin/customers/${encodeURIComponent(customerId)}`, {
    method: "DELETE"
  });
}

export async function fetchCustomerRewards(customerId) {
  return requestAdminCustomerApi(`/api/admin/customers/${encodeURIComponent(customerId)}/rewards`, {
    cache: "no-store"
  });
}

export async function requestCustomerPasswordReset(customerId) {
  return requestAdminCustomerApi(`/api/admin/customers/${encodeURIComponent(customerId)}`, {
    method: "PATCH",
    body: JSON.stringify({ resetPassword: true })
  });
}
