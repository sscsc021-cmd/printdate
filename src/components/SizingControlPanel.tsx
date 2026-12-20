import { RotateCcw, Check } from 'lucide-react';
import {
  FONT_OPTIONS,
  PAPER_FORMATS,
  SECTION_METAS,
  SIZE_PRESETS,
  TEXT_EFFECT_OPTIONS,
  THEME_OPTIONS,
  toKhmerNum,
  type GridCapacity,
  type PaperFormatId,
  type PaperSaverStats,
  type SectionId,
  type SizingSettings,
} from '../data/calendarData';

interface SizingControlPanelProps {
  sizing: SizingSettings;
  widthRangeMm: { min: number; max: number };
  paperStats: PaperSaverStats;
  onChangeSizing: (patch: Partial<SizingSettings>) => void;
  onResetSizing: () => void;
  enabledSections: Record<SectionId, boolean>;
  onToggleSection: (id: SectionId) => void;
  sectionCounts: Record<SectionId, number>;
  capacity: GridCapacity;
  totalPages: number;
  totalCards: number;
}

export function SizingControlPanel({
  sizing,
  widthRangeMm,
  paperStats,
  onChangeSizing,
  onResetSizing,
  enabledSections,
  onToggleSection,
  sectionCounts,
  capacity,
  totalPages,
  totalCards,
}: SizingControlPanelProps) {
  const isUniform = sizing.cardLengthMode === 'uniform';
  const isByCategory = sizing.cardLengthMode === 'by-category';

  const toggleItems: { key: keyof SizingSettings; label: string }[] = [
    { key: 'showHoleGuides', label: 'បង្ហាញរន្ធចោះក្រវិល (○ ○)' },
    { key: 'showCutMarks', label: 'បង្ហាញសញ្ញាកន្ត្រៃកាត់' },
    { key: 'showCornerMotif', label: 'រូបតុបតែងកូនក្មេង' },
    { key: 'showSizeLabel', label: 'ស្លាកទំហំ mm លើគែមកាត' },
  ];

  return (
    <div className="rounded-2xl bg-white border border-slate-200/80 shadow-sm p-5 md:p-6 space-y-6">
      {/* Header row */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <h2 className="font-moul text-base text-slate-900">
            កំណត់ទំហំកាតស្មើៗគ្នា និងរចនាបថ
          </h2>
          <p className="text-xs md:text-sm text-slate-500 mt-1">
            រាល់ការកែប្រែនឹងអនុវត្តស្មើគ្នាទៅលើកាតទាំងអស់ ដើម្បីចោះកងព្យួរត្រង់ជួរគ្នា។
          </p>
        </div>
        <button
          type="button"
          onClick={onResetSizing}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          ទំហំស្តង់ដារ
        </button>
      </div>

      {/* Summary metrics bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 rounded-xl bg-sky-50/75 border border-sky-100 p-4">
        <div>
          <div className="text-xs text-slate-500">
            {isUniform ? 'ទំហំកាតឯកភាព' : isByCategory ? 'ប្រវែងតាមប្រភេទកាត' : 'ប្រវែងកាត (តាមពាក្យ)'}
          </div>
          <div className="mt-1 font-mono text-base font-bold text-sky-900 tabular-nums">
            {isUniform
              ? `${sizing.widthMm} × ${sizing.heightMm} mm`
              : `${widthRangeMm.min}–${widthRangeMm.max} mm`}
          </div>
          <div className="font-mono text-[11px] text-slate-500 tabular-nums">
            កម្ពស់ស្មើគ្នា {sizing.heightMm} mm
          </div>
        </div>
        <div>
          <div className="text-xs text-slate-500">ទំហំអក្សរស្មើគ្នា</div>
          <div className="mt-1 font-mono font-bold text-base text-emerald-800 tabular-nums">
            {sizing.fontSizeMm.toFixed(1)} mm
          </div>
          <div className="text-[11px] text-slate-500 tabular-nums">
            {isUniform ? `${toKhmerNum(capacity.cols)} × ${toKhmerNum(capacity.rows)} កាត/ទំព័រ` : 'តម្រៀបពេញជួរ A4/Letter'}
          </div>
        </div>
        <div>
          <div className="text-xs text-slate-500">សន្លឹក PDF សរុប</div>
          <div className="mt-1 font-bold text-base text-indigo-800 tabular-nums">
            {toKhmerNum(totalPages)} ទំព័រ
          </div>
          <div className="text-[11px] text-emerald-700 font-bold tabular-nums">
            {sizing.paperSaverMode && paperStats.savedPages > 0
              ? `សន្សំបាន ${toKhmerNum(paperStats.savedPages)} ទំព័រ (${paperStats.avgFillPercent}% ពេញ)`
              : `ពេញជាមធ្យម ${paperStats.avgFillPercent}%`}
          </div>
        </div>
        <div>
          <div className="text-xs text-slate-500">កាតត្រូវបោះពុម្ពសរុប</div>
          <div className="mt-1 font-bold text-base text-amber-800 tabular-nums">
            {toKhmerNum(totalCards)} កាត
          </div>
          <div className="text-[11px] text-slate-500">
            {isByCategory
              ? 'យកពាក្យវែងបំផុតក្នុងប្រភេទ'
              : isUniform
              ? `គម្លាតរន្ធ ${sizing.holeSpacingPercent}%`
              : 'អក្សរវែង វែង · អក្សរតិច ខ្លី'}
          </div>
        </div>
      </div>

      {/* Main 3-column control grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Column 1: Presets, Uniform Font Size & Auto-fit Card Length */}
        <div className="space-y-4">
          <div className="text-sm font-bold text-slate-800">១. ទំហំអក្សរ និងប្រវែងកាត (mm)</div>
          <div className="grid grid-cols-2 gap-2">
            {SIZE_PRESETS.map((preset) => {
              const active = Math.abs(sizing.fontSizeMm - preset.fontSizeMm) < 0.1;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() =>
                    onChangeSizing({
                      fontSizeMm: preset.fontSizeMm,
                      widthMm: preset.widthMm,
                      heightMm: preset.heightMm,
                      autoFitWidth: true,
                    })
                  }
                  className={`rounded-xl border px-3 py-2.5 text-left transition-colors cursor-pointer ${
                    active
                      ? 'border-sky-500 bg-sky-50 text-sky-900'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <div className="text-xs font-bold leading-snug">{preset.label}</div>
                  <div className="font-mono text-[11px] text-slate-500 tabular-nums mt-0.5">
                    {preset.note}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="space-y-3 pt-1">
            {/* Primary Font Size Slider */}
            <div className="rounded-xl bg-sky-50/70 border border-sky-200/80 p-3 space-y-2.5">
              <div className="flex justify-between text-xs">
                <label htmlFor="slider-text" className="font-bold text-sky-950">
                  ទំហំអក្សរស្មើគ្នាគ្រប់កាត
                </label>
                <span className="font-mono font-bold text-sky-700 tabular-nums">
                  {sizing.fontSizeMm.toFixed(1)} mm
                </span>
              </div>
              <input
                id="slider-text"
                type="range"
                min={6.5}
                max={16}
                step={0.5}
                value={sizing.fontSizeMm}
                onChange={(e) =>
                  onChangeSizing({ fontSizeMm: Number(e.target.value) })
                }
                className="studio-slider w-full"
              />

              {/* Segmented mode switch: By Category (recommended) | Uniform | Per-Word */}
              <div className="pt-1">
                <div className="text-[11px] font-bold text-sky-950 mb-1.5">
                  របៀបប្រវែងបណ្តោយកាត
                </div>
                <div className="grid grid-cols-3 gap-1 rounded-lg bg-white/80 border border-sky-200/70 p-0.5">
                  <button
                    type="button"
                    onClick={() =>
                      onChangeSizing({ cardLengthMode: 'by-category', autoFitWidth: true })
                    }
                    className={`rounded-md px-1.5 py-1.5 text-[11px] font-bold transition-colors cursor-pointer whitespace-nowrap ${
                      isByCategory
                        ? 'bg-sky-600 text-white shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    តាមប្រភេទ
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onChangeSizing({ cardLengthMode: 'uniform', autoFitWidth: true })
                    }
                    className={`rounded-md px-1.5 py-1.5 text-[11px] font-bold transition-colors cursor-pointer whitespace-nowrap ${
                      isUniform
                        ? 'bg-sky-600 text-white shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    ស្មើទាំងអស់
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onChangeSizing({ cardLengthMode: 'per-card', autoFitWidth: true })
                    }
                    className={`rounded-md px-1.5 py-1.5 text-[11px] font-bold transition-colors cursor-pointer whitespace-nowrap ${
                      sizing.cardLengthMode === 'per-card'
                        ? 'bg-sky-600 text-white shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    តាមពាក្យ
                  </button>
                </div>
                <p className="text-[11px] text-sky-900/80 mt-1.5 leading-snug">
                  {isByCategory
                    ? 'កាតក្នុងប្រភេទតែមួយប្រើប្រវែងស្មើនឹងពាក្យវែងបំផុតក្នុងប្រភេទនោះ (ដាក់កងជុំត្រង់គ្នា)'
                    : isUniform
                    ? 'កាតទាំងអស់មានប្រវែងបណ្តោយស្មើគ្នា តម្រូវតាមពាក្យវែងជាងគេ'
                    : 'អក្សរវែង កាតវែង · អក្សរតិច កាតខ្លី ទៅតាមពាក្យនីមួយៗ'}
                </p>
              </div>
            </div>

            {isUniform && (
              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <label htmlFor="slider-width" className="font-bold text-slate-700">
                    ប្រវែងបណ្តោយកាត {sizing.autoFitWidth ? '(ស្វ័យប្រវត្តិ)' : ''}
                  </label>
                  <span className="font-mono font-bold text-sky-800 tabular-nums">
                    {sizing.widthMm} mm ({(sizing.widthMm / 10).toFixed(1)} cm)
                  </span>
                </div>
                <input
                  id="slider-width"
                  type="range"
                  min={60}
                  max={Math.floor(PAPER_FORMATS[sizing.paper].widthMm - PAPER_FORMATS[sizing.paper].marginMm * 2)}
                  step={1}
                  value={sizing.widthMm}
                  onChange={(e) =>
                    onChangeSizing({
                      widthMm: Number(e.target.value),
                      autoFitWidth: false,
                    })
                  }
                  className="studio-slider w-full"
                />
              </div>
            )}

            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <label htmlFor="slider-height" className="font-bold text-slate-700">
                  កម្ពស់កាតស្មើគ្នា {sizing.autoFitWidth ? '(ស្វ័យប្រវត្តិ)' : ''}
                </label>
                <span className="font-mono font-bold text-sky-800 tabular-nums">
                  {sizing.heightMm} mm ({(sizing.heightMm / 10).toFixed(1)} cm)
                </span>
              </div>
              <input
                id="slider-height"
                type="range"
                min={45}
                max={120}
                step={1}
                value={sizing.heightMm}
                onChange={(e) =>
                  onChangeSizing({
                    heightMm: Number(e.target.value),
                    autoFitWidth: false,
                  })
                }
                className="studio-slider w-full"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <label htmlFor="slider-holes" className="font-bold text-slate-700">
                  គម្លាតរន្ធក្រវិល
                </label>
                <span className="font-mono font-bold text-sky-800 tabular-nums">
                  {sizing.holeSpacingPercent}%
                </span>
              </div>
              <input
                id="slider-holes"
                type="range"
                min={32}
                max={74}
                step={2}
                value={sizing.holeSpacingPercent}
                onChange={(e) =>
                  onChangeSizing({ holeSpacingPercent: Number(e.target.value) })
                }
                className="studio-slider w-full"
              />
            </div>
          </div>
        </div>

        {/* Column 2: Typography, Paper, Theme & Print Guides */}
        <div className="space-y-4">
          <div className="text-sm font-bold text-slate-800">២. ពុម្ពអក្សរ រចនាបថកាត និងក្រដាស</div>

          {/* Khmer Font Family Picker (2x3 grid with live glyph preview) */}
          <div className="space-y-1.5">
            <div className="text-xs font-bold text-slate-700">ពុម្ពអក្សរខ្មែរ (Font)</div>
            <div className="grid grid-cols-2 gap-1.5">
              {FONT_OPTIONS.map((font) => {
                const active = (sizing.fontFamily ?? 'moul') === font.id;
                return (
                  <button
                    key={font.id}
                    type="button"
                    onClick={() => onChangeSizing({ fontFamily: font.id })}
                    className={`flex items-center justify-between gap-2 rounded-xl border px-2.5 py-2 text-left transition-colors cursor-pointer ${
                      active
                        ? 'border-sky-500 bg-sky-50 text-sky-900 shadow-sm'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <span className="min-w-0">
                      <span className="block text-[11px] font-bold truncate leading-tight">
                        {font.label.split(' ')[0]}
                      </span>
                      <span className="block text-[10px] text-slate-400 truncate leading-tight mt-0.5">
                        {font.id}
                      </span>
                    </span>
                    <span
                      className="text-sm text-sky-800 shrink-0 leading-none"
                      style={{ fontFamily: font.cssFamily }}
                    >
                      {font.sample}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Text Effect Switcher: Normal | Shadow | 3D */}
          <div className="space-y-1.5">
            <div className="text-xs font-bold text-slate-700">ទម្រង់អក្សរ</div>
            <div className="grid grid-cols-3 gap-1 rounded-xl bg-slate-100 p-1">
              {TEXT_EFFECT_OPTIONS.map((eff) => {
                const active = (sizing.textEffect ?? '3d') === eff.id;
                return (
                  <button
                    key={eff.id}
                    type="button"
                    onClick={() => onChangeSizing({ textEffect: eff.id })}
                    className={`rounded-lg px-1.5 py-2 text-center transition-colors cursor-pointer ${
                      active
                        ? 'bg-white text-sky-900 shadow-sm font-bold'
                        : 'text-slate-600 hover:text-slate-900 font-medium'
                    }`}
                  >
                    <div className="text-[11px] leading-tight whitespace-nowrap">{eff.label}</div>
                    <div className="text-[10px] text-slate-400 leading-tight mt-0.5 truncate">
                      {eff.desc}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Theme selector */}
          <div className="space-y-2">
            {THEME_OPTIONS.map((t) => {
              const active = sizing.theme === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => onChangeSizing({ theme: t.id })}
                  className={`w-full rounded-xl border px-3.5 py-2.5 text-left transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                    active
                      ? 'border-sky-500 bg-sky-50'
                      : 'border-slate-200 bg-white hover:bg-slate-50'
                  }`}
                >
                  <div>
                    <div className="text-xs font-bold text-slate-900">{t.label}</div>
                    <div className="text-[11px] text-slate-500 mt-0.5">{t.desc}</div>
                  </div>
                  {active && (
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-sky-600 text-white shrink-0">
                      <Check className="h-3 w-3" />
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Paper-Saving Compact Packing Box */}
          <div className="rounded-xl bg-emerald-50/80 border border-emerald-200 p-3 space-y-2.5">
            <label className="flex items-start justify-between gap-2.5 cursor-pointer">
              <div>
                <div className="text-xs font-bold text-emerald-950">
                  សន្សំសំចៃក្រដាស (រៀបពេញសន្លឹក)
                </div>
                <p className="text-[11px] text-emerald-800/90 mt-0.5 leading-snug">
                  {sizing.paperSaverMode
                    ? paperStats.savedPages > 0
                      ? `កំពុងសន្សំបាន ${toKhmerNum(paperStats.savedPages)} ទំព័រ (ពី ${toKhmerNum(paperStats.normalPages)} → ${toKhmerNum(paperStats.packedPages)} ទំព័រ)`
                      : 'កំពុងតម្រៀបកាតរួមគ្នាឲ្យពេញផ្ទៃក្រដាសបំផុត'
                    : `បំបែកតាមផ្នែក (${toKhmerNum(paperStats.normalPages)} ទំព័រ) — អាចសន្សំបាន ${toKhmerNum(paperStats.savedPages)} ទំព័រ`}
                </p>
              </div>
              <input
                type="checkbox"
                checked={sizing.paperSaverMode}
                onChange={(e) =>
                  onChangeSizing({
                    paperSaverMode: e.target.checked,
                    gapMm: e.target.checked ? Math.min(sizing.gapMm, 3) : Math.max(sizing.gapMm, 5),
                  })
                }
                className="mt-0.5 h-4 w-4 accent-emerald-600 rounded cursor-pointer shrink-0"
              />
            </label>

            <div>
              <div className="flex justify-between text-[11px] mb-1">
                <label htmlFor="slider-gap" className="font-bold text-emerald-950">
                  គម្លាតចន្លោះកាតសម្រាប់កាត់
                </label>
                <span className="font-mono font-bold text-emerald-800 tabular-nums">
                  {sizing.gapMm} mm
                </span>
              </div>
              <input
                id="slider-gap"
                type="range"
                min={2}
                max={8}
                step={0.5}
                value={sizing.gapMm}
                onChange={(e) => onChangeSizing({ gapMm: Number(e.target.value) })}
                className="studio-slider w-full"
              />
            </div>
          </div>

          {/* Paper orientation selector */}
          <div>
            <div className="text-xs font-bold text-slate-700 mb-2">ទំហំក្រដាស PDF</div>
            <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-slate-100 p-1">
              {(Object.keys(PAPER_FORMATS) as PaperFormatId[]).map((pid) => {
                const fmt = PAPER_FORMATS[pid];
                const active = sizing.paper === pid;
                return (
                  <button
                    key={pid}
                    type="button"
                    onClick={() => onChangeSizing({ paper: pid })}
                    className={`rounded-lg px-2 py-2 text-center transition-colors cursor-pointer ${
                      active
                        ? 'bg-white text-sky-900 shadow-sm font-bold'
                        : 'text-slate-600 hover:text-slate-900 font-medium'
                    }`}
                  >
                    <div className="text-xs leading-tight whitespace-nowrap">{fmt.label}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Border style & toggles */}
          <div className="space-y-2 pt-1">
            <div className="flex items-center justify-between rounded-lg border border-slate-200 px-3 py-2">
              <span className="text-xs font-bold text-slate-700">បន្ទាត់កាត់</span>
              <div className="flex items-center gap-1 rounded-md bg-slate-100 p-0.5">
                <button
                  type="button"
                  onClick={() => onChangeSizing({ borderStyle: 'dashed' })}
                  className={`rounded px-2.5 py-1 text-[11px] font-bold cursor-pointer ${
                    sizing.borderStyle === 'dashed'
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-500'
                  }`}
                >
                  ដាច់ៗ
                </button>
                <button
                  type="button"
                  onClick={() => onChangeSizing({ borderStyle: 'solid' })}
                  className={`rounded px-2.5 py-1 text-[11px] font-bold cursor-pointer ${
                    sizing.borderStyle === 'solid'
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-500'
                  }`}
                >
                  ជាប់
                </button>
              </div>
            </div>

            {toggleItems.map((item) => {
              const checked = Boolean(sizing[item.key]);
              return (
                <label
                  key={item.key}
                  className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 px-3 py-2 cursor-pointer hover:bg-slate-50 transition-colors"
                >
                  <span className="text-xs font-bold text-slate-700">{item.label}</span>
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={(e) =>
                      onChangeSizing({ [item.key]: e.target.checked } as Partial<SizingSettings>)
                    }
                    className="h-4 w-4 accent-sky-600 rounded cursor-pointer"
                  />
                </label>
              );
            })}
          </div>
        </div>

        {/* Column 3: Section Inclusion Checkboxes */}
        <div className="space-y-4">
          <div className="text-sm font-bold text-slate-800">
            ៣. ជ្រើសឈុតកាតសម្រាប់ទាញយក
          </div>
          <div className="space-y-2">
            {SECTION_METAS.map((meta) => {
              const count = sectionCounts[meta.id] ?? 0;
              const disabled = meta.id === 'custom' && count === 0;
              const checked = enabledSections[meta.id] && !disabled;

              return (
                <label
                  key={meta.id}
                  className={`flex items-start gap-3 rounded-xl border px-3 py-2.5 transition-colors ${
                    disabled
                      ? 'border-slate-100 bg-slate-50 opacity-60 cursor-not-allowed'
                      : checked
                      ? 'border-sky-200 bg-sky-50/50 cursor-pointer'
                      : 'border-slate-200 bg-white hover:bg-slate-50 cursor-pointer'
                  }`}
                >
                  <input
                    type="checkbox"
                    disabled={disabled}
                    checked={checked}
                    onChange={() => onToggleSection(meta.id)}
                    className="mt-0.5 h-4 w-4 accent-sky-600 rounded cursor-pointer"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-slate-900 truncate">
                        {meta.number}. {meta.shortTitle}
                      </span>
                      <span className="font-mono text-[11px] text-slate-500 tabular-nums shrink-0">
                        {toKhmerNum(count)} កាត
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                      {meta.description}
                    </p>
                  </div>
                </label>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
