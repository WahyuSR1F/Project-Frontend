import api from './api'

export const authService = {
  /**
   * POST /auth/login
   * Body: { email, password }
   * Returns: { access_token, refresh_token }
   */
  login: async (email, password) => {
    const response = await api.post('/auth/login', { email, password })
    return response.data
  },

  /**
   * GET /auth/profile
   * Perlu Authorization header — token dipass manual karena
   * saat login token belum tersimpan di localStorage
   */
  getProfile: async (token) => {
    const response = await api.get('/auth/profile', {
      headers: { Authorization: `Bearer ${token}` },
    })
    return response.data
  },
}