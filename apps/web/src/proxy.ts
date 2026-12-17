import { NextRequest, NextResponse } from 'next/server';
import { updateSupabaseSession } from '@/lib/supabase/middleware';
import { hasCurrentConsent } from '@/lib/legal/consent';

// Session guard for the whole app. When Supabase env is unset the guard is
// a no-op so local dev needs no extra config. Once enabled, unauthenticated
// page requests redirect to /login (preserving the original path via
// `next`), while unauthenticated API requests return 401 JSON so client
// fetches can handle the failure without a full navigation.
//
// Next.js 16 renamed the middleware file convention to "proxy" (the export
// name follows suit).

// Paths that must be reachable without a session — the auth flow itself,
// the safety-net unauthorized page, the terms/privacy pages (readable
// before signing up), and the pre-signup nickname check.
// /api/proxy/profiles/check-nickname corresponds to the API's @Public()
// GET /profiles/check-nickname — both layers must let it through.
const PUBLIC_PATHS = [
  '/login',
  '/signup',
  '/forgot-password',
  '/auth/callback',
  '/auth/reset-password',
  '/unauthorized',
  '/terms',
  '/privacy',
  '/api/proxy/profiles/check-nickname',
];

const CONSENT_PATH = '/auth/consent';

// redirect로 바꿔 보낼 때 updateSupabaseSession이 갱신한 세션 쿠키를 잃지 않게 옮겨 담음
function withCookies(target: NextResponse, source: NextResponse): NextResponse {
  for (const cookie of source.cookies.getAll()) target.cookies.set(cookie);
  return target;
}

function isPublic(pathname: string): boolean {
  return PUBLIC_PATHS.some((p) => pathname === p || pathname.startsWith(`${p}/`));
}

export async function proxy(req: NextRequest) {
  const { response, user, configured } = await updateSupabaseSession(req);
  if (!configured) return response;

  const { pathname, search } = req.nextUrl;
  if (isPublic(pathname)) return response;
  if (user) {
    // 지금 버전 약관에 동의 안 한 로그인 사용자(첫 Google 로그인, 약관 개정 전 가입자)는 화면 요청을
    // 동의 화면으로 보냄. API는 막지 않음 — 동의 화면의 로그아웃 · 계정 삭제가 API를 씀.
    if (
      !hasCurrentConsent(user) &&
      pathname !== CONSENT_PATH &&
      !pathname.startsWith('/api/')
    ) {
      const consentUrl = req.nextUrl.clone();
      consentUrl.pathname = CONSENT_PATH;
      consentUrl.search = '';
      consentUrl.searchParams.set('next', pathname + search);
      return withCookies(NextResponse.redirect(consentUrl), response);
    }
    return response;
  }

  // API requests: return JSON so client fetches don't try to render HTML.
  if (pathname.startsWith('/api/')) {
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  }

  // Page requests: redirect to the login form and remember where they came from.
  const loginUrl = req.nextUrl.clone();
  loginUrl.pathname = '/login';
  loginUrl.search = '';
  loginUrl.searchParams.set('next', pathname + search);
  return NextResponse.redirect(loginUrl);
}

export const config = {
  // Skip Next.js internals and any URL that ends in a static-file extension
  // (icons, images, /manifest.webmanifest, robots.txt, sitemap.xml, ...).
  // Two reasons:
  //   1) unauthenticated requests to these would otherwise redirect to /login
  //      and hand the browser HTML — Chrome then chokes ("manifest.webmanifest
  //      Line 1, column 1, Syntax error").
  //   2) each match triggers a Supabase `getUser()` round-trip; letting
  //      the browser fetch a dozen icons/manifest bytes without auth speeds
  //      up first paint noticeably.
  matcher: [
    '/((?!_next/static|_next/image|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|webmanifest|txt|xml)$).*)',
  ],
};
