import { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  RotateCcw,
  Ruler,
  CalendarCheck,
  Maximize2,
  Minimize2,
  Rows2,
  RectangleHorizontal,
} from 'lucide-react';
import slateBg from '../assets/images/chalkboard_slate_bg_1797694869932.jpg';
import woodGrainBg from '../assets/images/oak_wood_grain_1797694940619.jpg';
import {
  DAYS_DATA,
  KHMER_ANIMAL_YEARS,
  KHMER_SAKS,
  LUNAR_MONTHS_LIST,
  LUNAR_MONTH_MOTIFS,
  SOLAR_MONTHS_LIST,
  SOLAR_MONTH_MOTIFS,
  ZODIAC_MOTIFS,
  generateYearSeries,
  getCardFontCss,
  toKhmerNum,
  type EditableYearSet,
  type FlashcardData,
  type SizingSettings,
} from '../data/calendarData';
import { computePerCardWidthMm, measureMaxTextEm } from '../utils/measureKhmerWidth';
import { FlashcardItem } from './FlashcardItem';

export type BoardLayoutMode = 'single-row' | 'two-row-split';

const BOARD_LAYOUT_KEY = 'khmer_cal_board_layout_v1';

interface BoardSlotConfig {
  id: string;
  row: 1 | 2;
  label: string;
  items: FlashcardData[];
  isStatic?: boolean;
}

export type BoardIndices = Record<string, number>;

interface InteractiveBlackboardProps {
  sizing: SizingSettings;
  yearSet: EditableYearSet;
  textOverrides?: Record<string, string>;
  indices: BoardIndices;
  onChangeIndex: (slotId: string, nextIndex: number) => void;
  onResetToday: () => void;
  onResetDefault: () => void;
}

export function buildBoardSlots(
  yearSet: EditableYearSet,
  textOverrides: Record<string, string> = {}
): BoardSlotConfig[] {
  const withOverride = (card: FlashcardData, overrideKey?: string): FlashcardData => {
    const key = overrideKey ?? card.id;
    const val = textOverrides[key];
    return val !== undefined ? { ...card, text: val } : card;
  };
  const lunarDayCards: FlashcardData[] = Array.from({ length: 15 }, (_, i) => ({
    id: `bd-ld-${i + 1}`,
    section: 'lunarDays',
    text: toKhmerNum(i + 1),
    isLargeNumber: true,
    palette: { bg: '#E0F2FE', text: '#075985', border: '#38BDF8', accent: '#0284C7', softBg: '#F0F9FF' },
    motif: 'lunar-badge',
  }));

  const phaseCards: FlashcardData[] = [
    {
      id: 'bd-ph-1',
      section: 'static',
      text: 'កើត',
      palette: { bg: '#CFFAFE', text: '#155E75', border: '#22D3EE', accent: '#0891B2', softBg: '#ECFEFF' },
      motif: 'waxing',
    },
    {
      id: 'bd-ph-2',
      section: 'static',
      text: 'រោច',
      palette: { bg: '#E0E7FF', text: '#312E81', border: '#818CF8', accent: '#4F46E5', softBg: '#EEF2FF' },
      motif: 'waning',
    },
  ];

  const lunarMonthCards: FlashcardData[] = LUNAR_MONTHS_LIST.map((m, idx) => ({
    id: `bd-lm-${idx + 1}`,
    section: 'lunarMonths',
    text: `ខែ${m}`,
    palette: { bg: '#CCFBF1', text: '#115E59', border: '#14B8A6', accent: '#0D9488', softBg: '#F0FDFA' },
    motif: LUNAR_MONTH_MOTIFS[idx] ?? 'moon',
  }));

  const yearAnimalCards: FlashcardData[] = KHMER_ANIMAL_YEARS.map((text, idx) =>
    withOverride(
      {
        id: `bd-ya-${idx}`,
        section: 'animalYears',
        text,
        palette: { bg: '#F3E8FF', text: '#581C87', border: '#A855F7', accent: '#9333EA', softBg: '#FAF5FF' },
        motif: ZODIAC_MOTIFS[idx] ?? 'star',
      },
      `ay-${idx + 1}`
    )
  );

  const sakCards: FlashcardData[] = KHMER_SAKS.map((text, idx) =>
    withOverride(
      {
        id: `bd-sak-${idx}`,
        section: 'saks',
        text,
        palette: { bg: '#FAE8FF', text: '#86198F', border: '#E879F9', accent: '#C026D3', softBg: '#FDF4FF' },
        motif: 'sak',
      },
      `sak-${idx + 1}`
    )
  );

  const beCards: FlashcardData[] = generateYearSeries(yearSet.buddhistEra, 'ព.ស. ', 2570, 10).map(
    (text, idx) =>
      withOverride(
        {
          id: `bd-be-${idx}`,
          section: 'buddhistYears',
          text,
          palette: { bg: '#FEF3C7', text: '#92400E', border: '#F59E0B', accent: '#D97706', softBg: '#FFFBEB' },
          motif: 'lotus',
        },
        `be-${idx + 1}`
      )
  );

  const matchPrefixCard: FlashcardData = withOverride(
    {
      id: 'bd-match',
      section: 'static',
      text: 'ត្រូវនឹងថ្ងៃទី',
      palette: { bg: '#FFE4E6', text: '#9F1239', border: '#FB7185', accent: '#E11D48', softBg: '#FFF1F2' },
      motif: 'calendar',
    },
    'st-match'
  );

  const solarDayCards: FlashcardData[] = Array.from({ length: 31 }, (_, i) => ({
    id: `bd-sd-${i + 1}`,
    section: 'solarDays',
    text: toKhmerNum(i + 1),
    isLargeNumber: true,
    palette: { bg: '#FFEDD5', text: '#9A3412', border: '#FB923C', accent: '#EA580C', softBg: '#FFF7ED' },
    motif: 'solar-badge',
  }));

  const solarMonthCards: FlashcardData[] = SOLAR_MONTHS_LIST.map((m, idx) => ({
    id: `bd-sm-${idx + 1}`,
    section: 'solarMonths',
    text: `ខែ${m}`,
    palette: { bg: '#ECFCCB', text: '#3F6212', border: '#84CC16', accent: '#65A30D', softBg: '#F7FEE7' },
    motif: SOLAR_MONTH_MOTIFS[idx] ?? 'sun',
  }));

  const solarYearCards: FlashcardData[] = generateYearSeries(yearSet.solarYear, 'ឆ្នាំ', 2026, 10).map(
    (text, idx) =>
      withOverride(
        {
          id: `bd-sy-${idx}`,
          section: 'solarYears',
          text,
          palette: { bg: '#DBEAFE', text: '#1E40AF', border: '#3B82F6', accent: '#2563EB', softBg: '#EFF6FF' },
          motif: 'globe',
        },
        `sy-${idx + 1}`
      )
  );

  return [
    // Row 1: Complete Khmer Lunar Date (ចន្ទគតិពេញលេញ)
    { id: 'day', row: 1, label: 'ថ្ងៃ', items: DAYS_DATA.map((d) => withOverride(d)) },
    {
      id: 'l-day',
      row: 1,
      label: 'លេខថ្ងៃ',
      items: lunarDayCards.map((c, idx) => withOverride(c, `ld-${idx + 1}`)),
    },
    {
      id: 'phase',
      row: 1,
      label: 'កើត/រោច',
      items: phaseCards.map((c, idx) => withOverride(c, idx === 0 ? 'st-koeut' : 'st-roch')),
    },
    {
      id: 'l-month',
      row: 1,
      label: 'ខែចន្ទគតិ',
      items: lunarMonthCards.map((c, idx) => withOverride(c, `lm-${idx + 1}`)),
    },
    { id: 'year-animal', row: 1, label: 'ឆ្នាំ', items: yearAnimalCards },
    { id: 'sak', row: 1, label: 'ស័ក', items: sakCards },
    { id: 'be', row: 1, label: 'ព.ស.', items: beCards },
    // Row 2: Solar Date starting from «ត្រូវនឹងថ្ងៃទី» to Solar Year (គ.ស.)
    {
      id: 'match-prefix',
      row: 2,
      label: 'ស្លាកភ្ជាប់',
      items: [matchPrefixCard],
      isStatic: true,
    },
    {
      id: 's-day',
      row: 2,
      label: 'ថ្ងៃទី',
      items: solarDayCards.map((c, idx) => withOverride(c, `sd-${idx + 1}`)),
    },
    {
      id: 's-month',
      row: 2,
      label: 'ខែ',
      items: solarMonthCards.map((c, idx) => withOverride(c, `sm-${idx + 1}`)),
    },
    { id: 's-year', row: 2, label: 'គ.ស.', items: solarYearCards },
  ];
}

function readBoardLayout(): BoardLayoutMode {
  try {
    const raw = localStorage.getItem(BOARD_LAYOUT_KEY);
    return raw === 'single-row' ? 'single-row' : 'two-row-split';
  } catch {
    return 'two-row-split';
  }
}

export function InteractiveBlackboard({
  sizing,
  yearSet,
  textOverrides = {},
  indices,
  onChangeIndex,
  onResetToday,
  onResetDefault,
}: InteractiveBlackboardProps) {
  const [showRuler, setShowRuler] = useState(false);
  const [fitMode, setFitMode] = useState(true);
  const [layoutMode, setLayoutMode] = useState<BoardLayoutMode>(() => readBoardLayout());
  const pointerStartY = useRef<Record<string, number>>({});

  const boardContainerRef = useRef<HTMLDivElement>(null);
  const boardContentRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState(1040);
  const [contentHeight, setContentHeight] = useState(460);

  useEffect(() => {
    try {
      localStorage.setItem(BOARD_LAYOUT_KEY, layoutMode);
    } catch {
      // ignore storage errors
    }
  }, [layoutMode]);

  const slots = buildBoardSlots(yearSet, textOverrides);
  const row1 = slots.filter((s) => s.row === 1);
  const row2 = slots.filter((s) => s.row === 2);

  // One shared px-per-mm scale across the entire blackboard so height AND font size remain dead-level equal
  const pxPerMm = 1.62;
  const previewCardH = Math.round(Math.min(188, Math.max(128, sizing.heightMm * pxPerMm)));

  const getSlotCardWidthMm = (slot: BoardSlotConfig, card: FlashcardData): number => {
    if (sizing.cardLengthMode === 'uniform') return sizing.widthMm;
    if (sizing.cardLengthMode === 'per-card') {
      return computePerCardWidthMm(card.text, sizing.fontSizeMm, sizing.paper, sizing.fontFamily);
    }
    const maxEm = measureMaxTextEm(
      slot.items.map((item) => item.text),
      sizing.fontFamily
    );
    const minWidthMm = Math.max(34, Math.ceil(sizing.fontSizeMm * 3.1));
    return Math.max(minWidthMm, Math.ceil(sizing.fontSizeMm * maxEm + 13));
  };

  const getSlotValue = (slot: BoardSlotConfig) => {
    const idx = ((indices[slot.id] ?? 0) % slot.items.length + slot.items.length) % slot.items.length;
    return { idx, card: slot.items[idx] };
  };

  const cardGapPx = layoutMode === 'single-row' ? 12 : 16;
  const rowNaturalWidth = (rowSlots: BoardSlotConfig[]) => {
    const sumCards = rowSlots.reduce((acc, slot) => {
      const { card } = getSlotValue(slot);
      return acc + Math.round(getSlotCardWidthMm(slot, card) * pxPerMm);
    }, 0);
    return sumCards + Math.max(0, rowSlots.length - 1) * cardGapPx + 120;
  };

  const naturalBoardWidth =
    layoutMode === 'single-row'
      ? Math.max(960, rowNaturalWidth(slots))
      : Math.max(860, rowNaturalWidth(row1), rowNaturalWidth(row2));

  useEffect(() => {
    const containerEl = boardContainerRef.current;
    const contentEl = boardContentRef.current;
    if (!containerEl || !contentEl) return;

    const updateSizes = () => {
      setContainerWidth(Math.max(240, containerEl.clientWidth));
      setContentHeight(Math.max(240, contentEl.scrollHeight));
    };

    updateSizes();
    const ro = new ResizeObserver(updateSizes);
    ro.observe(containerEl);
    ro.observe(contentEl);
    return () => ro.disconnect();
  }, [sizing, indices, showRuler, fitMode, layoutMode, naturalBoardWidth]);

  const effectiveScale = fitMode ? Math.min(1, containerWidth / naturalBoardWidth) : 1;
  const scaledHeight = Math.ceil(contentHeight * effectiveScale);
  const offsetLeftPx =
    fitMode && containerWidth > naturalBoardWidth * effectiveScale
      ? Math.round((containerWidth - naturalBoardWidth * effectiveScale) / 2)
      : 0;

  const byId = (id: string) => getSlotValue(slots.find((s) => s.id === id) ?? slots[0]).card.text;
  const fullSentence = `${byId('day')} ${byId('l-day')}${byId('phase')} ${byId('l-month')} ${byId('year-animal')} ${byId('sak')} ${byId('be')} ${byId('match-prefix')}${byId('s-day')} ${byId('s-month')} ${byId('s-year')}`;

  const sizeModeLabel =
    sizing.cardLengthMode === 'by-category'
      ? `អក្សរ ${sizing.fontSizeMm} mm · ស្មើតាមប្រភេទ`
      : sizing.cardLengthMode === 'per-card'
      ? `អក្សរ ${sizing.fontSizeMm} mm · ប្រវែងតាមពាក្យ`
      : `${sizing.widthMm} × ${sizing.heightMm} mm · ស្មើគ្នា`;

  const renderScrewBracket = (side: 'left' | 'right') => (
    <div
      className={`rod-bracket relative flex h-6 w-4 items-center justify-center rounded-sm shrink-0 z-10 ${
        side === 'left' ? '-mr-0.5' : '-ml-0.5'
      }`}
    >
      <div className="flex flex-col items-center justify-between h-4">
        <span className="h-1.5 w-1.5 rounded-full bg-slate-700 shadow-inner border border-slate-300/60" />
        <span className="h-1.5 w-1.5 rounded-full bg-slate-700 shadow-inner border border-slate-300/60" />
      </div>
    </div>
  );

  const renderRow = (rowSlots: BoardSlotConfig[], rowLabel: string) => (
    <div className="relative w-full">
      {/* Crisp single-line chalk shelf header */}
      <div className="mb-3 flex items-center justify-between gap-4 px-5 text-xs font-medium text-emerald-50/90 whitespace-nowrap">
        <span className="tracking-wide drop-shadow-[0_1px_1px_rgba(0,0,0,0.45)]">
          {rowLabel}
        </span>
        <span className="font-mono text-[11px] tabular-nums text-emerald-100/80 rounded bg-black/25 px-2.5 py-0.5 border border-white/10">
          {sizeModeLabel}
        </span>
      </div>

      {/* Hanging rod spanning wall-to-wall across the slate interior */}
      <div className="relative flex items-center px-1 z-10">
        {renderScrewBracket('left')}
        <div className="metal-rod h-3 flex-1 rounded-full" />
        {renderScrewBracket('right')}
      </div>

      {/* Cards hanging directly from the steel rod via realistic chrome binder rings */}
      <div
        className="relative z-20 flex flex-nowrap items-start justify-center px-10 pt-3 pb-2"
        style={{ gap: `${cardGapPx}px` }}
      >
        {rowSlots.map((slot) => {
          const { idx, card } = getSlotValue(slot);
          const cardWidthMm = getSlotCardWidthMm(slot, card);
          const cardWidthPx = Math.round(cardWidthMm * pxPerMm);
          const step = (delta: number) => {
            if (slot.isStatic || slot.items.length <= 1) return;
            const next = (idx + delta + slot.items.length) % slot.items.length;
            onChangeIndex(slot.id, next);
          };

          return (
            <div key={slot.id} className="group flex flex-col items-center gap-3.5 shrink-0">
              <div
                role={slot.isStatic ? undefined : 'button'}
                tabIndex={slot.isStatic ? undefined : 0}
                aria-label={`${slot.label}: ${card.text}`}
                className={`relative rounded-xl transition-transform duration-150 ${
                  slot.isStatic
                    ? 'cursor-default'
                    : 'cursor-pointer touch-pan-x focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 hover:-translate-y-0.5 active:scale-[0.98]'
                }`}
                onClick={slot.isStatic ? undefined : () => step(1)}
                onKeyDown={
                  slot.isStatic
                    ? undefined
                    : (e) => {
                        if (e.key === 'ArrowUp' || e.key === 'ArrowRight') {
                          e.preventDefault();
                          step(1);
                        } else if (e.key === 'ArrowDown' || e.key === 'ArrowLeft') {
                          e.preventDefault();
                          step(-1);
                        }
                      }
                }
                onPointerDown={
                  slot.isStatic
                    ? undefined
                    : (e) => {
                        pointerStartY.current[slot.id] = e.clientY;
                      }
                }
                onPointerUp={
                  slot.isStatic
                    ? undefined
                    : (e) => {
                        const start = pointerStartY.current[slot.id];
                        if (start === undefined) return;
                        const diff = e.clientY - start;
                        if (Math.abs(diff) > 22) {
                          e.stopPropagation();
                          step(diff < 0 ? 1 : -1);
                        }
                        delete pointerStartY.current[slot.id];
                      }
                }
              >
                <FlashcardItem
                  key={`${slot.id}-${idx}`}
                  card={card}
                  sizing={sizing}
                  mode="board"
                  cardWidthMmOverride={cardWidthMm}
                  widthOverride={`${cardWidthPx}px`}
                  heightOverride={`${previewCardH}px`}
                  boardPxPerMm={pxPerMm}
                  showRulerOverlay={showRuler}
                  stackDepth={slot.isStatic ? 0 : slot.items.length >= 3 ? 2 : 1}
                />
              </div>

              {/* Tactile understated flip stepper below each hanging deck (or calm static label) */}
              {slot.isStatic ? (
                <div
                  className={`flex h-[30px] items-center justify-center rounded-lg bg-black/20 px-3 border border-white/10 ${
                    showRuler ? 'mt-4' : ''
                  }`}
                >
                  <span className="text-[11px] font-medium text-emerald-100/80 whitespace-nowrap">
                    {slot.label}
                  </span>
                </div>
              ) : (
                <div
                  className={`flex items-center gap-1 rounded-lg bg-black/30 px-1.5 py-0.5 border border-white/10 backdrop-blur-[2px] ${
                    showRuler ? 'mt-4' : ''
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    className="flex h-6 w-6 items-center justify-center rounded text-emerald-50 hover:bg-white/20 transition-colors cursor-pointer"
                    title={`ថយក្រោយ (${slot.label})`}
                    aria-label={`ថយក្រោយ ${slot.label}`}
                  >
                    <ChevronUp className="h-3.5 w-3.5" />
                  </button>
                  <span className="min-w-[44px] text-center text-[11px] font-medium text-emerald-100 whitespace-nowrap">
                    {slot.label}
                  </span>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    className="flex h-6 w-6 items-center justify-center rounded text-emerald-50 hover:bg-white/20 transition-colors cursor-pointer"
                    title={`ទៅមុខ (${slot.label})`}
                    aria-label={`ទៅមុខ ${slot.label}`}
                  >
                    <ChevronDown className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <section aria-label="ក្តារខៀនអន្តរកម្ម" className="w-full">
      {/* Compact toolbar directly above blackboard */}
      <div className="mb-3 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2 className="font-moul text-base md:text-lg text-slate-800">
            ក្តារខៀនសាកល្បងវិលជុំ
          </h2>
          <p className="text-sm text-slate-600 mt-0.5">
            ទិដ្ឋភាពក្តារខៀនពិត — ចុចលើកាត ឬប៊ូតុង ▲▼ ដើម្បីប្តូរថ្ងៃ ខែ ឆ្នាំ ដូចព្យួរលើកងពិតៗ។
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* 2-Option Blackboard Row Layout Switcher */}
          <div
            role="radiogroup"
            aria-label="ជម្រើសរៀបជួរក្តារខៀន"
            className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-100 p-0.5"
          >
            <button
              type="button"
              role="radio"
              aria-checked={layoutMode === 'single-row'}
              onClick={() => setLayoutMode('single-row')}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                layoutMode === 'single-row'
                  ? 'bg-white text-emerald-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <RectangleHorizontal className="h-3.5 w-3.5" />
              ១ ជួរ
            </button>
            <button
              type="button"
              role="radio"
              aria-checked={layoutMode === 'two-row-split'}
              onClick={() => setLayoutMode('two-row-split')}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                layoutMode === 'two-row-split'
                  ? 'bg-white text-emerald-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Rows2 className="h-3.5 w-3.5" />
              ២ ជួរ (ចន្ទគតិ/សុរិយគតិ)
            </button>
          </div>

          <button
            type="button"
            onClick={() => setFitMode((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              fitMode
                ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            {fitMode ? <Maximize2 className="h-3.5 w-3.5" /> : <Minimize2 className="h-3.5 w-3.5" />}
            {fitMode ? 'ពង្រីក' : 'សមនឹងអេក្រង់'}
          </button>
          <button
            type="button"
            onClick={() => setShowRuler((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              showRuler
                ? 'border-amber-500 bg-amber-50 text-amber-900'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Ruler className="h-3.5 w-3.5" />
            {showRuler ? 'លាក់ទំហំ mm' : 'មើលទំហំ mm'}
          </button>
          <button
            type="button"
            onClick={onResetToday}
            className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-sky-50 px-3 py-2 text-xs font-bold text-sky-800 hover:bg-sky-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <CalendarCheck className="h-3.5 w-3.5" />
            ថ្ងៃនេះ
          </button>
          <button
            type="button"
            onClick={onResetDefault}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            កំណត់ដើម
          </button>
        </div>
      </div>

      {/* Photorealistic Honey-Oak Wooden Classroom Chalkboard */}
      <div
        className="chalkboard-frame rounded-2xl p-2 sm:p-3 md:p-4"
        style={{ backgroundImage: `linear-gradient(180deg, rgba(255,235,205,0.12) 0%, rgba(35,15,2,0.22) 100%), url(${woodGrainBg})` }}
      >
        {/* Real Slate Chalkboard Surface */}
        <div
          className="chalkboard-surface relative rounded-lg overflow-hidden"
          style={{
            backgroundImage: `radial-gradient(ellipse at 50% 0%, rgba(255,250,230,0.12) 0%, transparent 55%), linear-gradient(180deg, rgba(6,38,29,0.22) 0%, rgba(3,24,18,0.34) 100%), url(${slateBg})`,
          }}
        >
          {/* Auto-fit viewport wrapper (scales entire board cleanly on mobile, or scrolls when zoomed) */}
          <div
            ref={boardContainerRef}
            className={fitMode ? 'relative w-full overflow-hidden' : 'relative w-full overflow-x-auto'}
            style={fitMode ? { height: `${scaledHeight}px` } : undefined}
          >
            <div
              ref={boardContentRef}
              className="flex flex-col gap-7 py-6"
              style={{
                width: `${naturalBoardWidth}px`,
                transform: fitMode ? `translateX(${offsetLeftPx}px) scale(${effectiveScale})` : 'none',
                transformOrigin: 'top left',
                margin: fitMode ? 0 : '0 auto',
              }}
            >
              {layoutMode === 'single-row' ? (
                renderRow(slots, 'កាលបរិច្ឆេទពេញមួយជួរ · ថ្ងៃ ចន្ទគតិ និងសុរិយគតិ')
              ) : (
                <>
                  {renderRow(row1, 'ជួរលើ · កាលបរិច្ឆេទចន្ទគតិ (ថ្ងៃ ដល់ ព.ស.)')}
                  {renderRow(row2, 'ជួរក្រោម · កាលបរិច្ឆេទសុរិយគតិ (ត្រូវនឹងថ្ងៃទី ដល់ គ.ស.)')}
                </>
              )}
            </div>
          </div>

          {/* Subtle bottom chalk dust haze right above the wood ledge */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 right-0 h-5"
            style={{
              background:
                'linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.06) 80%, rgba(255,255,255,0.14) 100%)',
            }}
          />
        </div>

        {/* Realistic wooden chalk tray with felt-bottom eraser & colorful chalk sticks */}
        <div
          className="chalk-tray relative mt-1.5 flex h-5 items-end justify-between rounded-b-lg px-5 sm:px-9 pb-1"
          style={{
            backgroundImage: `linear-gradient(180deg, rgba(255,235,205,0.22) 0%, rgba(45,18,4,0.34) 100%), url(${woodGrainBg})`,
          }}
        >
          {/* Left tiny chalk dust smudge + single resting chalk */}
          <div className="flex items-end gap-2">
            <div className="h-1.5 w-8 rounded-full bg-white/85 shadow-[0_1px_2px_rgba(0,0,0,0.45)] -rotate-1" />
          </div>

          {/* Right classic wooden chalkboard eraser + pastel chalk sticks */}
          <div className="flex items-end gap-2.5 sm:gap-3.5">
            <div className="h-1.5 w-9 rounded-full bg-white/95 shadow-[0_1px_2px_rgba(0,0,0,0.45)]" />
            <div className="h-1.5 w-7 rounded-full bg-amber-200 shadow-[0_1px_2px_rgba(0,0,0,0.45)] rotate-1" />
            <div className="h-1.5 w-8 rounded-full bg-sky-200 shadow-[0_1px_2px_rgba(0,0,0,0.45)] -rotate-1" />
            <div className="flex flex-col items-stretch ml-2 shadow-[0_2px_4px_rgba(0,0,0,0.5)] rounded-sm overflow-hidden">
              <div className="h-2 w-12 bg-gradient-to-b from-amber-700 to-amber-900 border-b border-amber-950/60" />
              <div className="h-1.5 w-12 bg-slate-800" />
            </div>
          </div>
        </div>
      </div>

      {/* Assembled Khmer Date Reading Strip */}
      <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-xl bg-white px-5 py-3.5 border border-slate-200/80 shadow-sm">
        <span className="text-xs font-bold text-slate-500 whitespace-nowrap shrink-0">
          កាលបរិច្ឆេទកំពុងបង្ហាញ
        </span>
        <p
          className="text-sm md:text-base text-emerald-900 leading-relaxed sm:text-right"
          style={{ fontFamily: getCardFontCss(sizing.fontFamily) }}
        >
          {fullSentence}
        </p>
      </div>
    </section>
  );
}
