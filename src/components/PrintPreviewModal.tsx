import { useEffect, useRef, useState } from 'react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  Download,
  Printer,
  Loader2,
  SpellCheck,
  Maximize2,
} from 'lucide-react';
import {
  PAPER_FORMATS,
  toKhmerNum,
  type GridCapacity,
  type PaperSaverStats,
  type PrintPagePlan,
  type SizingSettings,
} from '../data/calendarData';
import { SheetPageView } from './PrintSheetPreview';
import { PDF_QUALITY_OPTIONS, type PdfQualityMode } from '../utils/pdfExporter';

const PX_PER_MM = 96 / 25.4;

interface PrintPreviewModalProps {
  open: boolean;
  onClose: () => void;
  pages: PrintPagePlan[];
  sizing: SizingSettings;
  capacity: GridCapacity;
  paperStats: PaperSaverStats;
  issueCount: number;
  isExporting: boolean;
  exportProgress: { current: number; total: number } | null;
  onOpenSpelling: () => void;
  pdfQuality: PdfQualityMode;
  onChangePdfQuality: (mode: PdfQualityMode) => void;
  onDownloadPdf: () => void;
  onPrint: () => void;
}

export function PrintPreviewModal({
  open,
  onClose,
  pages,
  sizing,
  capacity,
  paperStats,
  issueCount,
  isExporting,
  exportProgress,
  onOpenSpelling,
  pdfQuality,
  onChangePdfQuality,
  onDownloadPdf,
  onPrint,
}: PrintPreviewModalProps) {
  const [pageIdx, setPageIdx] = useState(0);
  const [zoom, setZoom] = useState<number | 'fit'>('fit');
  const [fitScale, setFitScale] = useState(0.72);
  const stageRef = useRef<HTMLDivElement | null>(null);

  const paper = PAPER_FORMATS[sizing.paper];
  const sheetWidthPx = paper.widthMm * PX_PER_MM;
  const sheetHeightPx = paper.heightMm * PX_PER_MM;

  const safeIdx = Math.max(0, Math.min(pages.length - 1, pageIdx));
  const currentPage = pages[safeIdx];

  useEffect(() => {
    if (pageIdx >= pages.length && pages.length > 0) {
      setPageIdx(pages.length - 1);
    }
  }, [pages.length, pageIdx]);

  useEffect(() => {
    if (!open) return;
    const calcFit = () => {
      if (!stageRef.current) return;
      const availW = Math.max(240, stageRef.current.clientWidth - 48);
      const availH = Math.max(240, stageRef.current.clientHeight - 40);
      const next = Math.min(1.15, availW / sheetWidthPx, availH / sheetHeightPx);
      setFitScale(next);
    };
    calcFit();
    const ro = new ResizeObserver(calcFit);
    if (stageRef.current) ro.observe(stageRef.current);
    return () => ro.disconnect();
  }, [open, sheetWidthPx, sheetHeightPx]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') setPageIdx((i) => Math.min(pages.length - 1, i + 1));
      if (e.key === 'ArrowLeft') setPageIdx((i) => Math.max(0, i - 1));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, pages.length, onClose]);

  if (!open || !currentPage) return null;

  const activeScale = zoom === 'fit' ? fitScale : zoom;

  return (
    <div
      className="no-print fixed inset-0 z-50 flex flex-col bg-slate-900/85 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="preview-modal-title"
    >
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-700/80 bg-slate-900 px-4 py-3 text-white">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-slate-300 hover:bg-slate-800 hover:text-white transition-colors cursor-pointer shrink-0"
            aria-label="បិទផ្ទាំងព្រីវីយូ"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="min-w-0">
            <h2 id="preview-modal-title" className="font-moul text-sm sm:text-base truncate">
              ព្រីវីយូមុនទាញយក PDF
            </h2>
            <p className="text-[11px] text-slate-300 truncate">
              ទំព័រ {toKhmerNum(safeIdx + 1)}/{toKhmerNum(pages.length)} · {paper.label} ·{' '}
              {sizing.paperSaverMode && paperStats.savedPages > 0
                ? `សន្សំបាន ${toKhmerNum(paperStats.savedPages)} ទំព័រ (ពេញ ${currentPage.fillPercent}%)`
                : `ពេញ ${currentPage.fillPercent}% នៃផ្ទៃក្រដាស`}
            </p>
          </div>
        </div>

        {/* Center Zoom Controls */}
        <div className="hidden md:flex items-center gap-1 rounded-lg bg-slate-800 p-1">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.4, (z === 'fit' ? fitScale : z) - 0.15))}
            className="rounded p-1.5 text-slate-300 hover:bg-slate-700 hover:text-white cursor-pointer"
            title="បង្រួម"
            aria-label="បង្រួម"
          >
            <ZoomOut className="h-4 w-4" />
          </button>
          <span className="min-w-[54px] text-center font-mono text-xs font-bold tabular-nums">
            {Math.round(activeScale * 100)}%
          </span>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(1.5, (z === 'fit' ? fitScale : z) + 0.15))}
            className="rounded p-1.5 text-slate-300 hover:bg-slate-700 hover:text-white cursor-pointer"
            title="ពង្រីក"
            aria-label="ពង្រីក"
          >
            <ZoomIn className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setZoom('fit')}
            className={`rounded px-2 py-1 text-[11px] font-bold cursor-pointer ${
              zoom === 'fit' ? 'bg-sky-600 text-white' : 'text-slate-300 hover:bg-slate-700'
            }`}
            title="សមនឹងអេក្រង់"
          >
            <Maximize2 className="h-3.5 w-3.5 inline mr-1" />
            សម
          </button>
        </div>

        {/* Right Actions */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenSpelling}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
              issueCount > 0
                ? 'border-amber-400 bg-amber-500/20 text-amber-200 hover:bg-amber-500/30'
                : 'border-slate-600 bg-slate-800 text-slate-200 hover:bg-slate-700'
            }`}
          >
            <SpellCheck className="h-4 w-4" />
            <span>
              អក្ខរាវិរុទ្ធ{issueCount > 0 ? ` (${toKhmerNum(issueCount)})` : ''}
            </span>
          </button>
          <button
            type="button"
            onClick={onPrint}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-slate-600 bg-slate-800 hover:bg-slate-700 px-3 py-2 text-xs font-bold text-slate-100 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Printer className="h-4 w-4" />
            <span>បោះពុម្ព</span>
          </button>
          <div
            role="radiogroup"
            aria-label="គុណភាពឯកសារ PDF"
            className="hidden lg:inline-flex items-center rounded-lg border border-slate-700 bg-slate-800 p-0.5"
          >
            {PDF_QUALITY_OPTIONS.map((opt) => {
              const active = pdfQuality === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => onChangePdfQuality(opt.id)}
                  title={opt.label}
                  className={`rounded-md px-2 py-1 text-[11px] font-bold transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-sky-600 text-white shadow-sm'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {opt.shortLabel}
                </button>
              );
            })}
          </div>
          <button
            type="button"
            onClick={onDownloadPdf}
            disabled={isExporting}
            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 disabled:bg-emerald-400 px-4 py-2 text-xs sm:text-sm font-bold text-white shadow transition-colors cursor-pointer whitespace-nowrap"
          >
            {isExporting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>
                  {exportProgress
                    ? `${toKhmerNum(exportProgress.current)}/${toKhmerNum(exportProgress.total)}`
                    : '...'}
                </span>
              </>
            ) : (
              <>
                <Download className="h-4 w-4" />
                <span>ទាញយក PDF</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Main Centered Sheet Viewport */}
      <div
        ref={stageRef}
        className="relative flex flex-1 items-center justify-center overflow-auto bg-slate-800/70 p-4 sm:p-6"
      >
        {/* Previous Arrow */}
        <button
          type="button"
          onClick={() => setPageIdx((i) => Math.max(0, i - 1))}
          disabled={safeIdx === 0}
          className="fixed left-3 sm:left-6 top-1/2 -translate-y-1/2 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-slate-900/80 text-white shadow-lg border border-slate-600 hover:bg-slate-800 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
          aria-label="ទំព័រមុន"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>

        {/* Rendered Single Sheet at Exact Zoom */}
        <div
          className="shrink-0 overflow-hidden rounded-sm shadow-2xl"
          style={{
            width: `${sheetWidthPx * activeScale}px`,
            height: `${sheetHeightPx * activeScale}px`,
          }}
        >
          <div
            className="origin-top-left"
            style={{
              width: `${paper.widthMm}mm`,
              height: `${paper.heightMm}mm`,
              transform: `scale(${activeScale})`,
            }}
          >
            <SheetPageView
              page={currentPage}
              totalPages={pages.length}
              sizing={sizing}
              capacity={capacity}
            />
          </div>
        </div>

        {/* Next Arrow */}
        <button
          type="button"
          onClick={() => setPageIdx((i) => Math.min(pages.length - 1, i + 1))}
          disabled={safeIdx >= pages.length - 1}
          className="fixed right-3 sm:right-6 top-1/2 -translate-y-1/2 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-slate-900/80 text-white shadow-lg border border-slate-600 hover:bg-slate-800 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
          aria-label="ទំព័របន្ទាប់"
        >
          <ChevronRight className="h-6 w-6" />
        </button>
      </div>

      {/* Bottom Page Selector Strip */}
      <div className="border-t border-slate-700/80 bg-slate-900 px-4 py-2.5 overflow-x-auto">
        <div className="flex items-center justify-center gap-2 min-w-fit mx-auto">
          {pages.map((p, idx) => {
            const active = idx === safeIdx;
            return (
              <button
                key={`${p.sectionId}-${p.pageNumber}`}
                type="button"
                onClick={() => setPageIdx(idx)}
                className={`rounded-lg border px-3 py-1.5 text-left transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'border-sky-400 bg-sky-600 text-white'
                    : 'border-slate-700 bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                <div className="text-xs font-bold leading-tight">
                  ទំព័រ {toKhmerNum(p.pageNumber)}
                </div>
                <div className={`text-[10px] tabular-nums mt-0.5 ${active ? 'text-sky-100' : 'text-slate-400'}`}>
                  {toKhmerNum(p.cards.length)} កាត · {p.fillPercent}%
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
