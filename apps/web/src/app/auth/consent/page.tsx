'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  AUTH_CARD,
  AUTH_PRIMARY,
  AuthError,
  AuthShell,
  BusyLabel,
} from '@/components/auth/AuthShell';
import { BUTTON_SECONDARY } from '@/components/jobs/cells/popover-style';
import { ConsentChecks } from '@/components/legal/ConsentChecks';
import { createSupabaseBrowserClient } from '@/lib/supabase/client';
import { deleteMyAccount } from '@/lib/api';
import {
  consentMetadata,
  EMPTY_CONSENT,
  isConsentComplete,
  type ConsentState,
} from '@/lib/legal/consent';

// 약관 동의 화면 — 지금 버전 약관에 동의 안 한 로그인 사용자를 proxy가 이리로 보냄.
// 주로 첫 Google 로그인(가입 화면을 거치지 않음)과, 약관이 생기거나 바뀌기 전에 가입한 사람.
// 동의하면 user_metadata에 기록하고 원래 가려던 곳(next)으로. 동의하지 않으면 로그아웃,
// 새로 만든 계정을 남기고 싶지 않으면 그 자리에서 지울 수 있음(지우기는 한 번 더 확인).

type Busy = null | 'agree' | 'leave' | 'delete';

function safeNext(raw: string | null): string {
  // open-redirect 방지 — 콜백과 같은 규칙(상대 경로만, // · 백슬래시 막음)
  return raw && raw.startsWith('/') && !raw.startsWith('//') && !raw.includes('\\') ? raw : '/today';
}

function ConsentForm() {
  const next = safeNext(useSearchParams().get('next'));
  const [consent, setConsent] = useState<ConsentState>(EMPTY_CONSENT);
  const [busy, setBusy] = useState<Busy>(null);
  const [error, setError] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [isGoogle, setIsGoogle] = useState(false);

  useEffect(() => {
    let alive = true;
    createSupabaseBrowserClient()
      .auth.getUser()
      .then(({ data }) => {
        if (alive) setIsGoogle(data.user?.app_metadata?.provider === 'google');
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  async function agree() {
    setError(null);
    setBusy('agree');
    try {
      const { error: updateError } = await createSupabaseBrowserClient().auth.updateUser({
        data: consentMetadata(),
      });
      if (updateError) throw updateError;
      // 전체 이동 — proxy가 새 동의 기록으로 다시 판단하게
      window.location.replace(next);
    } catch {
      setError('동의를 저장하지 못했어요. 잠시 후 다시 해보세요.');
      setBusy(null);
    }
  }

  async function leave() {
    setError(null);
    setBusy('leave');
    await createSupabaseBrowserClient().auth.signOut().catch(() => {});
    window.location.replace('/login');
  }

  async function removeAccount() {
    setError(null);
    setBusy('delete');
    try {
      await deleteMyAccount();
      await createSupabaseBrowserClient().auth.signOut().catch(() => {});
      window.location.replace('/login');
    } catch {
      setError('계정을 지우지 못했어요. 잠시 후 다시 해보세요.');
      setBusy(null);
    }
  }

  const locked = busy !== null;

  return (
    <div className={AUTH_CARD}>
      <AuthError message={error} />

      <div className="flex flex-col gap-1.5">
        <h2 className="text-[17px] font-bold text-ink-strong">Rally를 시작하기 전에 확인해 주세요</h2>
        <p className="text-[14px] leading-relaxed text-ink-soft">
          {isGoogle
            ? 'Google에서 받은 이메일, 이름, 프로필 사진 주소로 계정을 만들어요.'
            : 'Rally 이용약관과 개인정보처리방침이 생겼어요. 한 번만 확인해 주세요.'}
        </p>
      </div>

      <ConsentChecks value={consent} onChange={setConsent} disabled={locked} />

      <button
        type="button"
        onClick={agree}
        disabled={!isConsentComplete(consent) || locked}
        data-busy={busy === 'agree'}
        className={AUTH_PRIMARY}
      >
        <BusyLabel busy={busy === 'agree'} idle="동의하고 시작하기" busyText="저장 중…" />
      </button>

      <button
        type="button"
        onClick={leave}
        disabled={locked}
        className={`${BUTTON_SECONDARY} h-11 w-full text-[15px]`}
      >
        동의하지 않고 나가기
      </button>

      {/* 계정 지우기는 기록까지 사라져서 한 번 더 확인 — 버튼과 떨어진 작은 글자 */}
      <div className="pt-1 text-center text-[13px] text-ink-muted">
        {confirmDelete ? (
          <p className="flex flex-col items-center gap-2">
            <span>계정과 지금까지의 기록이 모두 지워져요. 지울까요?</span>
            <span className="flex gap-3">
              <button
                type="button"
                onClick={removeAccount}
                disabled={locked}
                className="cursor-pointer font-semibold text-alert underline-offset-4 hover:underline disabled:opacity-50"
              >
                {busy === 'delete' ? '지우는 중…' : '지우기'}
              </button>
              <button
                type="button"
                onClick={() => setConfirmDelete(false)}
                disabled={locked}
                className="cursor-pointer underline-offset-4 hover:underline disabled:opacity-50"
              >
                그만두기
              </button>
            </span>
          </p>
        ) : (
          <button
            type="button"
            onClick={() => setConfirmDelete(true)}
            disabled={locked}
            className="cursor-pointer underline-offset-4 hover:text-ink hover:underline disabled:opacity-50"
          >
            가입을 취소하고 계정 지우기
          </button>
        )}
      </div>
    </div>
  );
}

export default function ConsentPage() {
  return (
    <AuthShell title="약관 동의">
      <Suspense fallback={null}>
        <ConsentForm />
      </Suspense>
    </AuthShell>
  );
}
