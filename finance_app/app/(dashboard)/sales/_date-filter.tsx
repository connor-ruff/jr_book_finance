'use client';

import { useEffect, useRef, useState } from 'react';
import { DateRangePicker, type DateRangePickerValue } from '@tremor/react';
import { startOfToday } from './_shared';

/**
 * Date filter: one start/end range, three synced ways to change it.
 *   1) quick buttons   2) month-begin / month-end dropdowns   3) custom date picker
 * The range lives in the parent; every control is derived from it, so changing the range with
 * one method immediately updates what the other two show. Month dropdowns snap to whole months;
 * if a custom range isn't month-aligned they show the month each date falls in and flag it.
 */

const DATA_START = new Date(2026, 0, 1); // data begins in 2026
const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const atLeastStart = (d: Date) => (d < DATA_START ? DATA_START : d);
const sameDay = (a: Date, b: Date) => a.getTime() === b.getTime();
const fmtDay = (d: Date) =>
  d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
const monthLabel = (y: number, m: number) => `${MONTH_NAMES[m]} '${String(y).slice(2)}`;

type Preset = { key: string; label: string; range: (today: Date) => [Date, Date] };

const PRESETS: Preset[] = [
  { key: 'mtd', label: 'Month to date', range: (t) => [new Date(t.getFullYear(), t.getMonth(), 1), t] },
  {
    key: 'qtd',
    label: 'Quarter to date',
    range: (t) => [new Date(t.getFullYear(), Math.floor(t.getMonth() / 3) * 3, 1), t],
  },
  { key: 'ytd', label: 'Year to date', range: (t) => [new Date(t.getFullYear(), 0, 1), t] },
  {
    key: 'last30',
    label: 'Last 30 days',
    range: (t) => [atLeastStart(new Date(t.getFullYear(), t.getMonth(), t.getDate() - 29)), t],
  },
  {
    key: 'last3',
    label: 'Last 3 months',
    range: (t) => [atLeastStart(new Date(t.getFullYear(), t.getMonth() - 2, 1)), t],
  },
  {
    key: 'last12',
    label: 'Last 12 months',
    range: (t) => [atLeastStart(new Date(t.getFullYear(), t.getMonth() - 11, 1)), t],
  },
];

export function defaultRange(): { from: Date; to: Date } {
  const [from, to] = PRESETS.find((p) => p.key === 'last3')!.range(startOfToday());
  return { from, to };
}

function Section({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-slate-200 p-3">
      <div className="mb-2 text-xs font-medium text-slate-600">
        {n}. {title}
      </div>
      {children}
    </div>
  );
}

function chip(active: boolean) {
  return `rounded-md border px-2.5 py-1 text-xs transition-colors ${
    active
      ? 'border-slate-900 bg-slate-900 text-white'
      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
  }`;
}

/** Single-select month dropdown, grouped by year. `value` is the month the date falls in. */
function MonthSelect({
  label,
  value,
  flagged,
  onPick,
}: {
  label: string;
  value: { y: number; m: number };
  flagged: boolean;
  onPick: (y: number, m: number) => void;
}) {
  const today = startOfToday();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, [open]);

  const years = Array.from(
    { length: today.getFullYear() - DATA_START.getFullYear() + 1 },
    (_, i) => DATA_START.getFullYear() + i,
  );

  return (
    <div className="relative flex-1" ref={ref}>
      <div className="mb-0.5 text-[11px] text-slate-500">{label}</div>
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-left text-xs text-slate-900 hover:bg-slate-50"
      >
        <span>
          {monthLabel(value.y, value.m)}
          {flagged ? <span className="text-amber-600"> *</span> : null}
        </span>
        <span className="ml-2 text-slate-400">▾</span>
      </button>
      {open ? (
        <div className="absolute z-20 mt-1 max-h-72 w-44 overflow-y-auto rounded-md border border-slate-200 bg-white py-1 shadow-lg">
          {years.map((y) => (
            <div key={y}>
              <div className="px-3 pb-1 pt-2 text-xs font-semibold text-slate-700">{y}</div>
              {MONTH_NAMES.map((name, m) => {
                const future = new Date(y, m, 1) > today;
                const selected = value.y === y && value.m === m;
                return (
                  <button
                    key={m}
                    disabled={future}
                    onClick={() => {
                      onPick(y, m);
                      setOpen(false);
                    }}
                    className={`block w-full py-1 pl-6 pr-3 text-left text-xs ${
                      future
                        ? 'cursor-not-allowed text-slate-300'
                        : selected
                          ? 'bg-slate-900 text-white'
                          : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {name} &apos;{String(y).slice(2)}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}

export function DateFilter({
  from,
  to,
  onChange,
}: {
  from: Date;
  to: Date;
  onChange: (from: Date, to: Date) => void;
}) {
  const today = startOfToday();

  // 1) quick buttons: lit when the current range exactly equals the preset
  const activePreset = PRESETS.find((p) => {
    const [f, t] = p.range(today);
    return sameDay(f, from) && sameDay(t, to);
  });

  // 2) month begin/end: whole-month boundaries ("to" may be capped at today for the current month)
  const monthEnd = (y: number, m: number) => {
    const end = new Date(y, m + 1, 0);
    return end > today ? today : end;
  };
  const fromAligned = from.getDate() === 1;
  const toAligned = sameDay(to, monthEnd(to.getFullYear(), to.getMonth()));
  const pickFromMonth = (y: number, m: number) => {
    const f = new Date(y, m, 1);
    onChange(f, f > to ? monthEnd(y, m) : to);
  };
  const pickToMonth = (y: number, m: number) => {
    const t = monthEnd(y, m);
    onChange(t < from ? new Date(y, m, 1) : from, t);
  };

  // 3) custom picker: a half-picked range (start only) is held as a draft until it's complete
  const [draft, setDraft] = useState<DateRangePickerValue | null>(null);
  useEffect(() => setDraft(null), [from, to]);
  const pickCustom = (v: DateRangePickerValue) => {
    if (v.from && v.to) onChange(v.from, v.to);
    else setDraft(v);
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span className="text-sm font-medium text-slate-700">Date range</span>
        <span className="text-sm text-slate-900">
          {fmtDay(from)} → {fmtDay(to)}
        </span>
        <span className="ml-auto text-xs text-slate-400">
          The three controls below stay in sync — change the range any way you like.
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-[1.5fr_1fr_1fr]">
        <Section n={1} title="Quick select">
          <div className="flex flex-wrap gap-1.5">
            {PRESETS.map((p) => (
              <button
                key={p.key}
                className={chip(activePreset?.key === p.key)}
                onClick={() => {
                  const [f, t] = p.range(today);
                  onChange(f, t);
                }}
              >
                {p.label}
              </button>
            ))}
          </div>
        </Section>

        <Section n={2} title="Month range">
          <div className="flex gap-2">
            <MonthSelect
              label="From"
              value={{ y: from.getFullYear(), m: from.getMonth() }}
              flagged={!fromAligned}
              onPick={pickFromMonth}
            />
            <MonthSelect
              label="To"
              value={{ y: to.getFullYear(), m: to.getMonth() }}
              flagged={!toAligned}
              onPick={pickToMonth}
            />
          </div>
          {!fromAligned || !toAligned ? (
            <p className="mt-1.5 text-[11px] text-amber-600">
              * Not a whole month — picking a month here snaps to month boundaries.
            </p>
          ) : null}
        </Section>

        <Section n={3} title="Custom dates">
          <DateRangePicker
            value={draft ?? { from, to }}
            onValueChange={pickCustom}
            enableSelect={false}
            minDate={DATA_START}
            maxDate={today}
          />
        </Section>
      </div>
    </div>
  );
}
