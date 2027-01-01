// 로그인 전 화면(AuthShell · LegalShell) — 사이드바 · 하단 탭 · 상단 하위 탭을 그리지 않음.
// AuthShell이 fixed로 덮긴 하지만, 아예 안 그려야 내비가 비치거나 관리자 확인 요청이 나가지 않음.
const AUTH_PREFIXES = ['/login', '/signup', '/forgot-password', '/auth', '/unauthorized', '/terms', '/privacy'];

// 표시용 힌트 쿠키 — 관리자로 확인되면 useIsAdmin이 남기고, root layout(서버)이 읽어
// 사이드바 첫 그림부터 '관리자 페이지' 줄을 그림(줄이 늦게 나타나 아래 메뉴가 밀리지 않게).
// 링크를 보일지만 정함 — 권한이 아님(API는 AdminGuard가 다시 검사).
export const ADMIN_HINT_COOKIE = 'rally_admin_hint';

export function isAuthPath(pathname: string): boolean {
  return AUTH_PREFIXES.some((p) => pathname === p || pathname.startsWith(`${p}/`));
}
