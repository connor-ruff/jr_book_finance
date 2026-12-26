'use client';

import { Fragment, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, Text, Title } from '@tremor/react';
import { compareType, fmtDate, fmtDateTime, rowKey } from '@/components/refresh/format';
import { Timeline, type Range, type Sort } from '@/components/refresh/timeline';
import type { ConfigRefreshStatus } from '@/lib/types/config';

async function fetchRefresh(): Promise<ConfigRefreshStatus[]> {
  const res = await fetch('/api/config/refresh');
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error ?? `HTTP ${res.status}`);
  }
  return (await res.json()).data as ConfigRefreshStatus[];
}

// Show just the host (e.g. "kdpreports.amazon.com"), not the full URL
function linkLabel(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return 'Open';
  }
}

const Th = ({ children }: { children: React.ReactNode }) => (
  <th className="whitespace-nowrap border-b border-slate-200 bg-slate-50 px-3 py-2 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
    {children}
  </th>
);

const Td = ({ children, mono }: { children: React.ReactNode; mono?: boolean }) => (
  <td className={`border-b border-slate-100 px-3 py-2 text-sm text-slate-700 ${mono ? 'font-mono text-xs' : ''}`}>
    {children}
  </td>
);

// One row per source within each type, taking the latest date and load time across its sub-sources
function condense(rows: ConfigRefreshStatus[]): ConfigRefreshStatus[] {
  const later = (a: string | null, b: string | null) => ((a ?? '') >= (b ?? '') ? a : b);
  const bySource = new Map<string, ConfigRefreshStatus>();
  for (const r of rows) {
    const key = `${r.type}|${r.source}`;
    const cur = bySource.get(key);
    bySource.set(key, {
      ...r,
      subSource: null,
      latestDataAvailable: later(r.latestDataAvailable, cur?.latestDataAvailable ?? null),
      latestLoadTimestamp: later(r.latestLoadTimestamp, cur?.latestLoadTimestamp ?? null),
    });
  }
  return Array.from(bySource.values());
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`rounded-full border px-3 py-1 text-xs font-medium ${
        active
          ? 'border-blue-600 bg-blue-50 text-blue-700'
          : 'border-slate-200 bg-white text-slate-500 hover:bg-slate-50'
      }`}
    >
      {children}
    </button>
  );
}

const RANGES: { value: Range; label: string }[] = [
  { value: 3, label: '3M' },
  { value: 6, label: '6M' },
  { value: 12, label: '1Y' },
  { value: 'all', label: 'All' },
];

export default function RefreshMonitorPage() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['config-refresh'],
    queryFn: fetchRefresh,
    staleTime: 60 * 1000,
  });

  // Empty selection means every source is shown
  const [selected, setSelected] = useState<string[]>([]);
  const [range, setRange] = useState<Range>(3);
  const [sort, setSort] = useState<Sort>('source');
  const [condensed, setCondensed] = useState(false);

  const sources = Array.from(new Set((data ?? []).map((r) => r.source)));
  const filtered = (data ?? []).filter((r) => selected.length === 0 || selected.includes(r.source));
  const rows = (condensed ? condense(filtered) : [...filtered]).sort(compareType);
  const toggle = (source: string) =>
    setSelected((cur) => (cur.includes(source) ? cur.filter((s) => s !== source) : [...cur, source]));

  return (
    <div className="space-y-6">
      <header>
        <Title>Refresh Monitor</Title>
        <Text className="mt-1">
          Where each source’s data ends (CONFIG.REFRESH_DASHBOARD). Hover a row to see when it was last loaded.
        </Text>
      </header>

      {error ? (
        <Card className="border-red-200">
          <Text className="text-red-600">{(error as Error).message}</Text>
        </Card>
      ) : null}

      {isLoading ? (
        <Card className="h-64 animate-pulse bg-slate-100" />
      ) : data ? (
        <>
        <div className="flex flex-wrap items-center gap-2">
          <Chip active={selected.length === 0} onClick={() => setSelected([])}>All sources</Chip>
          {sources.map((source) => (
            <Chip key={source} active={selected.includes(source)} onClick={() => toggle(source)}>
              {source}
            </Chip>
          ))}
        </div>

        <Card>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <Title className="text-base">Data available through</Title>
            <div className="flex flex-wrap items-center gap-2">
              <Chip active={!condensed} onClick={() => setCondensed(false)}>Detailed</Chip>
              <Chip active={condensed} onClick={() => setCondensed(true)}>Condensed</Chip>
              <span className="mx-1 h-4 w-px bg-slate-200" />
              {RANGES.map((r) => (
                <Chip key={r.value} active={range === r.value} onClick={() => setRange(r.value)}>
                  {r.label}
                </Chip>
              ))}
              <span className="mx-1 h-4 w-px bg-slate-200" />
              <Chip active={sort === 'source'} onClick={() => setSort('source')}>By name</Chip>
              <Chip active={sort === 'oldest'} onClick={() => setSort('oldest')}>Oldest first</Chip>
            </div>
          </div>
          <Timeline rows={rows} range={range} sort={sort} />
        </Card>

        <Card className="overflow-x-auto p-0">
          <table className="w-full">
            <thead>
              <tr>
                <Th>Source</Th>
                {condensed ? null : <Th>Sub-source</Th>}
                <Th>Data Through</Th>
                <Th>Last Loaded</Th>
                <Th>Link</Th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <Fragment key={rowKey(r)}>
                  {r.type !== rows[i - 1]?.type ? (
                    <tr>
                      <th
                        colSpan={condensed ? 4 : 5}
                        className="border-b border-slate-200 px-3 pb-1 pt-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-500"
                      >
                        {r.type}
                      </th>
                    </tr>
                  ) : null}
                  <tr className="hover:bg-slate-50">
                    <Td mono>{r.source}</Td>
                    {condensed ? null : <Td mono>{r.subSource ?? '—'}</Td>}
                    <Td>{fmtDate(r.latestDataAvailable)}</Td>
                    <Td>{fmtDateTime(r.latestLoadTimestamp)}</Td>
                    <Td>
                      {r.url ? (
                        <a
                          href={r.url}
                          target="_blank"
                          rel="noreferrer"
                          title={r.url}
                          className="text-blue-600 underline hover:text-blue-800"
                        >
                          {linkLabel(r.url)} ↗
                        </a>
                      ) : (
                        '—'
                      )}
                    </Td>
                  </tr>
                </Fragment>
              ))}
            </tbody>
          </table>
        </Card>
        </>
      ) : null}
    </div>
  );
}
