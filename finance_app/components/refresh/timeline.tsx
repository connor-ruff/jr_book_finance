'use client';

import { Fragment } from 'react';
import type { ConfigRefreshStatus } from '@/lib/types/config';
import { compareType, fmtDate, fmtDateTime, rowKey } from './format';

const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const LABEL_COL = 'w-52 shrink-0 pr-3';

// All date math is done in UTC so that DST can't shift bar ends
const toMs = (isoDate: string) => Date.parse(`${isoDate}T00:00:00Z`);

export type Range = 3 | 6 | 12 | 'all';
export type Sort = 'source' | 'oldest';

export function Timeline({
  rows,
  range,
  sort,
}: {
  rows: ConfigRefreshStatus[];
  range: Range;
  sort: Sort;
}) {
  const now = new Date();
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const ends = rows.flatMap((r) => (r.latestDataAvailable ? [toMs(r.latestDataAvailable)] : []));

  // Axis starts on a month boundary and leaves room on the right for the date labels
  const anchor = new Date(range === 'all' ? Math.min(today, ...ends) : today);
  const start = Date.UTC(
    anchor.getUTCFullYear(),
    anchor.getUTCMonth() - (range === 'all' ? 1 : range),
    1,
  );
  const last = Math.max(today, ...ends);
  const end = last + (last - start) * 0.14;
  const pct = (ms: number) => ((ms - start) / (end - start)) * 100;

  const ticks: { ms: number; label: string }[] = [];
  const first = new Date(start);
  for (let i = 0; ; i++) {
    const d = new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + i, 1));
    if (d.getTime() > end) break;
    const month = d.getUTCMonth();
    ticks.push({
      ms: d.getTime(),
      label: month === 0 || i === 0 ? `${MONTHS[month]} ’${String(d.getUTCFullYear()).slice(2)}` : MONTHS[month],
    });
  }
  // Thin the labels on long ranges; gridlines stay monthly
  const every = Math.ceil(ticks.length / 12);

  // Rows always stay within their type section; the sort applies inside each one
  const sorted = [...rows].sort(
    (a, b) =>
      compareType(a, b) ||
      (sort === 'oldest' ? (a.latestDataAvailable ?? '').localeCompare(b.latestDataAvailable ?? '') : 0),
  );

  const gridlines = (
    <>
      {ticks.map((t) => (
        <span key={t.ms} className="absolute inset-y-0 w-px bg-slate-100" style={{ left: `${pct(t.ms)}%` }} />
      ))}
      <span
        className="absolute inset-y-0 border-l border-dashed border-slate-400"
        style={{ left: `${pct(today)}%` }}
      />
    </>
  );

  return (
    <div className="overflow-x-auto">
      <div className="min-w-[640px]">
        <div className="flex">
          <div className={LABEL_COL} />
          <div className="relative h-10 flex-1 border-b border-slate-200 text-xs text-slate-500">
            {ticks.map((t, i) =>
              i % every === 0 ? (
                <span key={t.ms} className="absolute bottom-1 whitespace-nowrap" style={{ left: `${pct(t.ms)}%` }}>
                  {t.label}
                </span>
              ) : null,
            )}
            <span
              className="absolute top-0 -translate-x-1/2 whitespace-nowrap font-medium text-slate-600"
              style={{ left: `${pct(today)}%` }}
            >
              Today
            </span>
          </div>
        </div>

        {sorted.map((r, i) => {
          const section = r.type !== sorted[i - 1]?.type;
          const header =
            sort === 'source' && r.subSource != null && (section || r.source !== sorted[i - 1]?.source);
          const standalone = sort === 'source' && r.subSource == null;
          const label = sort === 'source' ? r.subSource ?? r.source : [r.source, r.subSource].filter(Boolean).join(' · ');
          const ms = r.latestDataAvailable ? toMs(r.latestDataAvailable) : null;
          const width = ms == null ? 0 : Math.max(0, pct(ms));
          // Data that ends before the visible window gets an arrow instead of a bar
          const offscreen = ms != null && ms < start;

          return (
            <Fragment key={rowKey(r)}>
              {section ? (
                <div className="flex">
                  <div className="w-full border-b border-slate-200 pb-1 pt-4 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    {r.type}
                  </div>
                </div>
              ) : null}
              {header ? (
                <div className="flex">
                  <div className={`${LABEL_COL} pt-3 text-xs font-semibold text-slate-900`}>{r.source}</div>
                  <div className="relative flex-1">{gridlines}</div>
                </div>
              ) : null}
              <div tabIndex={0} className="group flex outline-none hover:bg-slate-50 focus:bg-slate-50">
                <div
                  className={`${LABEL_COL} truncate py-1.5 text-xs ${standalone ? 'font-semibold text-slate-900' : 'text-slate-600'}`}
                  title={label}
                >
                  {label}
                </div>
                <div className="relative h-7 flex-1">
                  {gridlines}
                  <span
                    className="absolute left-0 top-1.5 h-4 rounded-r bg-blue-600 group-hover:bg-blue-700"
                    style={{ width: `${width}%` }}
                  />
                  <span
                    className="absolute top-1.5 ml-1.5 whitespace-nowrap rounded bg-white/90 px-1 text-xs leading-4 text-slate-700"
                    style={{ left: `${width}%` }}
                  >
                    {ms == null ? 'No data' : `${offscreen ? '← ' : ''}${fmtDate(r.latestDataAvailable)}`}
                  </span>
                  <div
                    role="tooltip"
                    className="pointer-events-none absolute right-0 top-full z-20 hidden whitespace-nowrap rounded-md border border-slate-200 bg-white px-3 py-2 text-xs text-slate-600 shadow-md group-hover:block group-focus:block"
                  >
                    <div className="font-semibold text-slate-900">
                      {[r.source, r.subSource].filter(Boolean).join(' · ')}
                    </div>
                    <div>Data through {fmtDate(r.latestDataAvailable)}</div>
                    <div>Last loaded {fmtDateTime(r.latestLoadTimestamp)}</div>
                  </div>
                </div>
              </div>
            </Fragment>
          );
        })}
      </div>
    </div>
  );
}
