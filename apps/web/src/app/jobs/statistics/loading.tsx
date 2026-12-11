import { Skeleton } from '../../../components/Skeleton';

// 회사 통계로 들어올 때 — 채용 리스트 loading이 (index)로 옮겨가 이 화면엔 안 걸려서 따로 둠.
// 틀 · 블록 순서는 page.tsx(JobsStatisticsSkeleton)와 같아 바뀔 때 튀지 않음.
export default function Loading() {
  return (
    <div className="min-h-screen bg-paper font-plex text-[15px] leading-normal text-ink tabular-nums">
      <div className="mx-auto flex max-w-310 flex-col gap-8 px-4 pt-6 pb-16 md:px-10 md:pt-9">
        <h1 className="text-[26px] leading-tight font-bold tracking-[-0.01em]">회사 통계</h1>
        <div className="grid grid-cols-1 gap-6 border-y border-rule py-7 sm:grid-cols-3">
          <Skeleton className="h-24" />
          <Skeleton className="h-24" />
          <Skeleton className="h-24" />
        </div>
        <div className="flex flex-wrap gap-10">
          <Skeleton className="h-80 min-w-0 flex-[1.4_1_480px]" />
          <Skeleton className="h-80 min-w-0 flex-[1_1_340px]" />
        </div>
        <div className="flex flex-wrap gap-14 border-t border-rule pt-6">
          <Skeleton className="h-40 min-w-0 flex-[1_1_360px]" />
          <Skeleton className="h-40 min-w-0 flex-[1_1_360px]" />
        </div>
      </div>
    </div>
  );
}
