import { useState } from 'react';
import { Plus, Trash2, RotateCcw } from 'lucide-react';
import {
  CUSTOM_PALETTE_OPTIONS,
  DEFAULT_YEAR_SET,
  KHMER_ANIMAL_YEARS,
  KHMER_SAKS,
  generateYearSeries,
  toKhmerNum,
  type EditableYearSet,
  type FlashcardData,
} from '../data/calendarData';

interface CardCustomizerPanelProps {
  yearSet: EditableYearSet;
  onChangeYearSet: (patch: Partial<EditableYearSet>) => void;
  onResetYearSet: () => void;
  customCards: FlashcardData[];
  onAddCustomCard: (text: string, paletteId: string) => void;
  onDeleteCustomCard: (id: string) => void;
}

export function CardCustomizerPanel({
  yearSet,
  onChangeYearSet,
  onResetYearSet,
  customCards,
  onAddCustomCard,
  onDeleteCustomCard,
}: CardCustomizerPanelProps) {
  const [newText, setNewText] = useState('');
  const [selectedPaletteId, setSelectedPaletteId] = useState(CUSTOM_PALETTE_OPTIONS[0].id);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newText.trim();
    if (!trimmed) return;
    onAddCustomCard(trimmed, selectedPaletteId);
    setNewText('');
  };

  const beSeries = generateYearSeries(yearSet.buddhistEra, 'ព.ស. ', 2570, 10);
  const solarSeries = generateYearSeries(yearSet.solarYear, 'ឆ្នាំ', 2026, 10);

  return (
    <div className="rounded-2xl bg-white border border-slate-200/80 shadow-sm p-5 md:p-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Complete Animal Years, Saks & +10 Year Range Settings */}
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <div>
              <h3 className="font-moul text-sm md:text-base text-slate-900">
                កែប្រែកាតឆ្នាំ ស័ក ព.ស. និង គ.ស. (+១០ ឆ្នាំ)
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                រួមបញ្ចូលឆ្នាំសត្វទាំង ១២, ស័កទាំង ១០ និងព.ស./គ.ស. ១០ ឆ្នាំទៅមុខរួចរាល់។
              </p>
            </div>
            <button
              type="button"
              onClick={onResetYearSet}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-bold text-slate-600 hover:bg-slate-100 cursor-pointer shrink-0 whitespace-nowrap"
            >
              <RotateCcw className="h-3 w-3" />
              ដើម
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Animal year selector (all 12) */}
            <div>
              <label
                htmlFor="yr-animalYear"
                className="block text-xs font-bold text-slate-700 mb-1"
              >
                ឆ្នាំសត្វបច្ចុប្បន្ន (លើក្តារខៀន)
              </label>
              <select
                id="yr-animalYear"
                value={yearSet.animalYear}
                onChange={(e) => onChangeYearSet({ animalYear: e.target.value })}
                className="w-full rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2 text-sm font-bold text-slate-900 focus:border-sky-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500/20"
              >
                {KHMER_ANIMAL_YEARS.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
            </div>

            {/* Sak selector (all 10) */}
            <div>
              <label
                htmlFor="yr-sak"
                className="block text-xs font-bold text-slate-700 mb-1"
              >
                ស័កបច្ចុប្បន្ន (លើក្តារខៀន)
              </label>
              <select
                id="yr-sak"
                value={yearSet.sak}
                onChange={(e) => onChangeYearSet({ sak: e.target.value })}
                className="w-full rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2 text-sm font-bold text-slate-900 focus:border-sky-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500/20"
              >
                {KHMER_SAKS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            {/* Buddhist Era starting year */}
            <div>
              <label
                htmlFor="yr-buddhistEra"
                className="block text-xs font-bold text-slate-700 mb-1"
              >
                ឆ្នាំចាប់ផ្តើម ព.ស. (+១០ ឆ្នាំ)
              </label>
              <input
                id="yr-buddhistEra"
                type="text"
                value={yearSet.buddhistEra}
                placeholder={DEFAULT_YEAR_SET.buddhistEra}
                onChange={(e) => onChangeYearSet({ buddhistEra: e.target.value })}
                className="w-full rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2 text-sm font-bold text-slate-900 focus:border-sky-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500/20"
              />
              <p className="mt-1 text-[11px] text-amber-800">
                បង្កើតស្វ័យប្រវត្តិ៖ {beSeries[0]} → {beSeries[beSeries.length - 1]} ({toKhmerNum(beSeries.length)} កាត)
              </p>
            </div>

            {/* Solar Year starting year */}
            <div>
              <label
                htmlFor="yr-solarYear"
                className="block text-xs font-bold text-slate-700 mb-1"
              >
                ឆ្នាំចាប់ផ្តើម គ.ស. (+១០ ឆ្នាំ)
              </label>
              <input
                id="yr-solarYear"
                type="text"
                value={yearSet.solarYear}
                placeholder={DEFAULT_YEAR_SET.solarYear}
                onChange={(e) => onChangeYearSet({ solarYear: e.target.value })}
                className="w-full rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2 text-sm font-bold text-slate-900 focus:border-sky-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500/20"
              />
              <p className="mt-1 text-[11px] text-rose-800">
                បង្កើតស្វ័យប្រវត្តិ៖ {solarSeries[0]} → {solarSeries[solarSeries.length - 1]} ({toKhmerNum(solarSeries.length)} កាត)
              </p>
            </div>
          </div>

          {/* Quiet summary list of complete sets */}
          <div className="space-y-2 rounded-xl bg-slate-50 border border-slate-200/70 p-3 text-[11px] text-slate-600 leading-relaxed">
            <div>
              <strong className="text-purple-900">ឆ្នាំសត្វ ({toKhmerNum(KHMER_ANIMAL_YEARS.length)})៖</strong>{' '}
              {KHMER_ANIMAL_YEARS.join(' · ')}
            </div>
            <div>
              <strong className="text-indigo-900">ស័ក ({toKhmerNum(KHMER_SAKS.length)})៖</strong>{' '}
              {KHMER_SAKS.join(' · ')}
            </div>
          </div>
        </div>

        {/* Custom cards creator */}
        <div className="space-y-4">
          <div className="border-b border-slate-100 pb-3">
            <h3 className="font-moul text-sm md:text-base text-slate-900">
              បន្ថែមកាតផ្ទាល់ខ្លួន
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              ឧទាហរណ៍៖ ថ្ងៃសម្រាក, ថ្ងៃប្រឡង, ម៉ោងគំនូរ ឬកាតពិសេសផ្សេងៗ។
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                value={newText}
                onChange={(e) => setNewText(e.target.value)}
                placeholder="វាយអក្សរលើកាត... (ឧ. ថ្ងៃឈប់សម្រាក)"
                maxLength={24}
                className="flex-1 rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2 text-sm text-slate-900 focus:border-sky-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500/20"
              />
              <button
                type="submit"
                disabled={!newText.trim()}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-sky-600 px-4 py-2 text-xs font-bold text-white hover:bg-sky-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer shrink-0 whitespace-nowrap"
              >
                <Plus className="h-4 w-4" />
                បន្ថែមកាត
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs text-slate-500">ពណ៌កាត៖</span>
              {CUSTOM_PALETTE_OPTIONS.map((opt) => {
                const active = selectedPaletteId === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSelectedPaletteId(opt.id)}
                    className={`rounded-lg border px-2.5 py-1 text-xs font-bold transition-colors cursor-pointer ${
                      active ? 'ring-2 ring-sky-500 ring-offset-1' : 'opacity-80 hover:opacity-100'
                    }`}
                    style={{
                      backgroundColor: opt.palette.bg,
                      borderColor: opt.palette.border,
                      color: opt.palette.text,
                    }}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </form>

          {customCards.length > 0 ? (
            <div className="flex flex-wrap gap-2 pt-1">
              {customCards.map((c) => (
                <div
                  key={c.id}
                  className="inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-bold"
                  style={{
                    backgroundColor: c.palette.bg,
                    borderColor: c.palette.border,
                    color: c.palette.text,
                  }}
                >
                  <span>{c.text}</span>
                  <button
                    type="button"
                    onClick={() => onDeleteCustomCard(c.id)}
                    className="rounded p-0.5 hover:bg-black/10 transition-colors cursor-pointer"
                    aria-label={`លុប ${c.text}`}
                    title="លុបកាត"
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-slate-400 pt-1">
              មិនទាន់មានកាតបន្ថែមនៅឡើយទេ។ កាតដែលអ្នកបន្ថែមនឹងមានទំហំស្មើគ្នាជាមួយកាតទាំងអស់ដែរ។
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
