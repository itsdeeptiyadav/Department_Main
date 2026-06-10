const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export const apiFetch = async (
  endpoint: string,
  options?: RequestInit
) => {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
    ...options,
  });

  if (!response.ok) {
    throw new Error("API request failed");
  }

  return response.json();
};