import { NextResponse } from 'next/server'

// Route yang butuh login
const PROTECTED_ROUTES = ['/products/add']

// Route yang tidak boleh diakses kalau sudah login
const AUTH_ROUTES = ['/login']

export function middleware(request) {
  const { pathname } = request.nextUrl

  // Baca token dari cookies (lebih aman dari localStorage — bisa dibaca server)
  const token = request.cookies.get('access_token')?.value

  const isProtectedRoute = PROTECTED_ROUTES.some((route) =>
    pathname.startsWith(route)
  )
  const isAuthRoute = AUTH_ROUTES.some((route) =>
    pathname.startsWith(route)
  )

  // Belum login → coba akses halaman protected → redirect ke /login
  if (isProtectedRoute && !token) {
    const loginUrl = new URL('/login', request.url)
    loginUrl.searchParams.set('redirect', pathname) // simpan tujuan asal
    return NextResponse.redirect(loginUrl)
  }

  // Sudah login → coba akses /login → redirect ke /products
  if (isAuthRoute && token) {
    return NextResponse.redirect(new URL('/products', request.url))
  }

  return NextResponse.next()
}

export const config = {
  // Jalankan middleware hanya di route ini, skip _next/static dan file statis
  matcher: ['/products/add', '/login'],
}