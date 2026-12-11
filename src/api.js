// One small helper for every call to the Laravel API.
// It sends the JWT as "Authorization: Bearer <token>" and turns errors into exceptions.

import { getToken, clearToken } from './auth.js'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api'

export async function api(path, options = {}) {
  const token = getToken()

  const response = await fetch(API_URL + path, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  })

  const data = await response.json().catch(() => ({}))

  // 401 on a protected route = token expired, revoked or invalid: log out
  if (response.status === 401 && path !== '/login') {
    clearToken()
    window.location.href = '/login'
  }

  if (!response.ok) {
    throw new Error(data.message || 'Something went wrong')
  }

  return data
}
