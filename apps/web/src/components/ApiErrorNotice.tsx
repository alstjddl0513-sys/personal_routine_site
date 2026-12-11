'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { X } from 'lucide-react';
import { API_UNAVAILABLE_EVENT, UPSTREAM_ERROR_MESSAGE } from '../lib/api-errors';
import { isAuthPath } from '../lib/auth-paths';

// API에 닿지 못했을 때(저장이 시간 초과 · 서버 꺼짐) 화면 아래 한 줄 알림. lib/api.ts의
// apiFetch가 보낸 이벤트를 받아 6초 보여줌 — 연달아 실패하면 시간을 다시 셈.
// 인증 화면은 폼에 자체 오류 문구가 있어 띄우지 않음. 모바일은 하단 탭(56px) 위로.
const SHOW_MS = 6000;

export function ApiErrorNotice() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    function onUnavailable() {
      setOpen(true);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setOpen(false), SHOW_MS);
    }
    window.addEventListener(API_UNAVAILABLE_EVENT, onUnavailable);
    return () => {
      window.removeEventListener(API_UNAVAILABLE_EVENT, onUnavailable);
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  if (!open || isAuthPath(pathname)) return null;

  return (
    <div
      role="alert"
      className="fixed inset-x-4 bottom-[calc(4.5rem+env(safe-area-inset-bottom))] z-50 mx-auto flex max-w-md items-center gap-2 rounded-lg border border-line bg-surface py-1 pr-1 pl-4 font-plex text-sm text-ink shadow-[0_12px_28px_rgba(28,31,29,0.12)] md:bottom-6"
    >
      <span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full bg-alert" />
      <p className="min-w-0 flex-1">{UPSTREAM_ERROR_MESSAGE}</p>
      <button
        type="button"
        onClick={() => setOpen(false)}
        aria-label="알림 닫기"
        className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-md text-ink-muted hover:bg-row-hover hover:text-ink"
      >
        <X className="h-4 w-4" aria-hidden />
      </button>
    </div>
  );
}
