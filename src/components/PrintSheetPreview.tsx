import { useEffect, useRef, useState } from 'react';
import {
  PAPER_FORMATS,
  toKhmerNum,
  type GridCapacity,
  type PrintPagePlan,
  type SizingSettings,
} from '../data/calendarData';
import { FlashcardItem } from './FlashcardItem';

// CSS reference px per mm at 96 dpi
const PX_PER_MM = 96 / 25.4;

interface SheetPageViewProps {
  page: PrintPagePlan;
  totalPages: number;
  sizing: SizingSettings;
  capacity: GridCapacity;
}

export function SheetPageView({
  page,
  totalPages,
  sizing,
  capacity,
}: SheetPageViewProps) {
  const paper = PAPER_FORMATS[sizing.paper];

  return (
    <div
      className="paper-sheet relative box-border flex flex-col justify-between"
      style={{
        width: `${paper.widthMm}mm`,
        height: `${paper.heightMm}mm`,
        padding: `${paper.marginMm}mm`,
        backgroundColor: '#ffffff',
      }}
    >
      {/* Quiet sheet header */}
      <div
        className="flex items-center justify-between border-b border-slate-200"
        style={{
          height: `${capacity.headerHeightMm - 2}mm`,
          marginBottom: '2mm',
          paddingBottom: '1.5mm',
        }}
      >
        <div className="flex items-baseline gap-2 min-w-0">
          <span
            className="font-moul text-slate-800 truncate"
            style={{ fontSize: '3.6mm' }}
          >
            {page.sectionTitle}
          </span>
          {page.partLabel && (
            <span
              className="text-slate-500 font-bold whitespace-nowrap"
              style={{ fontSize: '2.7mm' }}
            >
              ({page.partLabel})
            </span>
          )}
        </div>
        <span
          className="font-mono text-slate-500 tabular-nums whitespace-nowrap"
          style={{ fontSize: '2.5mm' }}
        >
          {sizing.paperSaverMode
            ? `អក្សរ ${sizing.fontSizeMm}mm · ពេញ ${page.fillPercent}% (${toKhmerNum(page.cards.length)} កាត)`
            : sizing.cardLengthMode === 'by-category'
            ? `អក្សរ ${sizing.fontSizeMm}mm · កម្ពស់ ${sizing.heightMm}mm · ស្មើគ្នាតាមប្រភេទ`
            : sizing.cardLengthMode === 'per-card'
            ? `អក្សរ ${sizing.fontSizeMm}mm · កម្ពស់ ${sizing.heightMm}mm · តាមពាក្យ`
            : `ទំហំកាតស្មើគ្នា: ${sizing.widthMm}×${sizing.heightMm}mm`}
        </span>
      </div>

      {/* Exact shelf-packed rows matching the real physical mm calculations */}
      <div
        className="flex-1 flex flex-col justify-center"
        style={{ gap: `${sizing.gapMm}mm`, minHeight: 0 }}
      >
        {page.rows.map((rowCards, rowIdx) => (
          <div
            key={rowIdx}
            style={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              gap: `${sizing.gapMm}mm`,
              width: '100%',
            }}
          >
            {rowCards.map((card) => (
              <FlashcardItem
                key={card.id}
                card={card}
                sizing={sizing}
                mode="print"
                cardWidthMmOverride={page.cardWidthsMm[card.id]}
              />
            ))}
          </div>
        ))}
      </div>

      {/* Quiet sheet footer */}
      <div
        className="flex items-center justify-between border-t border-slate-100 text-slate-400"
        style={{
          height: `${capacity.footerHeightMm - 1.5}mm`,
          marginTop: '1.5mm',
          paddingTop: '1mm',
          fontSize: '2.3mm',
        }}
      >
        <span>
          បោះពុម្ពទំហំ 100% (Actual Size) កាត់តាមបន្ទាត់ រួចចោះរន្ធតាមរង្វង់ ○ ○ ដើម្បីដាក់កងលើក្តារខៀន
        </span>
        <span className="font-mono tabular-nums whitespace-nowrap">
          ទំព័រ {toKhmerNum(page.pageNumber)} / {toKhmerNum(totalPages)}
        </span>
      </div>
    </div>
  );
}

interface PrintSheetPreviewProps {
  pages: PrintPagePlan[];
  sizing: SizingSettings;
  capacity: GridCapacity;
  registerPageRef: (index: number, el: HTMLElement | null) => void;
}

export function PrintSheetPreview({
  pages,
  sizing,
  capacity,
  registerPageRef,
}: PrintSheetPreviewProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState(1);

  const paper = PAPER_FORMATS[sizing.paper];
  const sheetWidthPx = paper.widthMm * PX_PER_MM;
  const sheetHeightPx = paper.heightMm * PX_PER_MM;

  useEffect(() => {
    const updateScale = () => {
      if (!containerRef.current) return;
      const available = Math.max(280, containerRef.current.clientWidth - 8);
      const nextScale = Math.min(1, available / sheetWidthPx);
      setScale(nextScale);
    };

    updateScale();
    const ro = new ResizeObserver(updateScale);
    if (containerRef.current) {
      ro.observe(containerRef.current);
    }
    return () => ro.disconnect();
  }, [sheetWidthPx]);

  if (pages.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
        <p className="font-moul text-base text-slate-600">មិនទាន់បានជ្រើសឈុតកាតទេ</p>
        <p className="mt-2 text-sm text-slate-500">
          សូមជ្រើសយ៉ាងហោចណាស់ឈុតកាតមួយនៅផ្នែក «ជ្រើសឈុតកាតសម្រាប់ទាញយក» ខាងលើ។
        </p>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="w-full space-y-8 print-only-container">
      {pages.map((page, idx) => (
        <div
          key={`${page.sectionId}-${page.pageNumber}`}
          className="flex flex-col items-center"
        >
          {/* On-screen caption above sheet (hidden when printing) */}
          <div
            className="no-print mb-2 flex w-full items-center justify-between text-xs text-slate-500"
            style={{ maxWidth: `${sheetWidthPx * scale}px` }}
          >
            <span className="font-bold text-slate-700 truncate">
              ទំព័រ {toKhmerNum(page.pageNumber)}/{toKhmerNum(pages.length)} · {page.sectionTitle}
              {page.partLabel ? ` (${page.partLabel})` : ''}
            </span>
            <span className="font-mono tabular-nums shrink-0 ml-2">
              {toKhmerNum(page.cards.length)} កាត · ពេញ {page.fillPercent}%
            </span>
          </div>

          {/* Scaled wrapper for clean screen fit without distorting print mm */}
          <div
            className="overflow-hidden print:overflow-visible print:!w-auto print:!h-auto"
            style={{
              width: `${sheetWidthPx * scale}px`,
              height: `${sheetHeightPx * scale}px`,
            }}
          >
            {/* Actual physical mm sheet — captured verbatim by PDF exporter and printer */}
            <div
              ref={(el) => registerPageRef(idx, el)}
              className="origin-top-left print:!transform-none"
              style={{
                width: `${paper.widthMm}mm`,
                height: `${paper.heightMm}mm`,
                transform: `scale(${scale})`,
              }}
            >
              <SheetPageView
                page={page}
                totalPages={pages.length}
                sizing={sizing}
                capacity={capacity}
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
