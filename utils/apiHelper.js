export async function apiRequest(endpoint, options = {}) {
  let token = null;

  if (typeof window !== "undefined") {
    token = localStorage.getItem("token");
  }

  const headers = {
    "Content-Type": "application/json",
    ...options.headers,
  };

  // Attach token if available
  if (token && token !== "null") {
    headers["Authorization"] = `Bearer ${token}`;
  }

  let res;

  try {
    res = await fetch(`/api${endpoint}`, {
      ...options,
      headers,
    });
  } catch (error) {
    throw new Error("Network error. Please check your connection.");
  }

  if (res.status === 401) {
    if (typeof window !== "undefined") {
      localStorage.removeItem("token");

      // Prevent redirect loop (if already on login page)
      window.location.href = "/admin";
    }

    throw new Error("Session expired. Please login again.");
  }

  // Parse response safely
  let data;
  try {
    data = await res.json();
  } catch {
    data = {};
  }

  // Handle other errors
  if (!res.ok) {
    throw new Error(data.message || `API Error: ${res.status}`);
  }

  return data;
}