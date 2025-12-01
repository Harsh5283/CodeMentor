// Minimal API service used by Signup/Login pages
// Default to the backend dev port (adjust if your backend runs on a different port)
const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5001';
let authToken = null;

export function setAuthToken(token) {
  authToken = token;
}

async function request(path, body, opts = {}) {
  const headers = { 'Content-Type': 'application/json', ...(opts.headers || {}) };
  if (authToken) headers['Authorization'] = `Bearer ${authToken}`;

  const res = await fetch(`${API_BASE}${path}`, {
    method: 'POST',
    headers,
    body: JSON.stringify(body),
    ...opts
  });

  const text = await res.text();
  let data;
  try {
    data = text ? JSON.parse(text) : {};
  } catch (e) {
    data = { message: text };
  }

  if (!res.ok) {
    const err = new Error(data.message || 'Request failed');
    err.status = res.status;
    err.body = data;
    throw err;
  }

  return data;
}

export function signupUser(payload) {
  return request('/api/auth/signup', payload);
}

export function loginUser(payload) {
  return request('/api/auth/login', payload);
}

export default { signupUser, loginUser };
