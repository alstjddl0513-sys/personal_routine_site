import { Suspense } from 'react';
import {
  getDayNotes,
  getRoutineChallenges,
  getRoutineChecks,
  getTimeBlocks,
} from '../../../lib/api';
import {
  parseISODate,
  todayInSeoul,
  toISODate,
  weekOf,
  type WeekInfo,
} from '../../../lib/routines-week';
import { ChallengesList } from '../../../components/routines/challenges/ChallengesList';
import { RoutineDayView } from '../../../components/routines/RoutineDayView';
import { RoutineRetro } from '../../../components/routines/RoutineRetro';
import { RoutineTable } from '../../../components/routines/RoutineTable';
import { RoutineWeekNav } from '../../../components/routines/RoutineWeekNav';
import { Skeleton } from '../../../components/Skeleton';

function first(raw: string | string[] | undefined): string | undefined {
  return Array.isArray(raw) ? raw[0] : raw;
}

export const metadata = {
  title: '루틴 트래커 · Rally',
};

export default async function RoutinesPage({
  searchParams,
}: PageProps<'/routines'>) {
  const sp = await searchParams;
  const weekParam = first(sp.week);
  const today = new Date();
  const anchor = (weekParam ? parseISODate(weekParam) : null) ?? today;
  const week = weekOf(anchor);

  return (
    <div className="min-h-screen bg-paper font-plex text-[15px] leading-normal text-ink tabular-nums">
      <div className="mx-auto flex max-w-310 flex-col gap-7 px-4 pt-6 pb-16 md:px-10 md:pt-9">
        <header className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
          {/* 모바일은 상단 하위 탭이 이미 "트래커"라 제목 숨김(rally-mobile-routines) */}
          <h1 className="text-[26px] leading-tight font-bold tracking-[-0.01em] max-md:hidden">루틴 트래커</h1>
          <RoutineWeekNav week={week} />
        </header>

        <Suspense fallback={<RoutinesSkeleton />}>
          <RoutinesContent week={week} />
        </Suspense>
      </div>
    </div>
  );
}

async function RoutinesContent({ week }: { week: WeekInfo }) {
  // Retro is one note per week, stored in day_notes keyed by the week's Monday.
  const [blocks, checks, retroNotes, challenges] = await Promise.all([
    getTimeBlocks(),
    getRoutineChecks({ from: week.from, to: week.to }),
    getDayNotes({ from: week.from, to: week.from }),
    getRoutineChallenges(),
  ]);
  const retroContent = retroNotes[0]?.content ?? '';
  // 오늘 열·미래 날짜 판단은 서울 기준.
  const todayIso = toISODate(todayInSeoul());

  return (
    // 보이는 순서 그대로(order-* 없이). 하루 보기는 모바일만, 표는 데스크톱만이라
    // 데스크톱: 챌린지 → 표 → 회고 / 모바일: 하루 보기 → 챌린지 → 회고.
    <>
      <RoutineDayView blocks={blocks} checks={checks} days={week.days} />
      {/* "지금 뭐에 도전 중인지" 먼저 보이게 */}
      <ChallengesList challenges={challenges} blocks={blocks} />
      <RoutineTable
        blocks={blocks}
        checks={checks}
        days={week.days}
        todayIso={todayIso}
      />
      {/* 일주일 돌아보는 글이라 체크 · 챌린지 다음, 맨 끝 */}
      <RoutineRetro
        key={week.from}
        weekStart={week.from}
        initialContent={retroContent}
      />
    </>
  );
}

function RoutinesSkeleton() {
  return (
    <>
      <Skeleton className="h-52" />
      <Skeleton className="h-96" />
      <Skeleton className="h-48" />
    </>
  );
}
