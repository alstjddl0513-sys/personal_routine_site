import type { User } from '@supabase/supabase-js';

// 약관 동의 기록 — Supabase auth user_metadata에 남김(DB 마이그레이션 없이 베타용).
// 약관을 바꾸면 TERMS_VERSION을 올림 → 예전 버전에 동의한 사람은 다음 화면 이동 때 동의 화면을 한 번 더 봄.
// 값은 시행일과 맞춤(lib/legal/content.ts의 LEGAL_EFFECTIVE_DATE).
export const TERMS_VERSION = '2027-01-02';

export type ConsentState = {
  age14: boolean;
  terms: boolean;
  privacy: boolean;
};

export const EMPTY_CONSENT: ConsentState = { age14: false, terms: false, privacy: false };

export function isConsentComplete(c: ConsentState): boolean {
  return c.age14 && c.terms && c.privacy;
}

/** signUp options.data · auth.updateUser({ data })에 그대로 넘기는 값 */
export function consentMetadata() {
  const now = new Date().toISOString();
  return {
    terms_version: TERMS_VERSION,
    terms_agreed_at: now,
    privacy_agreed_at: now,
    age_14_confirmed: true,
  };
}

/** 지금 버전 약관에 동의했는지 — proxy가 화면 요청마다 확인 */
export function hasCurrentConsent(user: Pick<User, 'user_metadata'> | null | undefined): boolean {
  return user?.user_metadata?.terms_version === TERMS_VERSION;
}
