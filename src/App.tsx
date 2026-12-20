import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Download,
  Printer,
  Loader2,
  CheckCircle2,
  AlertCircle,
  SlidersHorizontal,
  Eye,
  SpellCheck,
} from 'lucide-react';
import {
  CUSTOM_PALETTE_OPTIONS,
  DEFAULT_ENABLED_SECTIONS,
  DEFAULT_SIZING,
  DEFAULT_YEAR_SET,
  FONT_OPTIONS,
  KHMER_ANIMAL_YEARS,
  KHMER_SAKS,
  PAPER_FORMATS,
  buildAllCards,
  buildPrintPages,
  toKhmerNum,
  type EditableYearSet,
  type FlashcardData,
  type SectionId,
  type SizingSettings,
} from './data/calendarData';
import { InteractiveBlackboard, type BoardIndices } from './components/InteractiveBlackboard';
import { SizingControlPanel } from './components/SizingControlPanel';
import { CardCustomizerPanel } from './components/CardCustomizerPanel';
import { PrintSheetPreview } from './components/PrintSheetPreview';
import { PrintPreviewModal } from './components/PrintPreviewModal';
import { SpellingReviewModal } from './components/SpellingReviewModal';
import { PWAInstallButton } from './components/PWAInstallButton';
import { OfflineIndicator } from './components/OfflineIndicator';
import {
  PDF_QUALITY_OPTIONS,
  exportSheetsToPdf,
  type PdfQualityMode,
} from './utils/pdfExporter';
import { scanAllCardsSpelling } from './utils/khmerSpellCheck';
import {
  computeAutoCardSize,
  computePerCardWidthMm,
  computeUniformHeightMm,
  measureMaxTextEm,
} from './utils/measureKhmerWidth';

const STORAGE_KEYS = {
  sizing: 'khmer_cal_sizing_v6',
  enabled: 'khmer_cal_enabled_v2',
  yearSet: 'khmer_cal_years_v1',
  customCards: 'khmer_cal_custom_v1',
  overrides: 'khmer_cal_overrides_v1',
  board: 'khmer_cal_board_v2',
  pdfQuality: 'khmer_cal_pdf_quality_v1',
};

const DEFAULT_BOARD_INDICES: BoardIndices = {
  day: 6, // ថ្ងៃសៅរ៍
  'l-day': 9, // ១០
  phase: 0, // កើត
  'l-month': 0, // ខែមិគសិរ
  'year-animal': 6, // ឆ្នាំមមី (index 6 in all 12)
  sak: 7, // អដ្ឋស័ក (index 7 in all 10)
  be: 0, // ព.ស. ២៥៧០
  's-day': 18, // ទី១៩
  's-month': 11, // ខែធ្នូ
  's-year': 0, // ឆ្នាំ២០២៦
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return { ...fallback, ...(JSON.parse(raw) as T) };
  } catch {
    return fallback;
  }
}

function readArrayStorage<T>(key: string, fallback: T[]): T[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : fallback;
  } catch {
    return fallback;
  }
}

interface ToastState {
  kind: 'success' | 'error';
  message: string;
}

export default function App() {
  const [sizing, setSizing] = useState<SizingSettings>(() =>
    readStorage(STORAGE_KEYS.sizing, DEFAULT_SIZING)
  );
  const [enabledSections, setEnabledSections] = useState<Record<SectionId, boolean>>(() =>
    readStorage(STORAGE_KEYS.enabled, DEFAULT_ENABLED_SECTIONS)
  );
  const [yearSet, setYearSet] = useState<EditableYearSet>(() =>
    readStorage(STORAGE_KEYS.yearSet, DEFAULT_YEAR_SET)
  );
  const [customCards, setCustomCards] = useState<FlashcardData[]>(() =>
    readArrayStorage(STORAGE_KEYS.customCards, [])
  );
  const [textOverrides, setTextOverrides] = useState<Record<string, string>>(() =>
    readStorage(STORAGE_KEYS.overrides, {})
  );
  const [boardIndices, setBoardIndices] = useState<BoardIndices>(() =>
    readStorage(STORAGE_KEYS.board, DEFAULT_BOARD_INDICES)
  );

  const [showCustomizer, setShowCustomizer] = useState(false);
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [showSpellingModal, setShowSpellingModal] = useState(false);
  const [pdfQuality, setPdfQuality] = useState<PdfQualityMode>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.pdfQuality);
      if (saved === 'fast' || saved === 'hd' || saved === 'ultra') return saved;
    } catch {
      // ignore storage errors
    }
    return 'hd';
  });
  const [fontsLoadedTick, setFontsLoadedTick] = useState(0);
  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState<{ current: number; total: number } | null>(
    null
  );
  const [toast, setToast] = useState<ToastState | null>(null);

  const pageRefs = useRef<(HTMLElement | null)[]>([]);

  // Re-measure card widths once initial Google Fonts finish loading
  useEffect(() => {
    let active = true;
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (active) setFontsLoadedTick((t) => t + 1);
      });
    }
    return () => {
      active = false;
    };
  }, []);

  // Explicitly load the newly selected Khmer font so width metrics match immediately
  useEffect(() => {
    let active = true;
    const fontMeta = FONT_OPTIONS.find((f) => f.id === sizing.fontFamily);
    if (fontMeta && document.fonts && typeof document.fonts.load === 'function') {
      const primaryFamily = fontMeta.cssFamily.split(',')[0].trim();
      document.fonts
        .load(`400 28px ${primaryFamily}`)
        .then(() => {
          if (active) setFontsLoadedTick((t) => t + 1);
        })
        .catch(() => {
          // ignore font loading errors gracefully
        });
    }
    return () => {
      active = false;
    };
  }, [sizing.fontFamily]);

  // Persist user studio settings locally
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.sizing, JSON.stringify(sizing));
    } catch {
      // ignore storage quota errors
    }
  }, [sizing]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.enabled, JSON.stringify(enabledSections));
    } catch {
      // ignore
    }
  }, [enabledSections]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.yearSet, JSON.stringify(yearSet));
    } catch {
      // ignore
    }
  }, [yearSet]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.customCards, JSON.stringify(customCards));
    } catch {
      // ignore
    }
  }, [customCards]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.overrides, JSON.stringify(textOverrides));
    } catch {
      // ignore
    }
  }, [textOverrides]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.board, JSON.stringify(boardIndices));
    } catch {
      // ignore
    }
  }, [boardIndices]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.pdfQuality, pdfQuality);
    } catch {
      // ignore
    }
  }, [pdfQuality]);

  // Dynamically sync @page size for native browser print
  useEffect(() => {
    const paper = PAPER_FORMATS[sizing.paper];
    const styleId = 'dynamic-page-size-style';
    let styleEl = document.getElementById(styleId) as HTMLStyleElement | null;
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = styleId;
      document.head.appendChild(styleEl);
    }
    styleEl.textContent = `@page { size: ${paper.widthMm}mm ${paper.heightMm}mm; margin: 0; }`;
  }, [sizing.paper]);

  // Auto dismiss toast after 4.5s
  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 4500);
    return () => window.clearTimeout(t);
  }, [toast]);

  const allCards = useMemo(
    () => buildAllCards(yearSet, customCards, textOverrides),
    [yearSet, customCards, textOverrides]
  );

  // Automatic Khmer spelling & Unicode check across all enabled cards
  const spellingIssues = useMemo(() => {
    const enabledList: FlashcardData[] = [];
    (Object.keys(allCards) as SectionId[]).forEach((secId) => {
      if (enabledSections[secId]) {
        enabledList.push(...allCards[secId]);
      }
    });
    return scanAllCardsSpelling(enabledList);
  }, [allCards, enabledSections]);

  const spellingIssueCount = useMemo(
    () => Object.keys(spellingIssues).length,
    [spellingIssues]
  );

  const effectiveSizing = useMemo<SizingSettings>(() => {
    if (!sizing.autoFitWidth) return sizing;

    if (sizing.cardLengthMode !== 'uniform') {
      const heightMm = computeUniformHeightMm(
        sizing.fontSizeMm,
        sizing.holeOffsetMm,
        sizing.paper
      );
      return {
        ...sizing,
        heightMm,
      };
    }

    const textsToMeasure: string[] = [
      yearSet.nextAnimalYear,
      yearSet.nextSak,
      yearSet.nextBuddhistEra,
      yearSet.nextSolarYear,
      'សំរឹទ្ធិស័ក',
      'ទី២៨',
    ];
    (Object.keys(allCards) as SectionId[]).forEach((secId) => {
      if (!enabledSections[secId]) return;
      allCards[secId].forEach((c) => textsToMeasure.push(c.text));
    });

    const maxEm = measureMaxTextEm(textsToMeasure, sizing.fontFamily);
    const auto = computeAutoCardSize(
      sizing.fontSizeMm,
      maxEm,
      sizing.holeOffsetMm,
      sizing.paper
    );

    return {
      ...sizing,
      widthMm: auto.widthMm,
      heightMm: auto.heightMm,
    };
    // fontsLoadedTick triggers accurate re-measurement once selected font loads
  }, [sizing, allCards, enabledSections, yearSet, fontsLoadedTick]);

  // Compute uniform width per ringGroup category using the longest card in each complete cycle
  const categoryWidthsMm = useMemo(() => {
    const groups: Record<string, string[]> = {};

    (Object.keys(allCards) as SectionId[]).forEach((secId) => {
      allCards[secId].forEach((c) => {
        const g = c.ringGroup ?? c.section;
        if (!groups[g]) groups[g] = [];
        groups[g].push(c.text);
      });
    });

    const minWidthMm = Math.max(34, Math.ceil(effectiveSizing.fontSizeMm * 3.1));
    const widths: Record<string, number> = {};
    const maxAllowedMm = Math.floor(
      PAPER_FORMATS[effectiveSizing.paper].widthMm -
        PAPER_FORMATS[effectiveSizing.paper].marginMm * 2
    );

    Object.entries(groups).forEach(([groupKey, texts]) => {
      const maxEm = measureMaxTextEm(texts, effectiveSizing.fontFamily);
      widths[groupKey] = Math.min(
        maxAllowedMm,
        Math.max(minWidthMm, Math.ceil(effectiveSizing.fontSizeMm * maxEm + 13))
      );
    });

    return widths;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    allCards,
    yearSet,
    effectiveSizing.fontSizeMm,
    effectiveSizing.fontFamily,
    effectiveSizing.paper,
    fontsLoadedTick,
  ]);

  const resolveCardWidthMm = useMemo(() => {
    return (card: FlashcardData) => {
      if (effectiveSizing.cardLengthMode === 'uniform') {
        return effectiveSizing.widthMm;
      }
      if (effectiveSizing.cardLengthMode === 'per-card') {
        return computePerCardWidthMm(
          card.text,
          effectiveSizing.fontSizeMm,
          effectiveSizing.paper,
          effectiveSizing.fontFamily
        );
      }
      // 'by-category': exact same width as the longest text in this card's ringGroup
      const g = card.ringGroup ?? card.section;
      return (
        categoryWidthsMm[g] ??
        computePerCardWidthMm(
          card.text,
          effectiveSizing.fontSizeMm,
          effectiveSizing.paper,
          effectiveSizing.fontFamily
        )
      );
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    effectiveSizing.cardLengthMode,
    effectiveSizing.fontSizeMm,
    effectiveSizing.fontFamily,
    effectiveSizing.paper,
    effectiveSizing.widthMm,
    categoryWidthsMm,
    fontsLoadedTick,
  ]);

  const widthRangeMm = useMemo(() => {
    let min = Infinity;
    let max = 0;
    (Object.keys(allCards) as SectionId[]).forEach((secId) => {
      if (!enabledSections[secId]) return;
      allCards[secId].forEach((c) => {
        const w = resolveCardWidthMm(c);
        if (w < min) min = w;
        if (w > max) max = w;
      });
    });
    if (!Number.isFinite(min)) return { min: effectiveSizing.widthMm, max: effectiveSizing.widthMm };
    return { min, max };
  }, [allCards, enabledSections, resolveCardWidthMm, effectiveSizing.widthMm]);

  const sectionCounts = useMemo(() => {
    const out = {} as Record<SectionId, number>;
    (Object.keys(allCards) as SectionId[]).forEach((k) => {
      out[k] = allCards[k].length;
    });
    return out;
  }, [allCards]);

  const { pages, capacity, paperStats } = useMemo(
    () => buildPrintPages(allCards, enabledSections, effectiveSizing, resolveCardWidthMm),
    [allCards, enabledSections, effectiveSizing, resolveCardWidthMm]
  );

  // Clean up stale page refs when page count shrinks
  useEffect(() => {
    pageRefs.current.length = pages.length;
  }, [pages.length]);

  const totalCards = useMemo(
    () => pages.reduce((sum, page) => sum + page.cards.length, 0),
    [pages]
  );

  const registerPageRef = (index: number, el: HTMLElement | null) => {
    pageRefs.current[index] = el;
  };

  const handlePatchSizing = (patch: Partial<SizingSettings>) => {
    setSizing((prev) => ({ ...prev, ...patch }));
  };

  const handleToggleSection = (id: SectionId) => {
    setEnabledSections((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleAddCustomCard = (text: string, paletteId: string) => {
    const chosen =
      CUSTOM_PALETTE_OPTIONS.find((p) => p.id === paletteId) ?? CUSTOM_PALETTE_OPTIONS[0];
    const newCard: FlashcardData = {
      id: `custom-${Date.now()}`,
      section: 'custom',
      text,
      palette: chosen.palette,
      motif: chosen.motif,
    };
    setCustomCards((prev) => [...prev, newCard]);
    setEnabledSections((prev) => ({ ...prev, custom: true }));
    setToast({ kind: 'success', message: `បានបន្ថែមកាត «${text}» រួចរាល់!` });
  };

  const handleDeleteCustomCard = (id: string) => {
    setCustomCards((prev) => prev.filter((c) => c.id !== id));
    setTextOverrides((prev) => {
      if (!(id in prev)) return prev;
      const next = { ...prev };
      delete next[id];
      return next;
    });
  };

  const handleUpdateCardText = (cardId: string, nextText: string) => {
    setTextOverrides((prev) => ({ ...prev, [cardId]: nextText }));
  };

  const handleResetCardText = (cardId: string) => {
    setTextOverrides((prev) => {
      const next = { ...prev };
      delete next[cardId];
      return next;
    });
  };

  const handleFixAllSpellingIssues = () => {
    const fixes: Record<string, string> = {};
    Object.values(spellingIssues).forEach((issue) => {
      fixes[issue.cardId] = issue.suggestion;
    });
    const count = Object.keys(fixes).length;
    if (count === 0) return;
    setTextOverrides((prev) => ({ ...prev, ...fixes }));
    setToast({
      kind: 'success',
      message: `បានកែតម្រូវអក្ខរាវិរុទ្ធ ${toKhmerNum(count)} កាត តាមវចនានុក្រមរួចរាល់!`,
    });
  };

  const handleSetToday = () => {
    const now = new Date();
    const dayOfWeek = now.getDay(); // 0 = Sunday matches DAYS_DATA index 0
    const solarDay = Math.max(0, Math.min(30, now.getDate() - 1));
    const solarMonth = now.getMonth(); // 0-11
    setBoardIndices((prev) => ({
      ...prev,
      day: dayOfWeek,
      's-day': solarDay,
      's-month': solarMonth,
    }));
    setToast({ kind: 'success', message: 'បានកំណត់ថ្ងៃ និងខែសុរិយគតិតាមថ្ងៃនេះរួចរាល់!' });
  };

  const handleDownloadPdf = async () => {
    const els = pageRefs.current.filter((el): el is HTMLElement => el !== null);
    if (els.length === 0) {
      setToast({ kind: 'error', message: 'សូមជ្រើសឈុតកាតយ៉ាងហោចណាស់មួយសិន។' });
      return;
    }

    setIsExporting(true);
    setExportProgress({ current: 0, total: els.length });
    try {
      const sizeTag =
        effectiveSizing.cardLengthMode === 'by-category'
          ? `group-${effectiveSizing.fontSizeMm}mm`
          : effectiveSizing.cardLengthMode === 'per-card'
          ? `fit-${effectiveSizing.fontSizeMm}mm`
          : `${effectiveSizing.widthMm}x${effectiveSizing.heightMm}mm`;
      const fileName = `khmer-calendar-cards-${sizeTag}.pdf`;
      const { fileSizeKb, durationMs } = await exportSheetsToPdf({
        pageElements: els,
        paperFormat: effectiveSizing.paper,
        fileName,
        quality: pdfQuality,
        fontFamily: effectiveSizing.fontFamily,
        onProgress: (current, total) => setExportProgress({ current, total }),
      });
      const sizeText =
        fileSizeKb >= 1024 ? `${(fileSizeKb / 1024).toFixed(1)} MB` : `${fileSizeKb} KB`;
      const secText = (durationMs / 1000).toFixed(1);
      setToast({
        kind: 'success',
        message: `ទាញយក PDF រួចរាល់ (${toKhmerNum(els.length)} ទំព័រ · ${sizeText} · ${secText}វិនាទី)!`,
      });
    } catch (err) {
      console.error('PDF export error:', err);
      setToast({
        kind: 'error',
        message: 'មិនអាចបង្កើតឯកសារ PDF បានទេ។ សូមសាកល្បងប៊ូតុង «បោះពុម្ព» ជំនួសវិញ។',
      });
    } finally {
      setIsExporting(false);
      setExportProgress(null);
    }
  };

  return (
    <div className="min-h-screen flex flex-col text-slate-800">
      {/* Top Bar Contract: 3 clean single-row zones */}
      <header className="no-print sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 sm:gap-4 md:gap-8 px-3 sm:px-6 h-16">
          {/* Zone 1: Brand logo & wordmark */}
          <a
            href="#top"
            className="flex items-center gap-2 sm:gap-2.5 font-moul text-xs sm:text-base md:text-lg text-sky-900 whitespace-nowrap shrink-0"
          >
            <img
              src={`${import.meta.env.BASE_URL}pwa-192x192.png`}
              alt="Logo កាតកាលបរិច្ឆេទវិលជុំ"
              className="h-8 w-8 sm:h-9 sm:w-9 rounded-xl shadow-sm border border-emerald-900/15 shrink-0"
            />
            <span>កាតកាលបរិច្ឆេទវិលជុំ</span>
          </a>

          {/* Zone 2: Clean single-line text links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-bold text-slate-600">
            <a
              href="#blackboard"
              className="hover:text-sky-700 transition-colors whitespace-nowrap shrink-0"
            >
              ក្តារខៀន
            </a>
            <a
              href="#sizing"
              className="hover:text-sky-700 transition-colors whitespace-nowrap shrink-0"
            >
              កំណត់ទំហំកាត
            </a>
            <a
              href="#preview"
              className="hover:text-sky-700 transition-colors whitespace-nowrap shrink-0"
            >
              សន្លឹកបោះពុម្ព
            </a>
          </nav>

          {/* Zone 3: Install button (when eligible) + primary Preview/PDF CTA */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <PWAInstallButton />
            <button
              type="button"
              onClick={() => setShowPreviewModal(true)}
              disabled={pages.length === 0}
              className="inline-flex items-center gap-1.5 sm:gap-2 rounded-xl bg-sky-600 hover:bg-sky-700 disabled:bg-sky-400 text-white font-bold text-xs sm:text-sm px-2.5 sm:px-4 py-2 sm:py-2.5 shadow-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Eye className="h-4 w-4 shrink-0" />
              <span className="hidden sm:inline">ព្រីវីយូ / PDF</span>
              <span className="sm:hidden">PDF</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main id="top" className="mx-auto w-full max-w-6xl flex-1 px-4 sm:px-6 py-7 md:py-10 space-y-10">
        {/* Friendly Hero Intro */}
        <section className="no-print flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <h1
              className="font-moul text-2xl sm:text-3xl text-slate-900 leading-relaxed"
              style={{ textWrap: 'balance' }}
            >
              ឈុតកាតកាលបរិច្ឆេទខ្មែរសម្រាប់ក្តារខៀន
            </h1>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
              រចនាឡើងដោយពណ៌ស្រស់ស្អាតគួរឲ្យស្រឡាញ់សម្រាប់កូនក្មេង អាចកំណត់ទំហំកាតទាំងអស់ឲ្យស្មើៗគ្នា ចោះរន្ធដាក់កងព្យួរលើក្តារខៀន និងទាញយកជាឯកសារ PDF បានភ្លាមៗ។
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0 text-xs text-slate-500">
            <span className="font-bold text-emerald-700 tabular-nums">
              {toKhmerNum(totalCards)} កាត
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">
              {effectiveSizing.cardLengthMode === 'uniform'
                ? `${effectiveSizing.widthMm}×${effectiveSizing.heightMm}mm`
                : `${widthRangeMm.min}–${widthRangeMm.max}mm`}
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{toKhmerNum(pages.length)} ទំព័រ</span>
          </div>
        </section>

        {/* Focal Stage: Interactive Classroom Blackboard */}
        <div id="blackboard" className="no-print scroll-mt-20">
          <InteractiveBlackboard
            sizing={effectiveSizing}
            yearSet={yearSet}
            textOverrides={textOverrides}
            indices={boardIndices}
            onChangeIndex={(slotId, nextIndex) =>
              setBoardIndices((prev) => ({ ...prev, [slotId]: nextIndex }))
            }
            onResetToday={handleSetToday}
            onResetDefault={() => setBoardIndices(DEFAULT_BOARD_INDICES)}
          />
        </div>

        {/* Uniform Sizing & Theme Control Studio */}
        <section id="sizing" className="no-print scroll-mt-20 space-y-4">
          <SizingControlPanel
            sizing={effectiveSizing}
            widthRangeMm={widthRangeMm}
            paperStats={paperStats}
            onChangeSizing={handlePatchSizing}
            onResetSizing={() => setSizing(DEFAULT_SIZING)}
            enabledSections={enabledSections}
            onToggleSection={handleToggleSection}
            sectionCounts={sectionCounts}
            capacity={capacity}
            totalPages={pages.length}
            totalCards={totalCards}
          />

          {/* Quick Toolbar: Customizer + Spelling Review */}
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setShowSpellingModal(true)}
              className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                spellingIssueCount > 0
                  ? 'border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100'
                  : 'border-emerald-200 bg-emerald-50 text-emerald-900 hover:bg-emerald-100'
              }`}
            >
              <SpellCheck className="h-4 w-4" />
              <span>
                ពិនិត្យ និងកែអក្ខរាវិរុទ្ធ
                {spellingIssueCount > 0
                  ? ` (${toKhmerNum(spellingIssueCount)} កន្លែង)`
                  : ' (ត្រឹមត្រូវ)'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setShowCustomizer((v) => !v)}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs sm:text-sm font-bold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <SlidersHorizontal className="h-4 w-4 text-sky-600" />
              {showCustomizer
                ? 'លាក់ផ្ទាំងកែឆ្នាំ និងបន្ថែមកាតផ្ទាល់ខ្លួន'
                : 'កែប្រែកាតឆ្នាំ ស័ក ព.ស. ឬបន្ថែមកាតផ្ទាល់ខ្លួន'}
            </button>
          </div>

          {showCustomizer && (
            <CardCustomizerPanel
              yearSet={yearSet}
              onChangeYearSet={(patch) => {
                setYearSet((prev) => ({ ...prev, ...patch }));
                if (patch.animalYear) {
                  const idx = KHMER_ANIMAL_YEARS.indexOf(
                    patch.animalYear as (typeof KHMER_ANIMAL_YEARS)[number]
                  );
                  if (idx >= 0) {
                    setBoardIndices((prev) => ({ ...prev, 'year-animal': idx }));
                  }
                }
                if (patch.sak) {
                  const idx = KHMER_SAKS.indexOf(patch.sak as (typeof KHMER_SAKS)[number]);
                  if (idx >= 0) {
                    setBoardIndices((prev) => ({ ...prev, sak: idx }));
                  }
                }
                if (patch.buddhistEra) {
                  setBoardIndices((prev) => ({ ...prev, be: 0 }));
                }
                if (patch.solarYear) {
                  setBoardIndices((prev) => ({ ...prev, 's-year': 0 }));
                }
              }}
              onResetYearSet={() => {
                setYearSet(DEFAULT_YEAR_SET);
                setBoardIndices((prev) => ({
                  ...prev,
                  'year-animal': 6,
                  sak: 7,
                  be: 0,
                  's-year': 0,
                }));
              }}
              customCards={customCards}
              onAddCustomCard={handleAddCustomCard}
              onDeleteCustomCard={handleDeleteCustomCard}
            />
          )}
        </section>

        {/* Printable Exact-MM PDF Sheet Preview */}
        <section id="preview" className="scroll-mt-20 space-y-5">
          <div className="no-print flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-slate-200 pt-8">
            <div>
              <h2 className="font-moul text-lg text-slate-900">
                មើលសន្លឹកកាតមុនទាញយក PDF
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                ទំព័រនីមួយៗរៀបចំតាមទំហំ <span className="font-bold">{PAPER_FORMATS[effectiveSizing.paper].label}</span>{' '}
                {effectiveSizing.paperSaverMode && paperStats.savedPages > 0 ? (
                  <>
                    · កំពុងសន្សំសំចៃក្រដាសបាន <span className="font-bold text-emerald-700 tabular-nums">{toKhmerNum(paperStats.savedPages)} ទំព័រ</span> (ពេញជាមធ្យម {paperStats.avgFillPercent}%)។
                  </>
                ) : effectiveSizing.cardLengthMode === 'by-category' ? (
                  <>
                    ដោយកាតក្នុងប្រភេទតែមួយមានប្រវែងស្មើនឹងពាក្យវែងបំផុតក្នុងប្រភេទនោះ (<span className="font-mono font-bold tabular-nums">{widthRangeMm.min}–{widthRangeMm.max}mm</span>)។
                  </>
                ) : effectiveSizing.cardLengthMode === 'per-card' ? (
                  <>
                    ដោយប្រវែងកាតប្រែប្រួលតាមពាក្យនីមួយៗ (<span className="font-mono font-bold tabular-nums">{widthRangeMm.min}–{widthRangeMm.max}mm</span>)។
                  </>
                ) : (
                  <>
                    ដោយមានកាតទំហំ <span className="font-mono font-bold tabular-nums">{effectiveSizing.widthMm}×{effectiveSizing.heightMm}mm</span> ស្មើៗគ្នាទាំងអស់។
                  </>
                )}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <div
                role="radiogroup"
                aria-label="គុណភាពឯកសារ PDF"
                className="inline-flex items-center rounded-xl border border-slate-200 bg-slate-100 p-1"
              >
                {PDF_QUALITY_OPTIONS.map((opt) => {
                  const active = pdfQuality === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setPdfQuality(opt.id)}
                      title={opt.label}
                      className={`rounded-lg px-2.5 py-1.5 text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                        active
                          ? 'bg-white text-emerald-800 shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {opt.shortLabel}
                    </button>
                  );
                })}
              </div>
              <button
                type="button"
                onClick={() => setShowPreviewModal(true)}
                disabled={pages.length === 0}
                className="inline-flex items-center gap-2 rounded-xl border border-sky-300 bg-sky-50 hover:bg-sky-100 px-4 py-2.5 text-sm font-bold text-sky-900 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Eye className="h-4 w-4" />
                ព្រីវីយូពេញអេក្រង់
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 px-4 py-2.5 text-sm font-bold text-slate-800 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Printer className="h-4 w-4" />
                បោះពុម្ពផ្ទាល់
              </button>
              <button
                type="button"
                onClick={handleDownloadPdf}
                disabled={isExporting || pages.length === 0}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-400 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                {isExporting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>
                      កំពុងទាញយក{' '}
                      {exportProgress
                        ? `${toKhmerNum(exportProgress.current)}/${toKhmerNum(exportProgress.total)}`
                        : '...'}
                    </span>
                  </>
                ) : (
                  <>
                    <Download className="h-4 w-4" />
                    <span>ទាញយកជា PDF ({toKhmerNum(pages.length)} ទំព័រ)</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <PrintSheetPreview
            pages={pages}
            sizing={effectiveSizing}
            capacity={capacity}
            registerPageRef={registerPageRef}
          />
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="no-print border-t border-slate-200 bg-white/80 py-6 mt-8">
        <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-center justify-between gap-2 px-4 sm:px-6 text-xs text-slate-500">
          <span>
            គន្លឹះប្រើប្រាស់៖ បោះពុម្ពលើក្រដាសរឹង កាត់តាមបន្ទាត់ដាច់ៗ អ៊ុតប្លាស្ទិក ហើយចោះរន្ធតាមសញ្ញា ○ ○ ដើម្បីដាក់កងលើក្តារខៀន។
          </span>
          <span className="whitespace-nowrap">ឈុតកាតកាលបរិច្ឆេទខ្មែរវិលជុំ</span>
        </div>
      </footer>

      {/* Full-Screen Preview Modal Before Downloading PDF */}
      <PrintPreviewModal
        open={showPreviewModal}
        onClose={() => setShowPreviewModal(false)}
        pages={pages}
        sizing={effectiveSizing}
        capacity={capacity}
        paperStats={paperStats}
        issueCount={spellingIssueCount}
        isExporting={isExporting}
        exportProgress={exportProgress}
        onOpenSpelling={() => setShowSpellingModal(true)}
        pdfQuality={pdfQuality}
        onChangePdfQuality={setPdfQuality}
        onDownloadPdf={handleDownloadPdf}
        onPrint={() => window.print()}
      />

      {/* Khmer Spelling & Text Review/Editor Modal */}
      <SpellingReviewModal
        open={showSpellingModal}
        onClose={() => setShowSpellingModal(false)}
        allCards={allCards}
        enabledSections={enabledSections}
        issues={spellingIssues}
        textOverrides={textOverrides}
        onUpdateCardText={handleUpdateCardText}
        onResetCardText={handleResetCardText}
        onResetAllOverrides={() => {
          setTextOverrides({});
          setToast({ kind: 'success', message: 'បានត្រឡប់អក្សរកាតទាំងអស់ទៅដើមវិញ។' });
        }}
        onFixAllIssues={handleFixAllSpellingIssues}
      />

      {/* Non-blocking Toast Feedback */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className={`no-print fixed bottom-5 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2.5 rounded-xl px-4 py-3 text-sm font-bold shadow-lg border transition-all max-w-[92vw] ${
            toast.kind === 'success'
              ? 'bg-emerald-900 text-white border-emerald-700'
              : 'bg-rose-900 text-white border-rose-700'
          }`}
        >
          {toast.kind === 'success' ? (
            <CheckCircle2 className="h-4 w-4 text-emerald-300 shrink-0" />
          ) : (
            <AlertCircle className="h-4 w-4 text-rose-300 shrink-0" />
          )}
          <span className="leading-snug">{toast.message}</span>
        </div>
      )}
      {/* Offline Status Banner */}
      <OfflineIndicator />
    </div>
  );
}
