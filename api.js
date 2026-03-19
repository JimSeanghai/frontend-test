const BASE_URL = "http://localhost:4000/api/auth";

async function apiRequest(endpoint, method, data = null, token = null) {
  const headers = {
    "Content-Type": "application/json"
  };

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const res = await fetch(`${BASE_URL}${endpoint}`, {
    method,
    headers,
    body: data ? JSON.stringify(data) : null
  });

  return res.json();
}