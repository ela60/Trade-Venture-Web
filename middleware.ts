// middleware.ts
import { NextRequest, NextResponse } from 'next/server';
import { getToken } from 'next-auth/jwt';

// Configure which paths should be protected
const protectedPaths: string[] = [
  '/dashboard',
  '/profile',
  '/settings',
  '/home',
  // Add other protected paths here
];

export async function middleware(request: NextRequest): Promise<NextResponse> {
  const { pathname } = request.nextUrl;
  
  // Check if the path should be protected
  const isPathProtected = protectedPaths.some((path) => 
    pathname === path || pathname.startsWith(`${path}/`)
  );

  console.log('isPathProtected:', isPathProtected);
  console.log('pathname:', pathname);
  console.log('request.url:', request.url);
  console.log('request.headers:', request.headers.get('cookie'));
  console.log('request.method:', request.method);
  console.log('request.body:', request.body);
  console.log('request.nextUrl:', request.nextUrl);
  console.log('request.nextUrl.pathname:', request.nextUrl.pathname);
  console.log('request.nextUrl.search:', request.nextUrl.search);
  console.log('request.nextUrl.href:', request.nextUrl.href);
  console.log('request.nextUrl.origin:', request.nextUrl.origin);
  console.log('request.nextUrl.protocol:', request.nextUrl.protocol);
  console.log('request.nextUrl.host:', request.nextUrl.host);
  console.log('request.nextUrl.port:', request.nextUrl.port);
  console.log('request.nextUrl.hostname:', request.nextUrl.hostname);
  console.log('request.nextUrl.pathname:', request.nextUrl.pathname);
  console.log('request.nextUrl.searchParams:', request.nextUrl.searchParams);
  console.log('request.nextUrl.searchParams.toString():', request.nextUrl.searchParams.toString());
  console.log('request.nextUrl.searchParams.get("callbackUrl"):', request.nextUrl.searchParams.get('callbackUrl'));
  console.log('request.nextUrl.searchParams.get("error"):', request.nextUrl.searchParams.get('error'));
  console.log('request.nextUrl.searchParams.get("error_description"):', request.nextUrl.searchParams.get('error_description'));
  console.log('request.nextUrl.searchParams.get("state"):', request.nextUrl.searchParams.get('state'));
  console.log('request.nextUrl.searchParams.get("code"):', request.nextUrl.searchParams.get('code'));
  console.log('request.nextUrl.searchParams.get("scope"):', request.nextUrl.searchParams.get('scope'));
  console.log('request.nextUrl.searchParams.get("response_type"):', request.nextUrl.searchParams.get('response_type'));
  console.log('request.nextUrl.searchParams.get("response_mode"):', request.nextUrl.searchParams.get('response_mode'));
  console.log('request.nextUrl.searchParams.get("client_id"):', request.nextUrl.searchParams.get('client_id'));
  console.log('request.nextUrl.searchParams.get("redirect_uri"):', request.nextUrl.searchParams.get('redirect_uri'));
  console.log('request.nextUrl.searchParams.get("nonce"):', request.nextUrl.searchParams.get('nonce'));
  console.log('request.nextUrl.searchParams.get("prompt"):', request.nextUrl.searchParams.get('prompt'));
  console.log('request.nextUrl.searchParams.get("login_hint"):', request.nextUrl.searchParams.get('login_hint'));
  console.log('request.nextUrl.searchParams.get("ui_locales"):', request.nextUrl.searchParams.get('ui_locales'));
  
  if (isPathProtected) {
    // Get the user's token from the session
    const token = await getToken({ 
      req: request,
      secret: process.env.NEXTAUTH_SECRET,
    });
    
    // If there's no token, redirect to login
    if (!token) {
      const url = new URL('/sign-in', request.url);
      url.searchParams.append('callbackUrl', encodeURI(request.url));
      return NextResponse.redirect(url);
    }
    
    // Optional: Check if token is expired
    if (token.exp && Date.now() / 1000 > Number(token.exp)) {
      const url = new URL('/sign-in', request.url);
      url.searchParams.append('callbackUrl', encodeURI(request.url));
      return NextResponse.redirect(url);
    }
    
    // User is authenticated, allow the request to proceed
    return NextResponse.next();
  }
  
  // Not a protected path, allow the request to proceed
  return NextResponse.next();
}

// Configure which paths the middleware should run on
export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - API routes (/api/*)
     * - Static files (/_next/*)
     * - Public files (/public/*)
     * - Auth routes (/api/auth/*)
     */
    '/((?!api/|_next/|public/|favicon.ico|api/auth/).*)',
  ],
};