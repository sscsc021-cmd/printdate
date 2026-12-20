import {
  PAPER_FORMATS,
  getCardFontCss,
  type CardFontId,
  type PaperFormatId,
} from '../data/calendarData';

const REF_FONT_PX = 100;

let sharedCanvas: HTMLCanvasElement | null = null;

function getMeasureContext(fontFamily?: CardFontId): CanvasRenderingContext2D | null {
  if (typeof document === 'undefined') return null;
  if (!sharedCanvas) {
    sharedCanvas = document.createElement('canvas');
  }
  const ctx = sharedCanvas.getContext('2d');
  if (ctx) {
    ctx.font = `${REF_FONT_PX}px ${getCardFontCss(fontFamily)}`;
  }
  return ctx;
}

/**
 * Fallback width estimate (in em units) for Khmer Moul text when fonts haven't loaded yet.
 * Strips combining diacritics/vowels/subscripts so only base column widths contribute.
 */
function estimateKhmerEm(text: string): number {
  let widthEm = 0;
  for (let i = 0; i < text.length; i++) {
    const code = text.charCodeAt(i);
    // Skip Khmer coeng (0x17D2) and the following subscript consonant, plus above/below signs
    if (code === 0x17d2) {
      i += 1;
      widthEm += 0.15;
      continue;
    }
    if (
      (code >= 0x17b7 && code <= 0x17bd) || // dependent vowels above/below
      (code >= 0x17c6 && code <= 0x17d1) || // signs above
      code === 0x17d3 ||
      code === 0x17dd
    ) {
      continue;
    }
    if (code === 0x20) {
      widthEm += 0.4;
    } else if (code === 0x2e) {
      widthEm += 0.35;
    } else if (code >= 0x17e0 && code <= 0x17e9) {
      widthEm += 0.95; // Khmer digits in Moul are bold/wide
    } else if (code >= 0x1780 && code <= 0x17b3) {
      widthEm += 1.05; // Khmer base consonants/independent vowels in Moul
    } else if (
      code === 0x17b6 ||
      code === 0x17c1 ||
      code === 0x17c2 ||
      code === 0x17c3 ||
      code === 0x17c4 ||
      code === 0x17c5
    ) {
      widthEm += 0.65; // side vowels
    } else {
      widthEm += 0.72;
    }
  }
  return Math.max(1.2, widthEm);
}

/**
 * Measures a single string's rendered width in `em` units using the real loaded Khmer Moul font.
 */
export function measureSingleTextEm(text: string, fontFamily?: CardFontId): number {
  if (!text) return 2;
  const ctx = getMeasureContext(fontFamily);
  if (ctx) {
    const metrics = ctx.measureText(text);
    const em = (metrics.width / REF_FONT_PX) * 1.05;
    const fallback = estimateKhmerEm(text) * 0.85;
    return em < fallback ? estimateKhmerEm(text) : em;
  }
  return estimateKhmerEm(text);
}

/**
 * Measures the widest text string in `em` units using the real loaded Khmer font.
 */
export function measureMaxTextEm(texts: string[], fontFamily?: CardFontId): number {
  if (texts.length === 0) return 6;
  let maxEm = 0;
  for (const text of texts) {
    if (!text) continue;
    const em = measureSingleTextEm(text, fontFamily);
    if (em > maxEm) maxEm = em;
  }
  return Math.max(3, maxEm);
}

/**
 * Calculates uniform card height in mm so tall Khmer Moul ascenders/descenders
 * fit cleanly below the top punch holes on every card.
 */
export function computeUniformHeightMm(
  fontSizeMm: number,
  holeOffsetMm: number,
  paperId: PaperFormatId
): number {
  const paper = PAPER_FORMATS[paperId];
  const maxHeightMm = Math.floor(paper.heightMm - paper.marginMm * 2 - 20);
  const textBoxHeightMm = fontSizeMm * 2.1;
  const topSpaceMm = holeOffsetMm + 7.5;
  const iconSizeMm = Math.min(14.5, Math.max(8.5, fontSizeMm * 1.08));
  const bottomSpaceMm = iconSizeMm + 7.6;
  const rawHeightMm = topSpaceMm + textBoxHeightMm + bottomSpaceMm;
  return Math.min(maxHeightMm, Math.max(56, Math.ceil(rawHeightMm)));
}

/**
 * Calculates an individual card's dynamic width in mm tailored tightly to its own text.
 * Long words get longer cards; short words/digits get shorter compact cards.
 */
export function computePerCardWidthMm(
  text: string,
  fontSizeMm: number,
  paperId: PaperFormatId,
  fontFamily?: CardFontId
): number {
  const paper = PAPER_FORMATS[paperId];
  const maxWidthMm = Math.floor(paper.widthMm - paper.marginMm * 2);
  const em = measureSingleTextEm(text, fontFamily);
  // Symmetric side padding (6.5mm left + 6.5mm right) keeps borders neat & cut-friendly
  const horizontalPaddingMm = 13;
  const minWidthMm = Math.max(34, Math.ceil(fontSizeMm * 3.1));
  const rawWidthMm = fontSizeMm * em + horizontalPaddingMm;
  return Math.min(maxWidthMm, Math.max(minWidthMm, Math.ceil(rawWidthMm)));
}

export interface AutoCardSizeResult {
  widthMm: number;
  heightMm: number;
  maxWidthMm: number;
}

/**
 * Calculates uniform card width & height in mm that snugly fit `fontSizeMm`
 * across all cards, capped at the printable page width.
 */
export function computeAutoCardSize(
  fontSizeMm: number,
  maxTextEm: number,
  holeOffsetMm: number,
  paperId: PaperFormatId
): AutoCardSizeResult {
  const paper = PAPER_FORMATS[paperId];
  const maxWidthMm = Math.floor(paper.widthMm - paper.marginMm * 2);
  const horizontalPaddingMm = 14;
  const rawWidthMm = fontSizeMm * maxTextEm + horizontalPaddingMm;
  const widthMm = Math.min(maxWidthMm, Math.max(60, Math.ceil(rawWidthMm)));
  const heightMm = computeUniformHeightMm(fontSizeMm, holeOffsetMm, paperId);

  return { widthMm, heightMm, maxWidthMm };
}
