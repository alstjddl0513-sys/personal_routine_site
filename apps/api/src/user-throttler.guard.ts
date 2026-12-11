import { Injectable } from '@nestjs/common';
import { ThrottlerGuard } from '@nestjs/throttler';
import type { AuthedRequest } from './supabase-auth.guard';

// 요청 한도를 사용자별로 셈. API 호출은 전부 Vercel 서버(SSR · /api/proxy)에서 나가서
// IP로 세면 모든 사용자가 한도 하나를 같이 씀. 로그인 요청은 user id로, req.user가
// 없을 때(@Public · /health)만 IP로. 전역 가드는 등록 순서대로 돌아 SupabaseAuthGuard가
// 먼저 req.user를 채움(app.module.ts).
@Injectable()
export class UserThrottlerGuard extends ThrottlerGuard {
  protected getTracker(req: Record<string, unknown>): Promise<string> {
    const userId = (req as unknown as AuthedRequest).user?.id;
    if (userId) return Promise.resolve(`user:${userId}`);
    return super.getTracker(req);
  }
}
