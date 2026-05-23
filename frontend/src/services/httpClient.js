const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8080/api';

export async function apiRequest(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(options.headers ?? {}) },
    ...options,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => null);
    const message = error?.details?.join(', ') ?? 'No fue posible completar la operacion';
    throw new Error(message);
  }

  if (response.status === 204) return null;
  return response.json();
}
