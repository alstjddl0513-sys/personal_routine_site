import { NextRequest } from 'next/server';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { UPSTREAM_ERROR_HEADER, UPSTREAM_ERROR_MESSAGE } from '@/lib/api-errors';

// Server-side proxy so client-side mutations never see the raw upstream
// token. SSR fetches skip this route (see lib/api.ts — they hit the
// upstream directly and attach the Bearer token themselves).

const UPSTREAM = process.env.API_INTERNAL_URL ?? 'http://localhost:3001';

// API가 잠들었거나(Render 무료 · 깨는 데 30~50초) 죽어 있으면 저장이 하염없이 멈추지
// 않게 이만큼만 기다림. 넘으면 504, 연결 자체가 안 되면 502 — 화면은 lib/api.ts의
// apiFetch가 이 헤더를 보고 "다시 해보세요" 알림(ApiErrorNotice)을 띄움.
const UPSTREAM_TIMEOUT_MS = 20_000;
// Vercel이 위 타임아웃보다 먼저 함수를 끊어 자기 HTML 504를 내지 않게.
export const maxDuration = 30;

function upstreamError(status: 502 | 504): Response {
  return Response.json(
    { message: UPSTREAM_ERROR_MESSAGE },
    { status, headers: { [UPSTREAM_ERROR_HEADER]: '1', 'cache-control': 'no-store' } },
  );
}

// Headers that must NOT be forwarded upstream. host/content-length change
// per hop; the remaining ones are Next.js/Vercel-injected metadata that
// confuse Node's fetch. authorization is stripped so the client can't
// forge or replay one — the server attaches its own from the Supabase
// session cookie.
const STRIP_REQ = new Set([
  'host',
  'content-length',
  'connection',
  'authorization',
  'x-auth-token',
  'x-forwarded-for',
  'x-forwarded-host',
  'x-forwarded-proto',
  'x-real-ip',
  'x-vercel-id',
  'x-vercel-deployment-url',
  'x-vercel-forwarded-for',
]);

// Response headers to drop — hop-by-hop or ones that break Next.js streaming.
const STRIP_RES = new Set(['content-encoding', 'content-length', 'transfer-encoding']);

async function handle(
  req: NextRequest,
  ctx: { params: Promise<{ path: string[] }> },
): Promise<Response> {
  const { path } = await ctx.params;
  const search = req.nextUrl.search;
  const upstreamUrl = `${UPSTREAM}/${path.join('/')}${search}`;

  const headers = new Headers();
  for (const [k, v] of req.headers) {
    if (!STRIP_REQ.has(k.toLowerCase())) headers.set(k, v);
  }

  // Attach the Supabase access token so the API's SupabaseAuthGuard can
  // verify. getSession() is fine here because proxy.ts already refreshed
  // the cookie via getUser() on this same request. Skip when Supabase env
  // is unset (mirrors the Guard's no-op fallback for local dev).
  if (
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
  ) {
    const supabase = await createSupabaseServerClient();
    const {
      data: { session },
    } = await supabase.auth.getSession();
    if (session?.access_token) {
      headers.set('authorization', `Bearer ${session.access_token}`);
    }
  }

  const body =
    req.method === 'GET' || req.method === 'HEAD' ? undefined : await req.arrayBuffer();

  let upstreamRes: Response;
  try {
    upstreamRes = await fetch(upstreamUrl, {
      method: req.method,
      headers,
      body,
      cache: 'no-store',
      signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
    });
  } catch (err) {
    const timedOut = err instanceof DOMException && err.name === 'TimeoutError';
    console.error(
      `[api/proxy] ${req.method} /${path.join('/')} ${timedOut ? 'timed out' : 'failed'}`,
      err,
    );
    return upstreamError(timedOut ? 504 : 502);
  }

  const outHeaders = new Headers();
  for (const [k, v] of upstreamRes.headers) {
    if (!STRIP_RES.has(k.toLowerCase())) outHeaders.set(k, v);
  }

  return new Response(upstreamRes.body, {
    status: upstreamRes.status,
    headers: outHeaders,
  });
}

export const GET = handle;
export const POST = handle;
export const PUT = handle;
export const PATCH = handle;
export const DELETE = handle;
