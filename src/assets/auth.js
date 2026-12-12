export function readUserFromToken(token) {
  try {
    const payload = token.split('.')[1]
    if (!payload) return null

    const normalized = payload.replace(/-/g, '+').replace(/_/g, '/')
    const claims = JSON.parse(atob(normalized))
    if (!claims.sub || !['buyer', 'seller', 'admin'].includes(claims.role)) return null
    if (claims.exp && claims.exp * 1000 <= Date.now()) return null

    return {
      id: claims.sub,
      email: claims.useremail,
      role: claims.role,
    }
  } catch {
    return null
  }
}
