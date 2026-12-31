import {
  INTERVIEW_STAGE_HINT,
  computeJobsSummary,
  computeUpcomingDeadlines,
} from '../../lib/jobs-stats';
import type { ReactNode } from 'react';
import { getToday, loadCompanies, settle } from '../../lib/today-data';
import { InfoTip } from '../ui/InfoTip';
import { CardLink, CardMessage, LOAD_ERROR_COPY, TodayPanel } from './Card';

// 숫자 정의는 기업 통계와 같은 computeJobsSummary (lib/jobs-stats.ts).
export async function JobsSection() {
  const { today } = getToday();
  const rows = await settle(loadCompanies());

  if (!rows) {
    return (
      <TodayPanel id="jobs-title" title="채용 현황">
        <CardMessage>{LOAD_ERROR_COPY}</CardMessage>
      </TodayPanel>
    );
  }

  const {
    applied,
    documentPassed: docPassed,
    documentFailed,
    documentPassRate: passRate,
    interviewing,
  } = computeJobsSummary(rows);
  // 가까운 순으로 정렬돼 옴 — 숫자 색은 가장 가까운 마감으로(채용 표 D-day 색과 같은 기준).
  const upcomingList = computeUpcomingDeadlines(rows, today, 7);
  const nearest = upcomingList[0]?.daysLeft;
  const upcomingTone: StatTone =
    nearest === undefined ? 'strong' : nearest <= 1 ? 'alert' : nearest <= 3 ? 'warn' : 'strong';
  // 통과율 분모는 '서류 결과가 나온 곳'만 — 결과 대기 중인 지원까지 넣으면
  // 라벨(통과율)과 측정이 어긋남.
  const decided = docPassed + documentFailed;

  return (
    <TodayPanel
      id="jobs-title"
      title="채용 현황"
      aside={<CardLink href="/jobs">채용 리스트</CardLink>}
    >
      {/* 칸이 좁을 땐 라벨 길이만큼은 확보(‘면접 단계 ⓘ’가 두 줄로 꺾이지 않게), 넓으면 4등분 */}
      <dl className="grid grid-cols-[repeat(4,minmax(max-content,1fr))]">
        <Stat label="지원" value={applied} />
        <Stat label="서류 합격" value={docPassed} />
        <Stat
          label="면접 단계"
          value={interviewing}
          tip={<InfoTip id="today-interview-hint" label="면접 단계 기준" lines={[INTERVIEW_STAGE_HINT]} />}
        />
        <Stat label="7일 안 마감" value={upcomingList.length} tone={upcomingTone} />
      </dl>
      <p className="text-sm text-ink-soft">
        서류 통과율{' '}
        <strong className="font-semibold text-ink-strong">
          {passRate === null ? '—' : `${passRate}%`}
        </strong>
        {decided > 0 ? ` · ${decided}곳 중 ${docPassed}곳 통과` : ' · 아직 서류 결과가 없어요'}
      </p>
    </TodayPanel>
  );
}

// 'alert'(오늘 · 내일 마감) · 'warn'(D-2~3) — 라벨도 같은 색. 'strong'은 숫자만 진하게, 라벨은 ink-muted.
type StatTone = 'alert' | 'warn' | 'strong';
const TONE_CLASS: Record<StatTone, string> = {
  alert: 'text-alert',
  warn: 'text-warn',
  strong: 'text-ink-strong',
};

function Stat({
  label,
  value,
  tone,
  tip,
}: {
  label: string;
  value: number;
  /** 없으면 숫자 색을 따로 주지 않음(카드 기본 글자색) */
  tone?: StatTone;
  /** 라벨 옆 ⓘ 말풍선(InfoTip) */
  tip?: ReactNode;
}) {
  const warning = tone === 'alert' || tone === 'warn';
  return (
    <div className="border-l border-rule px-3 first:border-l-0 first:pl-0 last:pr-0">
      <dt
        className={`flex items-center gap-0.5 text-[13px] whitespace-nowrap ${warning ? TONE_CLASS[tone] : 'text-ink-muted'} ${tip ? '-my-0.5' : ''}`}
      >
        {label}
        {tip}
      </dt>
      <dd className={`mt-0.5 text-2xl leading-[1.2] font-semibold ${tone ? TONE_CLASS[tone] : ''}`}>{value}</dd>
    </div>
  );
}
