'use client'

import { createContext, useState, useEffect, useCallback } from 'react'
import { authService } from '@/services/authService'

export const AuthContext = createContext(null)

// Helper: set cookie supaya middleware Next.js bisa baca token di server
function setCookie(name, value, days = 7) {
  const expires = new Date(Date.now() + days * 864e5).toUTCString()
  document.cookie = `${name}=${value}; expires=${expires}; path=/; SameSite=Lax`
}

function deleteCookie(name) {
  document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/`
}

export function AuthProvider({ children }) {
  const [user, setUser]       = useState(null)
  const [token, setToken]     = useState(null)
  const [loading, setLoading] = useState(true)

  // Restore session dari localStorage saat pertama mount
  useEffect(() => {
    const savedToken = localStorage.getItem('access_token')
    const savedUser  = localStorage.getItem('user')
    if (savedToken && savedUser) {
      setToken(savedToken)
      setUser(JSON.parse(savedUser))
    }
    setLoading(false)
  }, [])

  const login = useCallback(async (email, password) => {
    const data = await authService.login(email, password)

    // Fetch profile untuk dapat data user lengkap
    const profile = await authService.getProfile(data.access_token)

    setToken(data.access_token)
    setUser(profile)

    // localStorage → restore session saat reload
    localStorage.setItem('access_token', data.access_token)
    localStorage.setItem('user', JSON.stringify(profile))

    // cookie → supaya middleware Next.js bisa baca di server
    setCookie('access_token', data.access_token)

    return profile
  }, [])

  const logout = useCallback(() => {
    setToken(null)
    setUser(null)
    localStorage.removeItem('access_token')
    localStorage.removeItem('user')
    deleteCookie('access_token')
  }, [])

  const isAuthenticated = !!token

  return (
    <AuthContext.Provider value={{ user, token, loading, isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}