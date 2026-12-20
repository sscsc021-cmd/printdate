import { getFontEmbedCSS, toCanvas } from 'html-to-image';
import { jsPDF } from 'jspdf';
import { FONT_OPTIONS, PAPER_FORMATS, type CardFontId, type PaperFormatId } from '../data/calendarData';

export type PdfQualityMode = 'fast' | 'hd' | 'ultra';

export interface PdfQualityOption {
  id: PdfQualityMode;
  label: string;
  shortLabel: string;
  dpiLabel: string;
  pixelRatio: number;
  format: 'JPEG' | 'PNG';
  jpegQuality: number;
}

export const PDF_QUALITY_OPTIONS: PdfQualityOption[] = [
  {
    id: 'fast',
    label: 'លឿន (200 DPI)',
    shortLabel: 'លឿន',
    dpiLabel: '200 DPI',
    pixelRatio: 2.08,
    format: 'JPEG',
    jpegQuality: 0.88,
  },
  {
    id: 'hd',
    label: 'ច្បាស់ខ្លាំង (300 DPI · លឿន)',
    shortLabel: 'ច្បាស់ 300',
    dpiLabel: '300 DPI',
    pixelRatio: 3.125,
    format: 'JPEG',
    jpegQuality: 0.94,
  },
  {
    id: 'ultra',
    label: 'ច្បាស់បំផុត (300 DPI · PNG)',
    shortLabel: 'PNG ច្បាស់បំផុត',
    dpiLabel: '300 DPI PNG',
    pixelRatio: 3.125,
    format: 'PNG',
    jpegQuality: 1,
  },
];

export interface ExportPdfOptions {
  pageElements: HTMLElement[];
  paperFormat: PaperFormatId;
  fileName: string;
  quality?: PdfQualityMode;
  fontFamily?: CardFontId;
  onProgress?: (current: number, total: number) => void;
}

// Module-level cache so repeated exports don't re-fetch/re-encode Google Fonts
const fontEmbedCache = new Map<string, string>();

async function ensureFontsReady(fontFamily?: CardFontId): Promise<void> {
  if (!document.fonts) return;
  try {
    const loads: Promise<unknown>[] = [document.fonts.load('400 28px "Moul"')];
    if (fontFamily && fontFamily !== 'moul') {
      const meta = FONT_OPTIONS.find((f) => f.id === fontFamily);
      if (meta) {
        const primary = meta.cssFamily.split(',')[0].trim();
        loads.push(document.fonts.load(`400 28px ${primary}`));
      }
    }
    await Promise.allSettled(loads);
    await document.fonts.ready;
  } catch {
    // proceed with whatever fonts are already available
  }
}

async function getCachedFontEmbedCss(
  sampleEl: HTMLElement,
  cacheKey: string
): Promise<string | undefined> {
  const existing = fontEmbedCache.get(cacheKey);
  if (existing) return existing;

  try {
    const css = await getFontEmbedCSS(sampleEl, {
      cacheBust: false,
      preferredFontFormat: 'woff2',
    });
    if (css && css.length > 0) {
      fontEmbedCache.set(cacheKey, css);
      return css;
    }
  } catch {
    // Fallback cleanly to html-to-image's default font handling
  }
  return undefined;
}

export async function exportSheetsToPdf({
  pageElements,
  paperFormat,
  fileName,
  quality = 'hd',
  fontFamily = 'moul',
  onProgress,
}: ExportPdfOptions): Promise<{ fileSizeKb: number; durationMs: number }> {
  if (pageElements.length === 0) {
    throw new Error('មិនមានទំព័រកាតសម្រាប់ទាញយកទេ។');
  }

  const startTime = performance.now();
  const preset =
    PDF_QUALITY_OPTIONS.find((opt) => opt.id === quality) ?? PDF_QUALITY_OPTIONS[1];

  // Load only required Khmer fonts once before rendering all sheets
  await ensureFontsReady(fontFamily);

  // Extract & cache embedded font CSS once instead of re-fetching on every single page
  const fontEmbedCSS = await getCachedFontEmbedCss(
    pageElements[0],
    `khmer-fonts-${fontFamily}`
  );

  const paper = PAPER_FORMATS[paperFormat];
  const pdf = new jsPDF({
    orientation: paper.jsPdfOrientation,
    unit: 'mm',
    format: paper.jsPdfFormat,
    compress: preset.format === 'PNG',
  });

  // Compute safe target pixel ratio capped so mobile canvases stay ultra-crisp without hitting browser memory limits
  const firstEl = pageElements[0];
  const maxDim = Math.max(firstEl.offsetWidth, firstEl.offsetHeight, 1);
  const safeMaxCanvasPx = 4096;
  const pixelRatio = Math.min(preset.pixelRatio, safeMaxCanvasPx / maxDim);

  for (let i = 0; i < pageElements.length; i++) {
    onProgress?.(i + 1, pageElements.length);
    const el = pageElements[i];

    // Yield once so progress indicator updates smoothly on every page
    await new Promise<void>((resolve) => window.setTimeout(resolve, 0));

    const canvas = await toCanvas(el, {
      cacheBust: false,
      skipAutoScale: true,
      pixelRatio,
      backgroundColor: '#ffffff',
      width: el.offsetWidth,
      height: el.offsetHeight,
      fontEmbedCSS,
      style: {
        transform: 'none',
        margin: '0',
        boxShadow: 'none',
        borderRadius: '0',
      },
    });

    const dataUrl =
      preset.format === 'PNG'
        ? canvas.toDataURL('image/png')
        : canvas.toDataURL('image/jpeg', preset.jpegQuality);

    // Immediately free backing bitmap memory on mobile browsers before rendering next sheet
    canvas.width = 0;
    canvas.height = 0;

    if (i > 0) {
      pdf.addPage(paper.jsPdfFormat, paper.jsPdfOrientation);
    }

    // Use 'NONE' for pre-compressed JPEG to avoid wasted double-compression CPU time
    pdf.addImage(
      dataUrl,
      preset.format,
      0,
      0,
      paper.widthMm,
      paper.heightMm,
      undefined,
      preset.format === 'PNG' ? 'FAST' : 'NONE'
    );
  }

  const blob = pdf.output('blob');
  const fileSizeKb = Math.round(blob.size / 1024);

  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = fileName;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  window.setTimeout(() => URL.revokeObjectURL(url), 4000);

  return {
    fileSizeKb,
    durationMs: Math.round(performance.now() - startTime),
  };
}
