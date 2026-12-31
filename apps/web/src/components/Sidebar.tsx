'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BookOpen,
  Briefcase,
  Calendar,
  CalendarCheck2,
  ChevronDown,
  ChevronRight,
  Dumbbell,
  Rss,
  Settings,
  Shield,
  Sun,
} from 'lucide-react';
import { useEffect, useRef, useSyncExternalStore, type ComponentType, type SVGProps } from 'react';
import { NotifBell } from './NotifBell';
import { RallyLogo } from './RallyLogo';
import { ThemeToggle } from './ThemeToggle';
import { isAuthPath } from '@/lib/auth-paths';
import { useIsAdmin } from '@/lib/useIsAdmin';
import { HIT_AREA } from './ui/hitArea';

interface NavChild {
  href: string;
  label: string;
}

interface NavItem {
  href: string;
  label: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  children?: NavChild[];
  // pathname prefixes that also activate this nav (for nested routes)
  matchPrefixes?: string[];
}

const NAV: NavItem[] = [
  {
    href: '/today',
    label: '오늘',
    icon: Sun,
    matchPrefixes: ['/today'],
  },
  {
    href: '/calendar',
    label: '캘린더',
    icon: Calendar,
    matchPrefixes: ['/calendar'],
  },
  {
    href: '/jobs',
    label: '채용',
    icon: Briefcase,
    matchPrefixes: ['/jobs'],
    children: [
      { href: '/jobs', label: '리스트' },
      { href: '/jobs/statistics', label: '통계' },
    ],
  },
  {
    href: '/routines',
    label: '루틴',
    icon: CalendarCheck2,
    matchPrefixes: ['/routines'],
    children: [
      { href: '/routines', label: '트래커' },
      { href: '/routines/statistics', label: '통계' },
    ],
  },
  {
    href: '/workouts',
    label: '운동',
    icon: Dumbbell,
    matchPrefixes: ['/workouts'],
    children: [
      { href: '/workouts', label: '기록' },
      { href: '/workouts/statistics', label: '통계' },
    ],
  },
  {
    href: '/learn',
    label: '학습',
    icon: BookOpen,
    matchPrefixes: ['/learn'],
    children: [
      { href: '/learn', label: '오늘의 학습' },
      { href: '/learn/review', label: '복습' },
      { href: '/learn/statistics', label: '통계' },
    ],
  },
  {
    href: '/blog',
    label: '블로그',
    icon: Rss,
    matchPrefixes: ['/blog'],
  },
];

const STORAGE_KEY = 'rally.sidebar.collapsed';

// 숲색 사이드바(docs/design/rally-dashboard.html) — 전 페이지 공통, 라이트 · 다크 모두 이 톤.
const SIDE_ICON_BTN =
  'relative inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md text-side-fg transition-colors hover:bg-side-active hover:text-white';
const SIDE_LINK_ACTIVE = 'bg-side-active font-semibold text-white';
const SIDE_LINK_IDLE = 'text-side-fg hover:bg-side-active/60 hover:text-white';

// localStorage-backed store for `useSyncExternalStore`. Avoids the
// setState-in-effect anti-pattern (React 19 warns).
type CollapsedMap = Record<string, boolean>;
const EMPTY_COLLAPSED: CollapsedMap = {};
const collapsedListeners = new Set<() => void>();
// getSnapshot must return a stable reference — cache by raw string so
// unchanged localStorage returns the same object across renders.
let cachedRaw: string | null | undefined;
let cachedSnapshot: CollapsedMap = EMPTY_COLLAPSED;

function readCollapsedClient(): CollapsedMap {
  let raw: string | null;
  try {
    raw = window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return EMPTY_COLLAPSED;
  }
  if (raw === cachedRaw) return cachedSnapshot;
  cachedRaw = raw;
  if (!raw) {
    cachedSnapshot = EMPTY_COLLAPSED;
    return cachedSnapshot;
  }
  try {
    cachedSnapshot = JSON.parse(raw) as CollapsedMap;
  } catch {
    cachedSnapshot = EMPTY_COLLAPSED;
  }
  return cachedSnapshot;
}

function readCollapsedServer(): CollapsedMap {
  return EMPTY_COLLAPSED;
}

function subscribeCollapsed(callback: () => void) {
  collapsedListeners.add(callback);
  return () => {
    collapsedListeners.delete(callback);
  };
}

function writeCollapsed(next: CollapsedMap) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {}
  cachedRaw = undefined;
  cachedSnapshot = next;
  collapsedListeners.forEach((fn) => fn());
}

// 어드민일 때만 설정 위에 '관리자 페이지' 줄(확인 로직은 useIsAdmin — 모바일 더보기와 같이 씀).
function AdminLink({ active, initialAdmin }: { active: boolean; initialAdmin: boolean }) {
  const isAdmin = useIsAdmin(initialAdmin);
  if (!isAdmin) return null;
  return (
    <Link
      href="/admin"
      aria-current={active ? 'page' : undefined}
      // 일반 메뉴와 구분되는 관리자 청록 버튼(--rally-admin-*). 모양·크기는 메뉴와 같음.
      // hover는 색을 바꾸지 않고 › 가 나타나며 아이콘이 2px 밀림(150ms).
      className={`group/admin flex min-h-10 items-center gap-3 rounded-md border px-3 text-[15px] transition-colors ${
        active
          ? 'border-admin-side-active-bg bg-admin-side-active-bg font-semibold text-admin-side-active-fg'
          : 'border-admin-side-border bg-admin-side-bg text-admin-side-fg'
      }`}
    >
      <Shield
        className="h-4.5 w-4.5 transition-transform duration-150 group-hover/admin:translate-x-0.5 group-focus-visible/admin:translate-x-0.5"
        strokeWidth={1.7}
        aria-hidden
      />
      관리자 페이지
      <ChevronRight
        className="ml-auto h-4 w-4 opacity-0 transition-opacity duration-150 group-hover/admin:opacity-100 group-focus-visible/admin:opacity-100"
        aria-hidden
      />
    </Link>
  );
}

function isActive(pathname: string, href: string) {
  // Parents whose href doubles as a child link need exact match, otherwise
  // both parent and sub-route link highlight simultaneously.
  if (
    href === '/jobs' ||
    href === '/workouts' ||
    href === '/routines' ||
    href === '/learn'
  ) {
    return pathname === href;
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

function isParentActive(pathname: string, item: NavItem) {
  if (item.matchPrefixes) {
    return item.matchPrefixes.some(
      (p) => pathname === p || pathname.startsWith(`${p}/`),
    );
  }
  return isActive(pathname, item.href);
}

// initialAdmin: root layout이 힌트 쿠키(ADMIN_HINT_COOKIE)로 넘김 — 관리자 줄을 첫 그림부터
export function Sidebar({ initialAdmin = false }: { initialAdmin?: boolean }) {
  const pathname = usePathname();
  // Missing entries = expanded (default). Previously-collapsed groups
  // briefly flash expanded on first paint before hydration swaps in the
  // localStorage snapshot — acceptable for a rare one-time action.
  const collapsed = useSyncExternalStore(
    subscribeCollapsed,
    readCollapsedClient,
    readCollapsedServer,
  );

  // 창 높이가 낮으면 메뉴 영역만 스크롤되고(스크롤바 숨김) 아래쪽 메뉴가 가려짐 — 복습 · 통계 · 블로그처럼
  // 아래에 있는 페이지로 오면 지금 있는 메뉴가 안 보이니, 이동할 때마다 그 줄을 메뉴 영역 안으로 당김.
  // 하위 메뉴를 접어 둔 묶음이면 부모 줄로.
  const navRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    // 부모와 첫 하위 메뉴가 같은 주소면 둘 다 aria-current — 아래쪽(하위 메뉴) 줄 기준
    const current = nav.querySelectorAll<HTMLElement>('[aria-current="page"]');
    const target = current[current.length - 1] ?? nav.querySelector<HTMLElement>('[data-parent-active]');
    target?.scrollIntoView({ block: 'nearest' });
  }, [pathname, collapsed]);

  function toggle(href: string) {
    const current = readCollapsedClient();
    const next = { ...current };
    if (next[href]) delete next[href];
    else next[href] = true;
    writeCollapsed(next);
  }

  if (isAuthPath(pathname)) return null;

  return (
    <aside
      data-app-sidebar
      className="sticky top-0 hidden h-dvh w-60 shrink-0 flex-col gap-5 border-r border-side-border bg-side-bg px-3.5 pt-6 pb-4 font-plex text-side-fg md:flex"
    >
      <Link
        href="/today"
        className="inline-flex items-center gap-2.5 px-2.5 text-xl font-bold tracking-[-0.01em] text-side-strong"
      >
        <RallyLogo size={22} />
        Rally
      </Link>
      <nav
        ref={navRef}
        aria-label="주 메뉴"
        className="-mx-1 flex min-h-0 flex-1 flex-col gap-px overflow-y-auto px-1 scrollbar-none [&::-webkit-scrollbar]:hidden"
      >
        {NAV.map((item) => {
          const { href, label, icon: Icon, children } = item;
          const parentActive = isParentActive(pathname, item);
          const isCollapsed = !!collapsed[href];
          const showChildren = !!children && !isCollapsed;
          return (
            <div key={href} className="flex flex-col gap-0.5">
              <div
                data-parent-active={parentActive || undefined}
                className={`flex items-center rounded-md transition-colors ${
                  parentActive ? SIDE_LINK_ACTIVE : SIDE_LINK_IDLE
                }`}
              >
                <Link
                  href={href}
                  aria-current={pathname === href ? 'page' : undefined}
                  className="flex min-h-10 flex-1 items-center gap-3 px-3 text-[15px]"
                >
                  <Icon className="h-4.5 w-4.5" strokeWidth={1.7} aria-hidden />
                  <span>{label}</span>
                </Link>
                {children ? (
                  <button
                    type="button"
                    onClick={() => toggle(href)}
                    aria-expanded={!isCollapsed}
                    aria-label={`${label} 하위탭 ${isCollapsed ? '펼치기' : '접기'}`}
                    // 보이는 칸은 28px, 누르는 자리는 HIT_AREA로 44px
                    className={`mr-1.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded text-side-muted hover:bg-white/10 hover:text-white ${HIT_AREA}`}
                  >
                    {isCollapsed ? (
                      <ChevronRight className="h-3.5 w-3.5" aria-hidden />
                    ) : (
                      <ChevronDown className="h-3.5 w-3.5" aria-hidden />
                    )}
                  </button>
                ) : null}
              </div>
              {showChildren ? (
                <div className="my-0.5 ml-5.5 flex flex-col gap-px border-l border-side-line pl-2">
                  {children!.map((child) => {
                    const active = isActive(pathname, child.href);
                    return (
                      <Link
                        key={child.href}
                        href={child.href}
                        aria-current={active ? 'page' : undefined}
                        className={`flex min-h-8 items-center rounded-md px-3 text-sm transition-colors ${
                          active ? SIDE_LINK_ACTIVE : SIDE_LINK_IDLE
                        }`}
                      >
                        {child.label}
                      </Link>
                    );
                  })}
                </div>
              ) : null}
            </div>
          );
        })}
      </nav>

      {/* 왼쪽: 페이지 이동(관리자·설정) — 위 메뉴와 같은 모양 / 오른쪽: 바로 동작하는 버튼 */}
      <div className="flex flex-col gap-px border-t border-side-line pt-3.5">
        <AdminLink
          active={pathname === '/admin' || pathname.startsWith('/admin/')}
          initialAdmin={initialAdmin}
        />
        <div className="flex items-center gap-0.5">
          <Link
            href="/settings"
            aria-current={isActive(pathname, '/settings') ? 'page' : undefined}
            className={`flex min-h-10 items-center gap-3 rounded-md px-3 text-[15px] transition-colors ${
              isActive(pathname, '/settings') ? SIDE_LINK_ACTIVE : SIDE_LINK_IDLE
            }`}
          >
            <Settings className="h-4.5 w-4.5" strokeWidth={1.7} aria-hidden />
            설정
          </Link>
          <span className="flex-1" />
          <ThemeToggle className={SIDE_ICON_BTN} />
          {/* 안 읽음이 있으면 버튼 배경 side-active + 흰 아이콘 + 오른쪽 위 점(메리골드 · 빨강 X) */}
          <NotifBell
            className={SIDE_ICON_BTN}
            unreadClassName={SIDE_ICON_BTN.replace('text-side-fg', 'bg-side-active text-white')}
            dotClassName="absolute top-1.5 right-1.5 h-1.75 w-1.75 rounded-full bg-side-strong ring-2 ring-side-active"
          />
        </div>
      </div>
    </aside>
  );
}
