import type { ConfigRefreshStatus } from '@/lib/types/config';

export const rowKey = (r: ConfigRefreshStatus) => `${r.type}|${r.source}|${r.subSource ?? ''}`;

// Display order of the type sections; any type not listed here goes last
const TYPE_ORDER = ['Sales', 'Engagement', 'Config'];

export function typeRank(type: string): number {
  const i = TYPE_ORDER.indexOf(type);
  return i === -1 ? TYPE_ORDER.length : i;
}

export const compareType = (a: ConfigRefreshStatus, b: ConfigRefreshStatus) =>
  typeRank(a.type) - typeRank(b.type) || a.type.localeCompare(b.type);

export function fmtDate(iso: string | null): string {
  if (!iso) return '—';
  return new Date(iso.length === 10 ? `${iso}T00:00:00` : iso).toLocaleDateString('en-US', {
    year: 'numeric', month: 'short', day: 'numeric',
  });
}

export function fmtDateTime(iso: string | null): string {
  if (!iso) return '—';
  return new Date(iso).toLocaleString('en-US', {
    year: 'numeric', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit',
  });
}
