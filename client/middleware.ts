import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Bilinen route'ları tanımla
  const knownRoutes = [
    '/home',
    '/about',
    '/products',
    '/technology',
    '/applications',
    '/contact',
    '/_next',
    '/favicon.ico',
    '/img',
    '/videos'
  ]

  // Static dosyalar ve API route'ları hariç tut
  if (pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.includes('.')) {
    return NextResponse.next()
  }

  // /tr path'i için /home sayfasını rewrite et
  if (pathname === '/tr' || pathname === '/tr/') {
    return NextResponse.rewrite(new URL('/home', request.url))
  }

  // Bilinen route'lar için devam et
  const isKnownRoute = knownRoutes.some(route =>
    pathname === route || pathname.startsWith(route + '/')
  )

  if (isKnownRoute) {
    return NextResponse.next()
  }

  // Bilinmeyen route'ları /home'a yönlendir
  return NextResponse.redirect(new URL('/home', request.url))
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)']
}