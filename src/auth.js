// Where the JWT is kept in the browser.
// sessionStorage is cleared when the tab is closed, so a forgotten tab
// on a shared computer doesn't stay logged in forever.

const TOKEN_KEY = 'token'
const EXPIRES_KEY = 'token_expires_at'

export function saveToken(token, expiresInSeconds) {
  sessionStorage.setItem(TOKEN_KEY, token)
  sessionStorage.setItem(EXPIRES_KEY, String(Date.now() + expiresInSeconds * 1000))
}

export function getToken() {
  const token = sessionStorage.getItem(TOKEN_KEY)
  const expiresAt = Number(sessionStorage.getItem(EXPIRES_KEY))

  // Expired tokens are useless: remove them
  if (!token || Date.now() >= expiresAt) {
    clearToken()
    return null
  }
  return token
}

export function clearToken() {
  sessionStorage.removeItem(TOKEN_KEY)
  sessionStorage.removeItem(EXPIRES_KEY)
}

export function isLoggedIn() {
  return getToken() !== null
}
