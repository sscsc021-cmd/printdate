export const KHMER_DIGITS = ['០', '១', '២', '៣', '៤', '៥', '៦', '៧', '៨', '៩'];

export function toKhmerNum(num: number | string): string {
  return String(num)
    .split('')
    .map((ch) => (ch >= '0' && ch <= '9' ? KHMER_DIGITS[Number(ch)] : ch))
    .join('');
}

export type CardThemeId = 'pastel' | 'playful' | 'ink-saver';
export type PaperFormatId = 'a4-portrait' | 'a4-landscape' | 'letter-portrait';
export type SectionId =
  | 'days'
  | 'static'
  | 'lunarMonths'
  | 'solarMonths'
  | 'lunarDays'
  | 'solarDays'
  | 'animalYears'
  | 'saks'
  | 'buddhistYears'
  | 'solarYears'
  | 'weather'
  | 'custom';

export const KHMER_ANIMAL_YEARS = [
  'ឆ្នាំជូត',
  'ឆ្នាំឆ្លូវ',
  'ឆ្នាំខាល',
  'ឆ្នាំថោះ',
  'ឆ្នាំរោង',
  'ឆ្នាំម្សាញ់',
  'ឆ្នាំមមី',
  'ឆ្នាំមមែ',
  'ឆ្នាំវក',
  'ឆ្នាំរកា',
  'ឆ្នាំច',
  'ឆ្នាំកុរ',
] as const;

export const KHMER_SAKS = [
  'ឯកស័ក',
  'ទោស័ក',
  'ត្រីស័ក',
  'ចត្វាស័ក',
  'បញ្ចស័ក',
  'ឆស័ក',
  'សប្តស័ក',
  'អដ្ឋស័ក',
  'នព្វស័ក',
  'សំរឹទ្ធិស័ក',
] as const;

export function fromKhmerDigits(text: string): string {
  return text.replace(/[០-៩]/g, (ch) => {
    const idx = KHMER_DIGITS.indexOf(ch);
    return idx >= 0 ? String(idx) : ch;
  });
}

export function extractFirstNumber(text: string, fallback: number): number {
  const normalized = fromKhmerDigits(text);
  const match = normalized.match(/\d+/);
  if (!match) return fallback;
  const parsed = Number(match[0]);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

export function generateYearSeries(
  baseText: string,
  prefix: string,
  fallbackStart: number,
  yearsAhead = 10
): string[] {
  const start = extractFirstNumber(baseText, fallbackStart);
  return Array.from({ length: yearsAhead + 1 }, (_, i) => `${prefix}${toKhmerNum(start + i)}`);
}

export type MotifType =
  | 'sun'
  | 'moon'
  | 'waxing'
  | 'waning'
  | 'star'
  | 'cloud'
  | 'flower'
  | 'lotus'
  | 'leaf'
  | 'rain'
  | 'wind'
  | 'spark'
  | 'calendar'
  | 'globe'
  | 'lunar-badge'
  | 'solar-badge'
  | 'sak'
  | 'zodiac-rat'
  | 'zodiac-ox'
  | 'zodiac-tiger'
  | 'zodiac-rabbit'
  | 'zodiac-dragon'
  | 'zodiac-snake'
  | 'zodiac-horse'
  | 'zodiac-goat'
  | 'zodiac-monkey'
  | 'zodiac-rooster'
  | 'zodiac-dog'
  | 'zodiac-pig'
  | 'none';

export const ZODIAC_MOTIFS: MotifType[] = [
  'zodiac-rat',
  'zodiac-ox',
  'zodiac-tiger',
  'zodiac-rabbit',
  'zodiac-dragon',
  'zodiac-snake',
  'zodiac-horse',
  'zodiac-goat',
  'zodiac-monkey',
  'zodiac-rooster',
  'zodiac-dog',
  'zodiac-pig',
];

export interface CardPalette {
  bg: string;
  text: string;
  border: string;
  accent: string;
  softBg: string;
}

export interface FlashcardData {
  id: string;
  section: SectionId;
  ringGroup?: string; // groups cards that hang/flip together on the same binder rings
  text: string;
  subLabel?: string;
  palette: CardPalette;
  motif: MotifType;
  isLargeNumber?: boolean;
}

export type CardLengthMode = 'by-category' | 'per-card' | 'uniform';

export interface SizingSettings {
  widthMm: number;
  heightMm: number;
  fontSizeMm: number; // exact uniform Khmer Moul font size in mm
  cardLengthMode: CardLengthMode; // 'by-category' (longest in each ring group), 'per-card', or 'uniform'
  autoFitWidth: boolean; // automatically expand card length/height to match fontSizeMm
  paperSaverMode: boolean; // tightly pack cards across all categories to fill sheets & save paper
  holeSpacingPercent: number; // 30 to 78
  holeOffsetMm: number; // fixed top edge offset so rings align evenly
  textScale: number; // kept for legacy compat
  theme: CardThemeId;
  paper: PaperFormatId;
  borderStyle: 'dashed' | 'solid';
  showHoleGuides: boolean;
  showCutMarks: boolean;
  showSizeLabel: boolean;
  showCornerMotif: boolean;
  gapMm: number;
}

export interface PaperFormat {
  id: PaperFormatId;
  label: string;
  subLabel: string;
  widthMm: number;
  heightMm: number;
  marginMm: number;
  jsPdfOrientation: 'portrait' | 'landscape';
  jsPdfFormat: 'a4' | 'letter';
}

export const PAPER_FORMATS: Record<PaperFormatId, PaperFormat> = {
  'a4-portrait': {
    id: 'a4-portrait',
    label: 'A4 បញ្ឈរ',
    subLabel: '២១០ × ២៩៧ mm',
    widthMm: 210,
    heightMm: 297,
    marginMm: 10,
    jsPdfOrientation: 'portrait',
    jsPdfFormat: 'a4',
  },
  'a4-landscape': {
    id: 'a4-landscape',
    label: 'A4 ផ្ដេក',
    subLabel: '២៩៧ × ២១០ mm',
    widthMm: 297,
    heightMm: 210,
    marginMm: 10,
    jsPdfOrientation: 'landscape',
    jsPdfFormat: 'a4',
  },
  'letter-portrait': {
    id: 'letter-portrait',
    label: 'Letter បញ្ឈរ',
    subLabel: '២១៦ × ២៧៩ mm',
    widthMm: 215.9,
    heightMm: 279.4,
    marginMm: 10,
    jsPdfOrientation: 'portrait',
    jsPdfFormat: 'letter',
  },
};

export interface SizePreset {
  id: string;
  label: string;
  note: string;
  fontSizeMm: number;
  widthMm: number;
  heightMm: number;
}

export const SIZE_PRESETS: SizePreset[] = [
  { id: 'compact', label: 'តូចល្មម', note: 'អក្សរ 8 mm', fontSizeMm: 8, widthMm: 86, heightMm: 52 },
  { id: 'standard', label: 'ធំស្តង់ដារ', note: 'អក្សរ 10.5 mm', fontSizeMm: 10.5, widthMm: 108, heightMm: 60 },
  { id: 'large', label: 'ធំច្បាស់', note: 'អក្សរ 12.5 mm', fontSizeMm: 12.5, widthMm: 126, heightMm: 68 },
  { id: 'xlarge', label: 'ធំពិសេស', note: 'អក្សរ 14.5 mm', fontSizeMm: 14.5, widthMm: 144, heightMm: 76 },
];

export const DEFAULT_SIZING: SizingSettings = {
  widthMm: 108,
  heightMm: 56,
  fontSizeMm: 10.5,
  cardLengthMode: 'by-category',
  autoFitWidth: true,
  paperSaverMode: true,
  holeSpacingPercent: 56,
  holeOffsetMm: 7,
  textScale: 1,
  theme: 'playful',
  paper: 'a4-landscape',
  borderStyle: 'dashed',
  showHoleGuides: true,
  showCutMarks: true,
  showSizeLabel: true,
  showCornerMotif: true,
  gapMm: 3,
};

export const THEME_OPTIONS: { id: CardThemeId; label: string; desc: string }[] = [
  { id: 'playful', label: 'ស្ទីគ័រសប្បាយ', desc: 'ពណ៌ស្រស់ + រូបតូចៗគួរឲ្យស្រឡាញ់' },
  { id: 'pastel', label: 'ផ្កាពណ៌ស្រស់', desc: 'ផ្ទៃពណ៌ទន់ស្រទន់ ងាយអាន' },
  { id: 'ink-saver', label: 'សន្សំទឹកថ្នាំ', desc: 'ផ្ទៃស ស៊ុមពណ៌ ងាយបោះពុម្ព' },
];

export interface EditableYearSet {
  animalYear: string;
  sak: string;
  buddhistEra: string;
  solarYear: string;
  nextAnimalYear: string;
  nextSak: string;
  nextBuddhistEra: string;
  nextSolarYear: string;
}

export const DEFAULT_YEAR_SET: EditableYearSet = {
  animalYear: 'ឆ្នាំមមី',
  sak: 'អដ្ឋស័ក',
  buddhistEra: 'ព.ស. ២៥៧០',
  solarYear: 'ឆ្នាំ២០២៦',
  nextAnimalYear: 'ឆ្នាំមមែ',
  nextSak: 'នព្វស័ក',
  nextBuddhistEra: 'ព.ស. ២៥៧១',
  nextSolarYear: 'ឆ្នាំ២០២៧',
};

export interface SectionMeta {
  id: SectionId;
  number: string;
  title: string;
  shortTitle: string;
  description: string;
}

export const SECTION_METAS: SectionMeta[] = [
  {
    id: 'days',
    number: '១',
    title: 'កាតថ្ងៃទាំង ៧',
    shortTitle: 'ថ្ងៃទាំង ៧',
    description: 'វិលជុំប្រចាំសប្តាហ៍ តាមពណ៌ប្រពៃណីខ្មែរ',
  },
  {
    id: 'static',
    number: '២',
    title: 'កាតកើត / រោច និងត្រូវនឹងថ្ងៃទី',
    shortTitle: 'កើត/រោច/គោល',
    description: 'កាតភ្ជាប់គោលសម្រាប់ផ្គុំកាលបរិច្ឆេទ',
  },
  {
    id: 'lunarMonths',
    number: '៣',
    title: 'កាតខែចន្ទគតិទាំង ១២',
    shortTitle: 'ខែចន្ទគតិ',
    description: 'វិលជុំប្រចាំឆ្នាំ ពីខែមិគសិរ ដល់ខែកត្តិក',
  },
  {
    id: 'solarMonths',
    number: '៤',
    title: 'កាតខែសុរិយគតិទាំង ១២',
    shortTitle: 'ខែសុរិយគតិ',
    description: 'វិលជុំប្រចាំឆ្នាំ ពីខែមករា ដល់ខែធ្នូ',
  },
  {
    id: 'lunarDays',
    number: '៥',
    title: 'កាតលេខថ្ងៃចន្ទគតិ (១–១៥)',
    shortTitle: 'លេខចន្ទគតិ',
    description: 'លេខខ្មែរធំៗច្បាស់ងាយអានសម្រាប់កូនក្មេង',
  },
  {
    id: 'solarDays',
    number: '៦',
    title: 'កាតលេខថ្ងៃទីសុរិយគតិ (១–៣១)',
    shortTitle: 'លេខសុរិយគតិ',
    description: 'លេខថ្ងៃទីសុរិយគតិ ១ ដល់ ៣១ ទំហំស្មើគ្នា',
  },
  {
    id: 'animalYears',
    number: '៧',
    title: 'កាតឆ្នាំសត្វទាំង ១២ (គ្រប់ជុំ)',
    shortTitle: 'ឆ្នាំសត្វ (១២)',
    description: 'ពីឆ្នាំជូត ដល់ឆ្នាំកុរ ប្រវែងស្មើគ្នាទាំង ១២',
  },
  {
    id: 'saks',
    number: '៨',
    title: 'កាតស័កទាំង ១០ (គ្រប់ជុំ)',
    shortTitle: 'ស័ក (១០)',
    description: 'ពីឯកស័ក ដល់សំរឹទ្ធិស័ក ប្រវែងស្មើគ្នាទាំង ១០',
  },
  {
    id: 'buddhistYears',
    number: '៩',
    title: 'កាតពុទ្ធសករាជ ព.ស. (+១០ ឆ្នាំ)',
    shortTitle: 'ព.ស. (១១)',
    description: 'ឆ្នាំបច្ចុប្បន្ន និង ១០ ឆ្នាំទៅមុខ',
  },
  {
    id: 'solarYears',
    number: '១០',
    title: 'កាតគ្រិស្តសករាជ គ.ស. (+១០ ឆ្នាំ)',
    shortTitle: 'គ.ស. (១១)',
    description: 'ឆ្នាំបច្ចុប្បន្ន និង ១០ ឆ្នាំទៅមុខ',
  },
  {
    id: 'weather',
    number: '១១',
    title: 'កាតអាកាសធាតុ (បន្ថែម)',
    shortTitle: 'អាកាសធាតុ',
    description: 'សម្រាប់កូនក្មេងសង្កេតមេឃពេលព្រឹកនៅក្នុងថ្នាក់',
  },
  {
    id: 'custom',
    number: '១២',
    title: 'កាតបន្ថែមផ្ទាល់ខ្លួន',
    shortTitle: 'កាតផ្ទាល់ខ្លួន',
    description: 'កាតដែលលោកគ្រូ-អ្នកគ្រូបានបង្កើតបន្ថែម',
  },
];

export const DAYS_DATA: FlashcardData[] = [
  {
    id: 'day-sun',
    section: 'days',
    text: 'ថ្ងៃអាទិត្យ',
    palette: { bg: '#FEE2E2', text: '#881337', border: '#FB7185', accent: '#E11D48', softBg: '#FFF1F2' },
    motif: 'sun',
  },
  {
    id: 'day-mon',
    section: 'days',
    text: 'ថ្ងៃច័ន្ទ',
    palette: { bg: '#FEF3C7', text: '#92400E', border: '#F59E0B', accent: '#D97706', softBg: '#FFFBEB' },
    motif: 'moon',
  },
  {
    id: 'day-tue',
    section: 'days',
    text: 'ថ្ងៃអង្គារ',
    palette: { bg: '#FCE7F3', text: '#9D174D', border: '#F472B6', accent: '#DB2777', softBg: '#FDF2F8' },
    motif: 'flower',
  },
  {
    id: 'day-wed',
    section: 'days',
    text: 'ថ្ងៃពុធ',
    palette: { bg: '#DCFCE7', text: '#166534', border: '#4ADE80', accent: '#16A34A', softBg: '#F0FDF4' },
    motif: 'leaf',
  },
  {
    id: 'day-thu',
    section: 'days',
    text: 'ថ្ងៃព្រហស្បតិ៍',
    palette: { bg: '#D1FAE5', text: '#065F46', border: '#34D399', accent: '#059669', softBg: '#ECFDF5' },
    motif: 'lotus',
  },
  {
    id: 'day-fri',
    section: 'days',
    text: 'ថ្ងៃសុក្រ',
    palette: { bg: '#E0F2FE', text: '#075985', border: '#38BDF8', accent: '#0284C7', softBg: '#F0F9FF' },
    motif: 'cloud',
  },
  {
    id: 'day-sat',
    section: 'days',
    text: 'ថ្ងៃសៅរ៍',
    palette: { bg: '#EDE9FE', text: '#4C1D95', border: '#A78BFA', accent: '#7C3AED', softBg: '#F5F3FF' },
    motif: 'star',
  },
];

export const LUNAR_MONTHS_LIST = [
  'មិគសិរ',
  'បុស្ស',
  'មាឃ',
  'ផល្គុន',
  'ចេត្រ',
  'ពិសាខ',
  'ជេស្ឋ',
  'អាសាឍ',
  'ស្រាពណ៍',
  'ភទ្របទ',
  'អស្សុជ',
  'កត្តិក',
];

export const SOLAR_MONTHS_LIST = [
  'មករា',
  'កុម្ភៈ',
  'មីនា',
  'មេសា',
  'ឧសភា',
  'មិថុនា',
  'កក្កដា',
  'សីហា',
  'កញ្ញា',
  'តុលា',
  'វិច្ឆិកា',
  'ធ្នូ',
];

export const WEATHER_DATA: FlashcardData[] = [
  {
    id: 'weather-sunny',
    section: 'weather',
    text: 'ថ្ងៃស្រឡះ',
    palette: { bg: '#FEF9C3', text: '#854D0E', border: '#FACC15', accent: '#CA8A04', softBg: '#FEFCE8' },
    motif: 'sun',
  },
  {
    id: 'weather-cloudy',
    section: 'weather',
    text: 'មានពពក',
    palette: { bg: '#E0F2FE', text: '#0C4A6E', border: '#7DD3FC', accent: '#0284C7', softBg: '#F0F9FF' },
    motif: 'cloud',
  },
  {
    id: 'weather-rainy',
    section: 'weather',
    text: 'មានភ្លៀង',
    palette: { bg: '#DBEAFE', text: '#1E3A8A', border: '#60A5FA', accent: '#2563EB', softBg: '#EFF6FF' },
    motif: 'rain',
  },
  {
    id: 'weather-windy',
    section: 'weather',
    text: 'មានខ្យល់',
    palette: { bg: '#CCFBF1', text: '#115E59', border: '#2DD4BF', accent: '#0D9488', softBg: '#F0FDFA' },
    motif: 'wind',
  },
];

export const CUSTOM_PALETTE_OPTIONS: { id: string; label: string; palette: CardPalette; motif: MotifType }[] = [
  {
    id: 'sky',
    label: 'ផ្ទៃមេឃ',
    palette: { bg: '#E0F2FE', text: '#075985', border: '#38BDF8', accent: '#0284C7', softBg: '#F0F9FF' },
    motif: 'cloud',
  },
  {
    id: 'sun',
    label: 'ពណ៌ថ្ងៃ',
    palette: { bg: '#FEF3C7', text: '#92400E', border: '#F59E0B', accent: '#D97706', softBg: '#FFFBEB' },
    motif: 'sun',
  },
  {
    id: 'rose',
    label: 'ផ្កាឈូក',
    palette: { bg: '#FCE7F3', text: '#9D174D', border: '#F472B6', accent: '#DB2777', softBg: '#FDF2F8' },
    motif: 'flower',
  },
  {
    id: 'mint',
    label: 'ស្លឹកឈើ',
    palette: { bg: '#DCFCE7', text: '#166534', border: '#4ADE80', accent: '#16A34A', softBg: '#F0FDF4' },
    motif: 'leaf',
  },
  {
    id: 'violet',
    label: 'ផ្កាស្វាយ',
    palette: { bg: '#EDE9FE', text: '#4C1D95', border: '#A78BFA', accent: '#7C3AED', softBg: '#F5F3FF' },
    motif: 'star',
  },
];

export function buildAllCards(
  yearSet: EditableYearSet,
  customCards: FlashcardData[],
  textOverrides: Record<string, string> = {}
): Record<SectionId, FlashcardData[]> {
  const applyOverride = (card: FlashcardData): FlashcardData => {
    const customText = textOverrides[card.id];
    if (customText !== undefined) {
      return { ...card, text: customText };
    }
    return card;
  };
  const staticCards: FlashcardData[] = [
    {
      id: 'st-koeut',
      section: 'static',
      ringGroup: 'phase',
      text: 'កើត',
      palette: { bg: '#E0F2FE', text: '#075985', border: '#38BDF8', accent: '#0284C7', softBg: '#F0F9FF' },
      motif: 'waxing',
    },
    {
      id: 'st-roch',
      section: 'static',
      ringGroup: 'phase',
      text: 'រោច',
      palette: { bg: '#E0E7FF', text: '#312E81', border: '#818CF8', accent: '#4F46E5', softBg: '#EEF2FF' },
      motif: 'waning',
    },
    {
      id: 'st-match',
      section: 'static',
      ringGroup: 'matchPrefix',
      text: 'ត្រូវនឹងថ្ងៃទី',
      palette: { bg: '#FFE4E6', text: '#9F1239', border: '#FB7185', accent: '#E11D48', softBg: '#FFF1F2' },
      motif: 'calendar',
    },
  ];

  const animalYears: FlashcardData[] = KHMER_ANIMAL_YEARS.map((name, idx) => ({
    id: `ay-${idx + 1}`,
    section: 'animalYears',
    ringGroup: 'animalYear',
    text: name,
    palette: { bg: '#F3E8FF', text: '#581C87', border: '#C084FC', accent: '#9333EA', softBg: '#FAF5FF' },
    motif: ZODIAC_MOTIFS[idx] ?? 'star',
  }));

  const saks: FlashcardData[] = KHMER_SAKS.map((name, idx) => ({
    id: `sak-${idx + 1}`,
    section: 'saks',
    ringGroup: 'sak',
    text: name,
    palette: { bg: '#EDE9FE', text: '#4C1D95', border: '#A78BFA', accent: '#7C3AED', softBg: '#F5F3FF' },
    motif: 'sak',
  }));

  const buddhistYearsList = generateYearSeries(yearSet.buddhistEra, 'ព.ស. ', 2570, 10);
  const buddhistYears: FlashcardData[] = buddhistYearsList.map((label, idx) => ({
    id: `be-${idx + 1}`,
    section: 'buddhistYears',
    ringGroup: 'buddhistEra',
    text: label,
    palette: { bg: '#FEF3C7', text: '#92400E', border: '#FBBF24', accent: '#D97706', softBg: '#FFFBEB' },
    motif: 'lotus',
  }));

  const solarYearsList = generateYearSeries(yearSet.solarYear, 'ឆ្នាំ', 2026, 10);
  const solarYears: FlashcardData[] = solarYearsList.map((label, idx) => ({
    id: `sy-${idx + 1}`,
    section: 'solarYears',
    ringGroup: 'solarYear',
    text: label,
    palette: { bg: '#FEE2E2', text: '#991B1B', border: '#F87171', accent: '#DC2626', softBg: '#FEF2F2' },
    motif: 'globe',
  }));

  const lunarMonths: FlashcardData[] = LUNAR_MONTHS_LIST.map((m, idx) => ({
    id: `lm-${idx + 1}`,
    section: 'lunarMonths',
    ringGroup: 'lunarMonths',
    text: `ខែ${m}`,
    palette: { bg: '#DCFCE7', text: '#065F46', border: '#34D399', accent: '#059669', softBg: '#ECFDF5' },
    motif: 'moon',
  }));

  const solarMonths: FlashcardData[] = SOLAR_MONTHS_LIST.map((m, idx) => ({
    id: `sm-${idx + 1}`,
    section: 'solarMonths',
    ringGroup: 'solarMonths',
    text: `ខែ${m}`,
    palette: { bg: '#FFE4E6', text: '#9F1239', border: '#FB7185', accent: '#E11D48', softBg: '#FFF1F2' },
    motif: 'sun',
  }));

  const lunarDays: FlashcardData[] = Array.from({ length: 15 }, (_, i) => ({
    id: `ld-${i + 1}`,
    section: 'lunarDays',
    ringGroup: 'lunarDays',
    text: toKhmerNum(i + 1),
    isLargeNumber: true,
    palette: { bg: '#EFF6FF', text: '#1E3A8A', border: '#60A5FA', accent: '#2563EB', softBg: '#F8FAFC' },
    motif: 'lunar-badge',
  }));

  const solarDays: FlashcardData[] = Array.from({ length: 31 }, (_, i) => ({
    id: `sd-${i + 1}`,
    section: 'solarDays',
    ringGroup: 'solarDays',
    text: toKhmerNum(i + 1),
    isLargeNumber: true,
    palette: { bg: '#FFF7ED', text: '#9A3412', border: '#FB923C', accent: '#EA580C', softBg: '#FFFBEB' },
    motif: 'solar-badge',
  }));

  return {
    days: DAYS_DATA.map((d) => applyOverride({ ...d, ringGroup: 'days' })),
    static: staticCards.map(applyOverride),
    lunarMonths: lunarMonths.map(applyOverride),
    solarMonths: solarMonths.map(applyOverride),
    lunarDays: lunarDays.map(applyOverride),
    solarDays: solarDays.map(applyOverride),
    animalYears: animalYears.map(applyOverride),
    saks: saks.map(applyOverride),
    buddhistYears: buddhistYears.map(applyOverride),
    solarYears: solarYears.map(applyOverride),
    weather: WEATHER_DATA.map((w) => applyOverride({ ...w, ringGroup: 'weather' })),
    custom: customCards.map((c) => applyOverride({ ...c, ringGroup: 'custom' })),
  };
}

export interface GridCapacity {
  cols: number;
  rows: number;
  cardsPerPage: number;
  usableWidthMm: number;
  usableHeightMm: number;
  headerHeightMm: number;
  footerHeightMm: number;
}

export function computeGridCapacity(sizing: SizingSettings): GridCapacity {
  const paper = PAPER_FORMATS[sizing.paper];
  const headerHeightMm = 11;
  const footerHeightMm = 7;
  const usableWidthMm = paper.widthMm - paper.marginMm * 2;
  const usableHeightMm = paper.heightMm - paper.marginMm * 2 - headerHeightMm - footerHeightMm;

  const cols = Math.max(1, Math.floor((usableWidthMm + sizing.gapMm) / (sizing.widthMm + sizing.gapMm)));
  const rows = Math.max(1, Math.floor((usableHeightMm + sizing.gapMm) / (sizing.heightMm + sizing.gapMm)));

  return {
    cols,
    rows,
    cardsPerPage: cols * rows,
    usableWidthMm,
    usableHeightMm,
    headerHeightMm,
    footerHeightMm,
  };
}

export interface PrintPagePlan {
  pageNumber: number;
  sectionId: SectionId | 'mixed';
  sectionTitle: string;
  partLabel?: string;
  cards: FlashcardData[];
  cardWidthsMm: Record<string, number>;
  fillPercent: number;
  rows: FlashcardData[][]; // exact shelf rows used so preview matches sheet tightly
}

export interface PaperSaverStats {
  normalPages: number;
  packedPages: number;
  savedPages: number;
  avgFillPercent: number;
}

function packCardsIntoPages(
  cards: FlashcardData[],
  getWidthMm: (card: FlashcardData) => number,
  sizing: SizingSettings,
  capacity: GridCapacity,
  sectionId: SectionId | 'mixed',
  baseTitle: string
): PrintPagePlan[] {
  if (cards.length === 0) return [];

  const gap = sizing.gapMm;
  const maxColsWidth = capacity.usableWidthMm;
  const maxRows = Math.max(1, capacity.rows);
  const usableArea = capacity.usableWidthMm * capacity.usableHeightMm;

  // First-Fit Decreasing shelf packing: sort widest first so narrow cards tuck tightly into remaining row gaps
  const sorted =
    sectionId === 'mixed'
      ? [...cards].sort((a, b) => getWidthMm(b) - getWidthMm(a))
      : [...cards];

  interface RowBucket {
    items: FlashcardData[];
    usedWidth: number;
  }
  interface PageBucket {
    rows: RowBucket[];
    widths: Record<string, number>;
  }

  const pageBuckets: PageBucket[] = [];

  for (const card of sorted) {
    const w = Math.min(maxColsWidth, getWidthMm(card));
    let placed = false;

    if (sectionId === 'mixed') {
      // Try fitting into ANY existing row on ANY existing page (true paper-saving packing!)
      for (const pb of pageBuckets) {
        for (const rb of pb.rows) {
          const needed = rb.items.length === 0 ? w : rb.usedWidth + gap + w;
          if (needed <= maxColsWidth) {
            rb.items.push(card);
            rb.usedWidth = needed;
            pb.widths[card.id] = w;
            placed = true;
            break;
          }
        }
        if (placed) break;
        // Or start a new row on this existing page if room remains
        if (pb.rows.length < maxRows) {
          pb.rows.push({ items: [card], usedWidth: w });
          pb.widths[card.id] = w;
          placed = true;
          break;
        }
      }
    } else {
      // Sequential flow inside a single section
      const lastPage = pageBuckets[pageBuckets.length - 1];
      if (lastPage) {
        const lastRow = lastPage.rows[lastPage.rows.length - 1];
        const needed = lastRow.items.length === 0 ? w : lastRow.usedWidth + gap + w;
        if (needed <= maxColsWidth) {
          lastRow.items.push(card);
          lastRow.usedWidth = needed;
          lastPage.widths[card.id] = w;
          placed = true;
        } else if (lastPage.rows.length < maxRows) {
          lastPage.rows.push({ items: [card], usedWidth: w });
          lastPage.widths[card.id] = w;
          placed = true;
        }
      }
    }

    if (!placed) {
      pageBuckets.push({
        rows: [{ items: [card], usedWidth: w }],
        widths: { [card.id]: w },
      });
    }
  }

  const totalParts = pageBuckets.length;
  return pageBuckets.map((pb, idx) => {
    const flatCards = pb.rows.flatMap((r) => r.items);
    const cardArea = flatCards.reduce((sum, c) => sum + (pb.widths[c.id] ?? sizing.widthMm) * sizing.heightMm, 0);
    const fillPercent = Math.min(100, Math.round((cardArea / Math.max(1, usableArea)) * 100));
    return {
      pageNumber: idx + 1,
      sectionId,
      sectionTitle: baseTitle,
      partLabel: totalParts > 1 ? `ផ្នែក ${toKhmerNum(idx + 1)}/${toKhmerNum(totalParts)}` : undefined,
      cards: flatCards,
      cardWidthsMm: pb.widths,
      fillPercent,
      rows: pb.rows.map((r) => r.items),
    };
  });
}

export function buildPrintPages(
  allCards: Record<SectionId, FlashcardData[]>,
  enabledSections: Record<SectionId, boolean>,
  sizing: SizingSettings,
  resolveCardWidthMm?: (card: FlashcardData) => number
): { pages: PrintPagePlan[]; capacity: GridCapacity; paperStats: PaperSaverStats } {
  const capacity = computeGridCapacity(sizing);
  const getWidth = (card: FlashcardData) =>
    resolveCardWidthMm ? resolveCardWidthMm(card) : sizing.widthMm;

  // Always compute section-separated count so UI can report true saved pages accurately
  const normalPagesList: PrintPagePlan[] = [];
  for (const meta of SECTION_METAS) {
    if (!enabledSections[meta.id]) continue;
    const cards = allCards[meta.id];
    if (!cards || cards.length === 0) continue;
    const sectionPlans = packCardsIntoPages(
      cards,
      getWidth,
      sizing,
      capacity,
      meta.id,
      `${meta.number}. ${meta.title}`
    );
    normalPagesList.push(...sectionPlans);
  }

  // Compute paper-saver tightly packed pool across ALL enabled sections
  const allEnabledCards: FlashcardData[] = [];
  for (const meta of SECTION_METAS) {
    if (!enabledSections[meta.id]) continue;
    const cards = allCards[meta.id];
    if (cards && cards.length > 0) allEnabledCards.push(...cards);
  }
  const packedPagesList = packCardsIntoPages(
    allEnabledCards,
    getWidth,
    sizing,
    capacity,
    'mixed',
    'ឈុតកាតរួម (សន្សំសំចៃក្រដាស)'
  );

  const chosen = (sizing.paperSaverMode ? packedPagesList : normalPagesList).map((p, idx) => ({
    ...p,
    pageNumber: idx + 1,
  }));

  const avgFillPercent =
    chosen.length > 0
      ? Math.round(chosen.reduce((sum, p) => sum + p.fillPercent, 0) / chosen.length)
      : 0;

  return {
    pages: chosen,
    capacity,
    paperStats: {
      normalPages: normalPagesList.length,
      packedPages: packedPagesList.length,
      savedPages: Math.max(0, normalPagesList.length - packedPagesList.length),
      avgFillPercent,
    },
  };
}

export const DEFAULT_ENABLED_SECTIONS: Record<SectionId, boolean> = {
  days: true,
  static: true,
  lunarMonths: true,
  solarMonths: true,
  lunarDays: true,
  solarDays: true,
  animalYears: true,
  saks: true,
  buddhistYears: true,
  solarYears: true,
  weather: false,
  custom: true,
};
