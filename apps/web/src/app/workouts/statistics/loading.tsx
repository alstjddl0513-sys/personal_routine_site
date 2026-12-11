import { Skeleton } from '../../../components/Skeleton';

// 루틴 통계 loading과 같은 틀. 블록은 page.tsx의 WorkoutsStatisticsSkeleton과 같은 순서
// (요약 띠 → 주간 볼륨 · 최근 운동한 날 → 부위별 목표 → 종목 카드)라 바뀔 때 튀지 않음.
export default function Loading() {
  return (
    <div className="min-h-screen bg-paper font-plex text-[15px] leading-normal text-ink tabular-nums">
      <div className="mx-auto flex max-w-310 flex-col gap-6 px-4 pt-6 pb-16 md:px-10 md:pt-9">
        <h1 className="text-[26px] leading-tight font-bold tracking-[-0.01em]">운동 통계</h1>
        <Skeleton className="h-40" />
        <div className="grid grid-cols-1 gap-5 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
          <Skeleton className="h-80" />
          <Skeleton className="h-80" />
        </div>
        <Skeleton className="h-32" />
        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-3">
          <Skeleton className="h-44" />
          <Skeleton className="h-44" />
          <Skeleton className="h-44" />
        </div>
      </div>
    </div>
  );
}
