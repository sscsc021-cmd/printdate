import { useEffect, useMemo, useState } from 'react';
import {
  X,
  Search,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  Wand2,
} from 'lucide-react';
import {
  SECTION_METAS,
  toKhmerNum,
  type FlashcardData,
  type SectionId,
} from '../data/calendarData';
import type { SpellingIssue } from '../utils/khmerSpellCheck';

interface SpellingReviewModalProps {
  open: boolean;
  onClose: () => void;
  allCards: Record<SectionId, FlashcardData[]>;
  enabledSections: Record<SectionId, boolean>;
  issues: Record<string, SpellingIssue>;
  textOverrides: Record<string, string>;
  onUpdateCardText: (cardId: string, nextText: string) => void;
  onResetCardText: (cardId: string) => void;
  onResetAllOverrides: () => void;
  onFixAllIssues: () => void;
}

export function SpellingReviewModal({
  open,
  onClose,
  allCards,
  enabledSections,
  issues,
  textOverrides,
  onUpdateCardText,
  onResetCardText,
  onResetAllOverrides,
  onFixAllIssues,
}: SpellingReviewModalProps) {
  const [filterTab, setFilterTab] = useState<'all' | 'issues' | SectionId>('all');
  const [search, setSearch] = useState('');

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const flatCards = useMemo(() => {
    const out: { card: FlashcardData; sectionLabel: string }[] = [];
    for (const meta of SECTION_METAS) {
      if (!enabledSections[meta.id]) continue;
      for (const card of allCards[meta.id] ?? []) {
        out.push({ card, sectionLabel: meta.shortTitle });
      }
    }
    return out;
  }, [allCards, enabledSections]);

  const issueCount = useMemo(
    () => flatCards.filter(({ card }) => Boolean(issues[card.id])).length,
    [flatCards, issues]
  );

  const editedCount = useMemo(
    () => flatCards.filter(({ card }) => textOverrides[card.id] !== undefined).length,
    [flatCards, textOverrides]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return flatCards.filter(({ card, sectionLabel }) => {
      if (filterTab === 'issues' && !issues[card.id]) return false;
      if (filterTab !== 'all' && filterTab !== 'issues' && card.section !== filterTab) {
        return false;
      }
      if (q) {
        return (
          card.text.toLowerCase().includes(q) ||
          sectionLabel.toLowerCase().includes(q) ||
          (issues[card.id]?.suggestion.toLowerCase().includes(q) ?? false)
        );
      }
      return true;
    });
  }, [flatCards, filterTab, search, issues]);

  if (!open) return null;

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-3 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="spell-modal-title"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-5 py-4">
          <div>
            <h2 id="spell-modal-title" className="font-moul text-base md:text-lg text-slate-900">
              ពិនិត្យ និងកែសម្រួលអក្ខរាវិរុទ្ធ
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-slate-500">
              ពិនិត្យអក្សរលើគ្រប់កាតទាំងអស់ ({toKhmerNum(flatCards.length)} កាត)។ ការកែប្រែនឹងធ្វើបច្ចុប្បន្នភាពភ្លាមៗលើក្តារខៀន ទំហំកាត និង PDF។
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer shrink-0"
            aria-label="បិទ"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Status & Quick Actions Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 bg-slate-50/80 px-5 py-3">
          <div className="flex items-center gap-2 text-xs font-bold">
            {issueCount > 0 ? (
              <span className="inline-flex items-center gap-1.5 text-amber-800">
                <AlertTriangle className="h-4 w-4 text-amber-600" />
                រកឃើញអក្សរគួរពិនិត្យ {toKhmerNum(issueCount)} កន្លែង
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-emerald-700">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                អក្ខរាវិរុទ្ធត្រឹមត្រូវល្អទាំងអស់!
              </span>
            )}
            {editedCount > 0 && (
              <>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <span className="text-sky-700">បានកែ {toKhmerNum(editedCount)} កាត</span>
              </>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {issueCount > 0 && (
              <button
                type="button"
                onClick={onFixAllIssues}
                className="inline-flex items-center gap-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 px-3 py-1.5 text-xs font-bold text-white transition-colors cursor-pointer whitespace-nowrap"
              >
                <Wand2 className="h-3.5 w-3.5" />
                កែទាំងអស់តាមវចនានុក្រម
              </button>
            )}
            {editedCount > 0 && (
              <button
                type="button"
                onClick={onResetAllOverrides}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-700 transition-colors cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                ត្រឡប់អក្សរដើម
              </button>
            )}
          </div>
        </div>

        {/* Search + Filter Tabs */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 border-b border-slate-100 px-5 py-3">
          <div className="relative w-full sm:w-64 shrink-0">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="ស្វែងរកពាក្យលើកាត..."
              className="w-full rounded-lg border border-slate-200 bg-slate-50 pl-9 pr-3 py-1.5 text-xs text-slate-900 focus:border-sky-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500/20"
            />
          </div>

          <div className="flex items-center gap-1 overflow-x-auto pb-0.5">
            <button
              type="button"
              onClick={() => setFilterTab('all')}
              className={`rounded-lg px-2.5 py-1.5 text-xs font-bold whitespace-nowrap cursor-pointer transition-colors ${
                filterTab === 'all'
                  ? 'bg-sky-600 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              ទាំងអស់ ({toKhmerNum(flatCards.length)})
            </button>
            <button
              type="button"
              onClick={() => setFilterTab('issues')}
              className={`rounded-lg px-2.5 py-1.5 text-xs font-bold whitespace-nowrap cursor-pointer transition-colors ${
                filterTab === 'issues'
                  ? 'bg-amber-600 text-white'
                  : 'bg-amber-50 text-amber-800 hover:bg-amber-100'
              }`}
            >
              គួរពិនិត្យ ({toKhmerNum(issueCount)})
            </button>
            {SECTION_METAS.filter(
              (m) => enabledSections[m.id] && (allCards[m.id]?.length ?? 0) > 0
            ).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setFilterTab(m.id)}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-bold whitespace-nowrap cursor-pointer transition-colors ${
                  filterTab === m.id
                    ? 'bg-sky-600 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {m.shortTitle}
              </button>
            ))}
          </div>
        </div>

        {/* Scrollable Card Editor List */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-2.5">
          {filtered.length === 0 ? (
            <div className="py-10 text-center text-sm text-slate-500">
              {filterTab === 'issues'
                ? 'គ្មានកាតណាមានកំហុសអក្ខរាវិរុទ្ធទេ។'
                : 'រកមិនឃើញកាតត្រូវនឹងការស្វែងរកទេ។'}
            </div>
          ) : (
            filtered.map(({ card, sectionLabel }) => {
              const issue = issues[card.id];
              const isEdited = textOverrides[card.id] !== undefined;

              return (
                <div
                  key={card.id}
                  className={`rounded-xl border p-3 transition-colors ${
                    issue
                      ? 'border-amber-300 bg-amber-50/50'
                      : isEdited
                      ? 'border-sky-200 bg-sky-50/35'
                      : 'border-slate-200 bg-white'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                    {/* Color chip & section */}
                    <div className="flex items-center gap-2.5 sm:w-36 shrink-0">
                      <span
                        className="h-7 w-7 rounded-lg border shrink-0"
                        style={{
                          backgroundColor: card.palette.bg,
                          borderColor: card.palette.border,
                        }}
                        aria-hidden="true"
                      />
                      <span className="text-xs font-bold text-slate-600 truncate">
                        {sectionLabel}
                      </span>
                    </div>

                    {/* Editable input */}
                    <input
                      type="text"
                      value={card.text}
                      onChange={(e) => onUpdateCardText(card.id, e.target.value)}
                      aria-label={`កែអក្សរកាត ${card.text}`}
                      className="flex-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-moul text-slate-900 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
                    />

                    {/* Reset single edit button */}
                    {isEdited && (
                      <button
                        type="button"
                        onClick={() => onResetCardText(card.id)}
                        className="inline-flex items-center justify-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 cursor-pointer shrink-0"
                        title="ត្រឡប់អក្សរដើម"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        <span className="sm:hidden">ដើម</span>
                      </button>
                    )}
                  </div>

                  {/* Spelling suggestion helper */}
                  {issue && (
                    <div className="mt-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-lg bg-amber-100/70 px-3 py-2 text-xs">
                      <span className="text-amber-950 leading-snug">
                        <strong>ណែនាំ៖</strong> {issue.reason}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateCardText(card.id, issue.suggestion)}
                        className="rounded-md bg-amber-700 hover:bg-amber-800 px-3 py-1 text-[11px] font-bold text-white whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                      >
                        ប្រើ «{issue.suggestion}»
                      </button>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-2 border-t border-slate-200 bg-slate-50 px-5 py-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-sky-600 hover:bg-sky-700 px-5 py-2 text-sm font-bold text-white transition-colors cursor-pointer"
          >
            រួចរាល់
          </button>
        </div>
      </div>
    </div>
  );
}
