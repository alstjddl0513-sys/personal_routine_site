import type { Metadata, Viewport } from 'next';
import { IBM_Plex_Sans_KR, Noto_Serif_KR } from 'next/font/google';
import { cookies } from 'next/headers';
import { ADMIN_HINT_COOKIE } from '../lib/auth-paths';
import { ApiErrorNotice } from '../components/ApiErrorNotice';
import { BottomNav } from '../components/BottomNav';
import { ChallengeCelebrator } from '../components/ChallengeCelebrator';
import { DeadlineNotifier } from '../components/DeadlineNotifier';
import { EventsNotifier } from '../components/EventsNotifier';
import { MorningSummary } from '../components/MorningSummary';
import { NotifAuthSync } from '../components/NotifAuthSync';
import { PreferencesSyncClient } from '../components/PreferencesSyncClient';
import { RoutineReminder } from '../components/RoutineReminder';
import { SectionSubNav } from '../components/SectionSubNav';
import { Sidebar } from '../components/Sidebar';
import { WorkoutSkipReminder } from '../components/WorkoutSkipReminder';
import './globals.css';

// 앱 본문 글꼴(body 기본 · font-plex). 변수는 <html>에 등록.
// 한글 서브셋이 커서 preload 끔 — unicode-range로 필요한 조각만 지연 로드.
const plexKr = IBM_Plex_Sans_KR({
  variable: '--font-plex-kr',
  weight: ['400', '500', '600', '700'],
  preload: false,
});

// /today 인사말 한 줄 전용 세리프.
const notoSerifKr = Noto_Serif_KR({
  variable: '--font-noto-serif-kr',
  weight: '600',
  preload: false,
});

export const metadata: Metadata = {
  title: 'Rally',
  description: '취준 루틴/커리어 트래커',
  appleWebApp: {
    capable: true,
    title: 'Rally',
    statusBarStyle: 'default',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  userScalable: true,
  // 주소창 · 상태바 색 = 페이지 바탕(--rally-paper 라이트 / 다크)
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f6f7f5' },
    { media: '(prefers-color-scheme: dark)', color: '#121514' },
  ],
};

// Runs synchronously in <head> before any React or paint so `.dark` is on
// <html> when styles first apply — no color flash on load. localStorage read
// is wrapped in try/catch for private mode / disabled storage. If no user
// preference is set, fall back to OS setting.
const THEME_INIT_SCRIPT = `
(function () {
  try {
    var t = window.localStorage.getItem('rally.theme');
    if (!t) t = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    if (t === 'dark') document.documentElement.classList.add('dark');
    // 채용 표 열 보기 (components/jobs/useJobsColumns.ts) — 어느 페이지로 처음
    // 들어와도 /jobs 표가 저장값대로 바로 그려지게.
    if (window.localStorage.getItem('rally.jobs.columns') === 'compact') {
      document.documentElement.dataset.jobsColumns = 'compact';
    }
  } catch (e) {}
})();
`;

// NEXT_PUBLIC_*는 빌드 타임 inline이라 서버·클라 양쪽에서 안전하게 접근.
// 없으면 (로컬에서 supabase env 세팅 안 된 경우) preconnect도 skip.
const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;

// iOS "add to home screen" splash images (portrait only). CSS px + dpr must
// match exactly for Safari to pick the file — keep entries in sync with
// scripts/generate-icons.mjs. Light-mode only (dark falls back gracefully).
const IOS_SPLASH: ReadonlyArray<{ name: string; w: number; h: number; dpr: number }> = [
  { name: 'iphone-15-pro-max', w: 430, h: 932, dpr: 3 },
  { name: 'iphone-15-pro', w: 393, h: 852, dpr: 3 },
  { name: 'iphone-15-plus', w: 428, h: 926, dpr: 3 },
  { name: 'iphone-15', w: 390, h: 844, dpr: 3 },
  { name: 'iphone-13-mini', w: 375, h: 812, dpr: 3 },
  { name: 'iphone-11-pro-max', w: 414, h: 896, dpr: 3 },
  { name: 'iphone-11', w: 414, h: 896, dpr: 2 },
  { name: 'iphone-8-plus', w: 414, h: 736, dpr: 3 },
  { name: 'iphone-8', w: 375, h: 667, dpr: 2 },
  { name: 'iphone-se', w: 320, h: 568, dpr: 2 },
  { name: 'ipad-pro-12', w: 1024, h: 1366, dpr: 2 },
  { name: 'ipad-pro-11', w: 834, h: 1194, dpr: 2 },
  { name: 'ipad-air-10-5', w: 810, h: 1080, dpr: 2 },
  { name: 'ipad-mini', w: 744, h: 1133, dpr: 2 },
  { name: 'ipad-9-7', w: 768, h: 1024, dpr: 2 },
];

export default async function RootLayout({ children }: LayoutProps<'/'>) {
  // 관리자 줄 자리 — 클라이언트가 남긴 표시용 쿠키만 봄(권한 아님, 확인은 useIsAdmin · AdminGuard)
  const initialAdmin = (await cookies()).get(ADMIN_HINT_COOKIE)?.value === '1';
  return (
    <html
      lang="ko"
      className={`${plexKr.variable} ${notoSerifKr.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        {/* Supabase는 브라우저에서 cross-origin으로 호출되는 유일한 오리진
            (Auth SDK + Storage). HTML 파싱 중에 DNS+TCP+TLS handshake를
            병렬로 끝내둬서 첫 API 호출의 handshake 오버헤드(~200-400ms) 제거.
            crossorigin 속성은 실제 fetch가 CORS로 나가기 때문에 붙임 —
            없으면 브라우저가 non-CORS/CORS 커넥션을 각각 열어 낭비. */}
        {SUPABASE_URL && (
          <>
            <link rel="preconnect" href={SUPABASE_URL} crossOrigin="anonymous" />
            <link rel="dns-prefetch" href={SUPABASE_URL} />
          </>
        )}
        {IOS_SPLASH.map(({ name, w, h, dpr }) => (
          <link
            key={name}
            rel="apple-touch-startup-image"
            href={`/splash/${name}.png`}
            media={`screen and (device-width: ${w}px) and (device-height: ${h}px) and (-webkit-device-pixel-ratio: ${dpr}) and (orientation: portrait)`}
          />
        ))}
      </head>
      <body className="min-h-full">
        <div className="flex min-h-screen">
          <Sidebar initialAdmin={initialAdmin} />
          {/* 모바일: 하단 탭(56px) + 홈 표시줄만큼 아래 여백 — 마지막 내용이 탭에 안 가려지게 */}
          <main className="flex-1 overflow-x-auto pb-[calc(3.5rem+env(safe-area-inset-bottom))] md:pb-0">
            <SectionSubNav />
            {children}
          </main>
        </div>
        <BottomNav />
        <ApiErrorNotice />
        {/* 서버 → 로컬 반영이 notifier들의 fire 로직보다 먼저 완료되도록 앞에 배치. */}
        <PreferencesSyncClient />
        {/* auth state 변화 시 알림 sink 재fetch + 이전 사용자 흔적 정리 */}
        <NotifAuthSync />
        <DeadlineNotifier />
        <EventsNotifier />
        <MorningSummary />
        <RoutineReminder />
        <WorkoutSkipReminder />
        <ChallengeCelebrator />
      </body>
    </html>
  );
}
