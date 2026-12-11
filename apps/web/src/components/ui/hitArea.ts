// 보이는 크기는 그대로, 누르는 자리만 투명 ::before로 넓힘 — 모바일 손가락용(약 40px).
// 글자 링크(높이 20px 안팎)는 위아래만, 작은 아이콘 버튼(24px)은 사방으로.
export const HIT_AREA_Y = "relative before:absolute before:inset-x-0 before:-inset-y-2.5 before:content-['']";
export const HIT_AREA = "relative before:absolute before:-inset-2 before:content-['']";
// 36px 칩 → 40px. 위아래 2px씩만 — 칩 줄 사이(6~10px)를 넘지 않아 옆 줄 칩과 안 겹침.
export const HIT_AREA_CHIP = "relative before:absolute before:inset-x-0 before:-inset-y-0.5 before:content-['']";
