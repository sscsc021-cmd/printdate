import { toPng } from 'html-to-image';
import { jsPDF } from 'jspdf';
import { PAPER_FORMATS, type PaperFormatId } from '../data/calendarData';

export interface ExportPdfOptions {
  pageElements: HTMLElement[];
  paperFormat: PaperFormatId;
  fileName: string;
  onProgress?: (current: number, total: number) => void;
}

export async function exportSheetsToPdf({
  pageElements,
  paperFormat,
  fileName,
  onProgress,
}: ExportPdfOptions): Promise<void> {
  if (pageElements.length === 0) {
    throw new Error('មិនមានទំព័រកាតសម្រាប់ទាញយកទេ។');
  }

  // Ensure Khmer Google Fonts are completely loaded before rendering sheets
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }

  const paper = PAPER_FORMATS[paperFormat];
  const pdf = new jsPDF({
    orientation: paper.jsPdfOrientation,
    unit: 'mm',
    format: paper.jsPdfFormat,
    compress: true,
  });

  for (let i = 0; i < pageElements.length; i++) {
    onProgress?.(i + 1, pageElements.length);
    const el = pageElements[i];

    // Give browser one paint tick so progress UI updates smoothly
    await new Promise((resolve) => requestAnimationFrame(() => resolve(undefined)));

    const dataUrl = await toPng(el, {
      cacheBust: true,
      pixelRatio: 2.5,
      backgroundColor: '#ffffff',
      width: el.offsetWidth,
      height: el.offsetHeight,
      style: {
        transform: 'none',
        margin: '0',
        boxShadow: 'none',
        borderRadius: '0',
      },
    });

    if (i > 0) {
      pdf.addPage(paper.jsPdfFormat, paper.jsPdfOrientation);
    }

    pdf.addImage(dataUrl, 'PNG', 0, 0, paper.widthMm, paper.heightMm, undefined, 'FAST');
  }

  pdf.save(fileName);
}
