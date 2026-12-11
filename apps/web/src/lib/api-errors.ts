// API 연결 실패 신호 — /api/proxy(서버)가 붙이고, lib/api.ts의 apiFetch(브라우저)가 읽어
// ApiErrorNotice에 알림. 서버 · 클라이언트 둘 다 import하므로 'use client' 없이 상수만.
export const UPSTREAM_ERROR_HEADER = 'x-rally-upstream-error';
export const UPSTREAM_ERROR_MESSAGE = '서버와 연결이 잠깐 끊겼어요. 잠시 후 다시 해보세요.';
export const API_UNAVAILABLE_EVENT = 'rally:api-unavailable';
