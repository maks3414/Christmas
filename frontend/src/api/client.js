const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

async function request(path, options = {}) {
  const token = localStorage.getItem('santa_token');

  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const response = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    let errorMessage = `Ошибка сервера (${response.status})`;
    try {
      const errData = await response.json();
      errorMessage = errData.detail || errData.message || errorMessage;
    } catch {
      // игнорируем, если тело ответа не JSON
    }
    throw new Error(errorMessage);
  }

  if (response.status === 204) return null;
  return response.json();
}

export const santaApi = {
  // 1. ПРОФИЛЬ ПОЛЬЗОВАТЕЛЯ
  getMe: () => request('/users/me'),
  updateMe: (data) =>
    request('/users/me', {
      method: 'PATCH',
      body: JSON.stringify(data),
    }),
  deleteMe: () =>
    request('/users/me', {
      method: 'DELETE',
    }),

  // 2. ГРУППЫ И УЧАСТНИКИ
  createGroup: (data) =>
    request('/groups', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  getMyGroups: () => request('/groups'),
  getGroupById: (groupId) => request(`/groups/${groupId}`),
  updateGroup: (groupId, data) =>
    request(`/groups/${groupId}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    }),
  joinGroupByCode: (code) =>
    request('/groups/join', {
      method: 'POST',
      body: JSON.stringify({ code }),
    }),
  getGroupMembers: (groupId) => request(`/groups/${groupId}/members`),

  // 3. ТАЙНЫЙ САНТА И ПОДАРКИ
  saveWishlist: (groupId, data) =>
    request(`/groups/${groupId}/wishlist`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  setExclusions: (groupId, exclusions) =>
    request(`/groups/${groupId}/exclusions`, {
      method: 'PUT',
      body: JSON.stringify({ exclusions }),
    }),
  runDraw: (groupId) =>
    request(`/groups/${groupId}/draw`, {
      method: 'POST',
    }),
  getRecipient: (groupId) => request(`/groups/${groupId}/recipient`),
  markGiftPurchased: (groupId) =>
    request(`/groups/${groupId}/purchased`, {
      method: 'POST',
    }),
  markGiftReceived: (groupId) =>
    request(`/groups/${groupId}/received`, {
      method: 'POST',
    }),
  getGroupProgress: (groupId) => request(`/groups/${groupId}/progress`),

  // 4. ЧАТЫ И СООБЩЕНИЯ
  getGroupChats: (groupId) => request(`/groups/${groupId}/chats`),
  getChatMessages: (chatId) => request(`/chats/${chatId}/messages`),
  sendChatMessage: (chatId, text) =>
    request(`/chats/${chatId}/messages`, {
      method: 'POST',
      body: JSON.stringify({ text }),
    }),
};