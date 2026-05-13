const API_BASE = 'http://localhost:3001/api';

function getToken() {
  return localStorage.getItem('token');
}

async function request(endpoint, options = {}) {
  const token = getToken();
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.error || 'Ошибка сервера');
  }

  return data;
}

export const api = {
  register: (body) => request('/auth/register', { method: 'POST', body: JSON.stringify(body) }),
  login: (body) => request('/auth/login', { method: 'POST', body: JSON.stringify(body) }),
  getMe: () => request('/auth/me'),

  getCourses: (level) => request(`/courses${level && level !== 'all' ? `?level=${level}` : ''}`),
  getCourse: (id) => request(`/courses/${id}`),

  getCart: () => request('/cart'),
  addToCart: (courseId) => request('/cart', { method: 'POST', body: JSON.stringify({ courseId }) }),
  removeFromCart: (courseId) => request(`/cart/${courseId}`, { method: 'DELETE' }),

  createOrder: () => request('/orders', { method: 'POST' }),
  getOrders: () => request('/orders'),

  sendContact: (body) => request('/contact', { method: 'POST', body: JSON.stringify(body) }),

  admin: {
    getStats: () => request('/admin/stats'),
    getUsers: () => request('/admin/users'),
    getMessages: () => request('/admin/messages'),
    getOrders: () => request('/admin/orders'),
    updateOrderStatus: (id, status) => request(`/admin/orders/${id}`, { method: 'PATCH', body: JSON.stringify({ status }) }),
    createCourse: (body) => request('/admin/courses', { method: 'POST', body: JSON.stringify(body) }),
    updateCourse: (id, body) => request(`/admin/courses/${id}`, { method: 'PUT', body: JSON.stringify(body) }),
    deleteCourse: (id) => request(`/admin/courses/${id}`, { method: 'DELETE' }),
  }
};
