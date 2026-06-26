const API_BASE = import.meta.env.VITE_API_URL || '/api';

async function request(endpoint, options = {}) {
  const token = localStorage.getItem('token');

  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
    ...options,
  };

  const response = await fetch(`${API_BASE}${endpoint}`, config);
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || 'Something went wrong');
  }

  return data;
}

// Auth API
export const authAPI = {
  register: (username, email, password) =>
    request('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ username, email, password }),
    }),

  login: (email, password) =>
    request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),
};

// Notes API
export const notesAPI = {
  getAll: (search = '') =>
    request(`/notes${search ? `?search=${encodeURIComponent(search)}` : ''}`),

  getById: (id) => request(`/notes/${id}`),

  create: (title, content, color) =>
    request('/notes', {
      method: 'POST',
      body: JSON.stringify({ title, content, color }),
    }),

  update: (id, title, content, color) =>
    request(`/notes/${id}`, {
      method: 'PUT',
      body: JSON.stringify({ title, content, color }),
    }),

  delete: (id) =>
    request(`/notes/${id}`, {
      method: 'DELETE',
    }),
};
