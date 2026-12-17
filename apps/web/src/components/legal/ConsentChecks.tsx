'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import type { ConsentState } from '@/lib/legal/consent';

// 가입 · 첫 로그인 동의 화면 공용 — 필수 3개 + 모두 동의하기.
// 이용약관 [보기 ↗]는 새 탭으로 열어 적던 가입 내용이 사라지지 않게(↗로 페이지가 열린다는 걸 표시).
// 개인정보는 [내용 보기 ∨]로 그 자리에서 펼침 — 같은 '보기'가 서로 다르게 움직여 헷갈리지 않게 글자와 아이콘을 나눔.
// 개인정보 수집·이용은 문서 대신 짧은 안내를 그 자리에서 펼침(전문은 개인정보처리방침 링크).
export function ConsentChecks({
  value,
  onChange,
  disabled,
}: {
  value: ConsentState;
  onChange: (next: ConsentState) => void;
  disabled?: boolean;
}) {
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const all = value.age14 && value.terms && value.privacy;

  return (
    <fieldset className="flex flex-col gap-2.5 rounded-md border border-line px-3.5 py-3" disabled={disabled}>
      <legend className="sr-only">약관 동의</legend>

      <CheckRow
        id="consent-all"
        checked={all}
        onChange={(checked) => onChange({ age14: checked, terms: checked, privacy: checked })}
        strong
      >
        모두 동의하기
      </CheckRow>

      <span aria-hidden className="h-px bg-divider" />

      <CheckRow id="consent-age14" checked={value.age14} onChange={(age14) => onChange({ ...value, age14 })}>
        <Required /> 만 14세 이상이에요
      </CheckRow>

      <CheckRow
        id="consent-terms"
        checked={value.terms}
        onChange={(terms) => onChange({ ...value, terms })}
        end={<ViewLink href="/terms" />}
      >
        <Required /> 이용약관에 동의해요
      </CheckRow>

      <CheckRow
        id="consent-privacy"
        checked={value.privacy}
        onChange={(privacy) => onChange({ ...value, privacy })}
        end={
          <button
            type="button"
            onClick={() => setPrivacyOpen((o) => !o)}
            aria-expanded={privacyOpen}
            aria-controls="consent-privacy-detail"
            className="inline-flex shrink-0 cursor-pointer items-center gap-0.5 text-[13px] text-ink-muted underline-offset-4 hover:text-ink hover:underline"
          >
            내용 보기
            <ChevronDown className={`h-3.5 w-3.5 transition-transform ${privacyOpen ? 'rotate-180' : ''}`} aria-hidden />
          </button>
        }
      >
        <Required /> 개인정보 수집·이용에 동의해요
      </CheckRow>

      {privacyOpen ? (
        <div id="consent-privacy-detail" className="flex flex-col gap-1.5 rounded-md bg-row-hover px-3 py-2.5 text-[13px] leading-relaxed text-ink-soft">
          <p>
            <b className="font-semibold text-ink">수집 항목</b> 이메일, 비밀번호, 닉네임, 서비스 이용 중 직접 입력한 기록과 파일, 접속 IP·브라우저 정보·로그인 일시
          </p>
          <p>
            <b className="font-semibold text-ink">이용 목적</b> 회원 가입과 로그인, 기록 저장과 서비스 제공, 부정 이용 방지, 가입 확인·비밀번호 재설정·서비스 변경 안내
          </p>
          <p>
            <b className="font-semibold text-ink">보유 기간</b> 탈퇴할 때까지. 탈퇴하면 바로 삭제해요.
          </p>
          <p>
            동의하지 않을 수 있지만, 그러면 가입할 수 없어요. 자세한 내용은{' '}
            <Link href="/privacy" target="_blank" className="font-semibold text-btn-fg underline-offset-4 hover:underline">
              개인정보처리방침
            </Link>
            에서 볼 수 있어요.
          </p>
        </div>
      ) : null}
    </fieldset>
  );
}

function CheckRow({
  id,
  checked,
  onChange,
  strong,
  end,
  children,
}: {
  id: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  strong?: boolean;
  end?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <label htmlFor={id} className={`flex cursor-pointer items-center gap-2.5 text-[14px] ${strong ? 'font-bold text-ink-strong' : 'text-ink'}`}>
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="h-4.5 w-4.5 shrink-0 cursor-pointer accent-button"
        />
        <span>{children}</span>
      </label>
      {end}
    </div>
  );
}

function Required() {
  return <span className="text-[13px] font-semibold text-primary">[필수]</span>;
}

function ViewLink({ href }: { href: string }) {
  return (
    <Link
      href={href}
      target="_blank"
      aria-label="이용약관 새 탭에서 보기"
      className="inline-flex shrink-0 items-center gap-0.5 text-[13px] text-ink-muted underline-offset-4 hover:text-ink hover:underline"
    >
      보기
      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
    </Link>
  );
}

/** 로그인 계열 화면 · 설정 아래 한 줄 — 이용약관 · 개인정보처리방침 */
export function LegalLinks({ className = '' }: { className?: string }) {
  return (
    <p className={`text-xs text-ink-faint ${className}`}>
      <Link href="/terms" className="underline-offset-4 hover:text-ink-muted hover:underline">
        이용약관
      </Link>
      <span aria-hidden className="mx-1.5">
        ·
      </span>
      <Link href="/privacy" className="font-semibold underline-offset-4 hover:text-ink-muted hover:underline">
        개인정보처리방침
      </Link>
    </p>
  );
}
