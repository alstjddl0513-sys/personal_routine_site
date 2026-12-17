import Link from 'next/link';
import type { ReactNode } from 'react';
import { RallyLogo } from '../RallyLogo';
import { LEGAL_EFFECTIVE_DATE } from '../../lib/legal/content';

// 이용약관 · 개인정보처리방침 공통 틀 — 로그인 없이 열리는 화면이라 AuthShell처럼 사이드바를 덮음(fixed inset-0).
// 긴 글이라 카드 폭을 넓히고(본문 최대 720px) 위에서부터 읽게 함.

const DOCS = [
  { href: '/terms', label: '이용약관' },
  { href: '/privacy', label: '개인정보처리방침' },
] as const;

export function LegalShell({
  current,
  title,
  children,
}: {
  current: (typeof DOCS)[number]['href'];
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="fixed inset-0 z-40 overflow-y-auto bg-paper font-plex text-ink">
      <div className="mx-auto flex w-full max-w-180 flex-col gap-5 px-5 py-10 md:px-6">
        <div className="flex items-center justify-between gap-3">
          <Link
            href="/login"
            className="inline-flex items-center gap-2 text-[19px] font-bold text-ink-strong"
          >
            <RallyLogo size={22} stemClassName="stroke-ink-strong" />
            Rally
          </Link>
          <nav className="flex gap-4 text-[13.5px]">
            {DOCS.map((doc) =>
              doc.href === current ? (
                <span key={doc.href} className="font-semibold text-ink-strong">
                  {doc.label}
                </span>
              ) : (
                <Link
                  key={doc.href}
                  href={doc.href}
                  className="text-ink-muted underline-offset-4 hover:underline"
                >
                  {doc.label}
                </Link>
              ),
            )}
          </nav>
        </div>
        <article className="rounded-lg border border-line bg-surface px-6 pt-7 pb-8 text-[15px] leading-relaxed md:px-8">
          <h1 className="text-[22px] font-bold text-ink-strong">{title}</h1>
          <p className="mt-1.5 text-[13.5px] text-ink-muted">시행일: {LEGAL_EFFECTIVE_DATE}</p>
          <div className="mt-6">{children}</div>
        </article>
      </div>
    </div>
  );
}
