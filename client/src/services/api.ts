const API_URL = import.meta.env.VITE_API_URL ?? "";

export async function apiFetch<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  // A. réponse en erreur (statut hors 200-299)
  if (!response.ok) {
    throw new Error(`Erreur ${response.status}`);
  }

  // B. réponse vide (204 No Content)
  if (response.status === 204) {
    return undefined as T;
  }

  // C. cas normal : le corps en JSON
  return response.json() as Promise<T>;
}
