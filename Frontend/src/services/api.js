
const configuredBaseUrl = import.meta.env.VITE_API_BASE_URL?.trim();

const API_BASE_URL = (
  configuredBaseUrl || "http://localhost:8080/api"
).replace(/\/+$/, "");

export const api = async (endpoint, options = {}) => {
  const normalizedEndpoint = endpoint.startsWith("/")
    ? endpoint
    : `/${endpoint}`;

  const token = localStorage.getItem("token");

  const headers = {
    "Content-Type": "application/json",
    Accept: "application/json",
    ...options.headers,
  };

  // Attach JWT token for protected APIs
  if (token && !headers.Authorization) {
    headers.Authorization = `Bearer ${token}`;
  }

  let response;

  try {
    response = await fetch(
      `${API_BASE_URL}${normalizedEndpoint}`,
      {
        ...options,
        headers,
      }
    );
  } catch {
    throw new Error(
      "Unable to reach the API. Check whether the backend is running."
    );
  }

  const responseText = await response.text();

  let responseData = null;

  if (responseText) {
    try {
      responseData = JSON.parse(responseText);
    } catch {
      throw new Error("The API returned an invalid response.");
    }
  }

  if (!response.ok) {
    throw new Error(
      responseData?.message ||
      responseData?.error ||
      `Request failed with status ${response.status}.`
    );
  }

  return responseData;
};

export default api;
