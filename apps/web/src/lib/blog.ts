// 블로그 목록 한 번에 불러오는 글 수 — 서버 첫 요청(page.tsx)과 [더 보기](BlogList)가 같이 씀
export const BLOG_PAGE_SIZE = 50;

// 글 날짜(서울) — 올해면 "11월 5일", 아니면 "2025년 3월 2일". 블로그 목록(BlogList)과 오늘 페이지(BlogSection)가 같이 씀
const seoulParts = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Seoul',
  year: 'numeric',
  month: 'numeric',
  day: 'numeric',
});
function seoulYMD(d: Date): [number, number, number] {
  const p = seoulParts.formatToParts(d);
  const get = (t: string) => Number(p.find((x) => x.type === t)?.value);
  return [get('year'), get('month'), get('day')];
}
export function formatBlogDate(iso: string): string {
  const [y, m, d] = seoulYMD(new Date(iso));
  const [thisYear] = seoulYMD(new Date());
  return y === thisYear ? `${m}월 ${d}일` : `${y}년 ${m}월 ${d}일`;
}
