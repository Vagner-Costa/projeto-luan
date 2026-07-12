export async function fetchClosedCommandRecords() {
  const response = await fetch("/api/admin/closed-commands", { cache: "no-store" });
  const payload = await response.json().catch(() => []);
  if (!response.ok) throw new Error(payload.error || "Erro ao acessar relatorios.");
  return Array.isArray(payload) ? payload : [];
}
