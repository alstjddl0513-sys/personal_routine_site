import type { ReactNode } from 'react';

// 약관 본문(lib/legal/content.ts)만 읽는 아주 작은 마크다운 부분집합.
// 빈 줄로 나눈 덩어리 하나가 블록 하나: `### ` 조 제목, `|` 표, `- ` 목록,
// `1. ` 번호 목록(들여쓴 `   - ` 하위 목록 허용), 그 밖은 문단.
// 라이브러리를 들이지 않으려고 직접 씀 — 본문 문법을 늘리면 여기도 같이 늘림.

type ListItem = { text: string; children: string[] };

type Block =
  | { kind: 'heading'; text: string }
  | { kind: 'paragraph'; text: string }
  | { kind: 'bullets'; items: string[] }
  | { kind: 'ordered'; start: number; items: ListItem[] }
  | { kind: 'table'; head: string[]; rows: string[][] };

const ORDERED_RE = /^(\d+)\.\s+(.*)$/;
const NESTED_RE = /^\s+-\s+(.*)$/;

function splitRow(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((c) => c.trim());
}

export function parseLegal(source: string): Block[] {
  const blocks: Block[] = [];
  for (const chunk of source.split(/\n\s*\n/)) {
    const lines = chunk.split('\n').filter((l) => l.trim() !== '');
    if (lines.length === 0) continue;
    const first = lines[0];

    if (first.startsWith('### ')) {
      blocks.push({ kind: 'heading', text: first.slice(4).trim() });
      continue;
    }
    if (first.trim().startsWith('|')) {
      const [head, , ...rows] = lines.map(splitRow);
      blocks.push({ kind: 'table', head, rows });
      continue;
    }
    if (first.startsWith('- ')) {
      blocks.push({ kind: 'bullets', items: lines.map((l) => l.replace(/^-\s+/, '')) });
      continue;
    }
    const firstOrdered = ORDERED_RE.exec(first);
    if (firstOrdered) {
      const items: ListItem[] = [];
      for (const line of lines) {
        const ordered = ORDERED_RE.exec(line);
        const nested = NESTED_RE.exec(line);
        if (ordered) items.push({ text: ordered[2], children: [] });
        else if (nested && items.length > 0) items[items.length - 1].children.push(nested[1]);
        else if (items.length > 0) items[items.length - 1].text += ` ${line.trim()}`;
      }
      blocks.push({ kind: 'ordered', start: Number(firstOrdered[1]), items });
      continue;
    }
    blocks.push({ kind: 'paragraph', text: lines.join(' ') });
  }
  return blocks;
}

// 아직 정하지 않은 값 `[확인 필요 …]`은 눈에 띄게 — 게시 전에 빠짐없이 채우도록.
function Inline({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]*확인 필요[^\]]*\])/);
  return (
    <>
      {parts.map((part, i) =>
        /확인 필요/.test(part) && part.startsWith('[') ? (
          <mark key={i} className="rounded-sm bg-transparent px-0.5 font-semibold text-warn">
            {part}
          </mark>
        ) : (
          part
        ),
      )}
    </>
  );
}

export function LegalBody({ source }: { source: string }): ReactNode {
  return parseLegal(source).map((block, i) => {
    switch (block.kind) {
      case 'heading':
        return (
          <h2 key={i} className="mt-8 text-[17px] font-bold text-heading first:mt-0">
            {block.text}
          </h2>
        );
      case 'paragraph':
        return (
          <p key={i} className="mt-3">
            <Inline text={block.text} />
          </p>
        );
      case 'bullets':
        return (
          <ul key={i} className="mt-3 list-disc space-y-1.5 pl-5">
            {block.items.map((item, j) => (
              <li key={j}>
                <Inline text={item} />
              </li>
            ))}
          </ul>
        );
      case 'ordered':
        return (
          <ol key={i} start={block.start} className="mt-3 list-decimal space-y-1.5 pl-5">
            {block.items.map((item, j) => (
              <li key={j}>
                <Inline text={item.text} />
                {item.children.length > 0 ? (
                  <ul className="mt-1.5 list-disc space-y-1 pl-5">
                    {item.children.map((child, k) => (
                      <li key={k}>
                        <Inline text={child} />
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ol>
        );
      case 'table':
        return (
          <div key={i} className="mt-3 overflow-x-auto rounded-md border border-line">
            <table className="w-full min-w-[520px] border-collapse text-left text-[14px]">
              <thead className="bg-thead text-ink-soft">
                <tr>
                  {block.head.map((cell, j) => (
                    <th key={j} className="border-b border-line px-3 py-2 font-semibold">
                      {cell}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row, j) => (
                  <tr key={j} className="border-b border-divider last:border-b-0">
                    {row.map((cell, k) => (
                      <td key={k} className="px-3 py-2 align-top">
                        <Inline text={cell} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
    }
  });
}
