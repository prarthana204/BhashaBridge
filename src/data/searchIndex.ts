import { DESTINATIONS } from './destinations';

export interface SearchItem {
  kind: 'destination' | 'module' | 'conversation' | 'phrase';
  label: string;
  sub: string;
  to: string;
  keywords: string;
}

let index: SearchItem[] | null = null;

export function buildIndex(): SearchItem[] {
  if (index) return index;
  const items: SearchItem[] = [];

  for (const d of DESTINATIONS) {
    items.push({
      kind: 'destination',
      label: d.name,
      sub: `${d.kind} · ${d.primaryLanguages.join(', ')}`,
      to: `/d/${d.id}`,
      keywords: `${d.name} ${d.region} ${d.primaryLanguages.join(' ')} ${d.widelySpoken.join(' ')}`.toLowerCase(),
    });

    for (const lang of d.content) {
      for (const m of lang.modules) {
        items.push({
          kind: 'module',
          label: `${m.name} — ${d.name}`,
          sub: m.blurb,
          to: `/d/${d.id}/${lang.code}/${m.id}`,
          keywords: `${m.name} ${m.blurb} ${d.name}`.toLowerCase(),
        });
        for (const c of m.conversations) {
          items.push({
            kind: 'conversation',
            label: `${c.title} — ${d.name}`,
            sub: c.scenario,
            to: `/d/${d.id}/${lang.code}/${m.id}/${c.id}`,
            keywords: `${c.title} ${c.scenario} ${c.lines.map((l) => l.english).join(' ')}`.toLowerCase(),
          });
        }
      }
      for (const p of lang.emergency) {
        items.push({
          kind: 'phrase',
          label: p.english,
          sub: `${p.roman} · ${d.name}`,
          to: `/emergency`,
          keywords: `${p.english} ${p.roman} emergency ${d.name}`.toLowerCase(),
        });
      }
    }
  }

  index = items;
  return items;
}

export function search(query: string): SearchItem[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return buildIndex()
    .filter((it) => it.keywords.includes(q) || it.label.toLowerCase().includes(q))
    .slice(0, 40);
}
