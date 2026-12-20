import type { FlashcardData } from '../data/calendarData';

export interface SpellingIssue {
  cardId: string;
  original: string;
  suggestion: string;
  reason: string;
  kind: 'dictionary' | 'whitespace' | 'unicode';
}

interface DictionaryRule {
  wrong: RegExp;
  right: string;
  reason: string;
}

// Common Khmer spelling discrepancies compared against official Chuon Nath / MoEYS standard
const KHMER_DICTIONARY_RULES: DictionaryRule[] = [
  {
    wrong: /ច័ន្ទ/g,
    right: 'ចន្ទ',
    reason: 'តាមវចនានុក្រមសម្តេចសង្ឃរាជ ជួន ណាត និងក្រសួងអប់រំ សរសេរ «ចន្ទ» (គ្មានសញ្ញាទណ្ឌឃាត ៍ ឬសំយោគសញ្ញា ័)។',
  },
  {
    wrong: /កុម្ភះ/g,
    right: 'កុម្ភៈ',
    reason: 'ខែទី២ សរសេរ «កុម្ភៈ» ប្រើសញ្ញាវិសជ្ជនីយ៍ (ៈ)។',
  },
  {
    wrong: /កក្តដា/g,
    right: 'កក្កដា',
    reason: 'ខែទី៧ សរសេរ «កក្កដា» (ជើង ក)។',
  },
  {
    wrong: /មិគសីរ/g,
    right: 'មិគសិរ',
    reason: 'ខែចន្ទគតិ «មិគសិរ» ប្រើស្រៈ ិ (មិនមែន ី)។',
  },
  {
    wrong: /អាសាឍ្យ/g,
    right: 'អាសាឍ',
    reason: 'ខែចន្ទគតិ «អាសាឍ» គ្មានជើង ្យ។',
  },
  {
    wrong: /ស្រពណ៍/g,
    right: 'ស្រាពណ៍',
    reason: 'ខែចន្ទគតិ «ស្រាពណ៍» មានស្រៈ ា។',
  },
  {
    wrong: /វិច្ឆិការ/g,
    right: 'វិច្ឆិកា',
    reason: 'ខែទី១១ សរសេរ «វិច្ឆិកា» (គ្មាន រ)។',
  },
  {
    wrong: /ព្រហស្បតិ(?![៍])/g,
    right: 'ព្រហស្បតិ៍',
    reason: 'ថ្ងៃទី៥ សរសេរ «ព្រហស្បតិ៍» មានសញ្ញាទណ្ឌឃាត (៍)។',
  },
  {
    wrong: /សៅរ(?![៍])/g,
    right: 'សៅរ៍',
    reason: 'ថ្ងៃទី៧ សរសេរ «សៅរ៍» មានសញ្ញាទណ្ឌឃាត (៍)។',
  },
  {
    wrong: /សុក្រ៍/g,
    right: 'សុក្រ',
    reason: 'ថ្ងៃទី៦ សរសេរ «សុក្រ» គ្មានសញ្ញាទណ្ឌឃាត (៍)។',
  },
  {
    wrong: /អដ្ឋស័ក្តិ/g,
    right: 'អដ្ឋស័ក',
    reason: 'ឈ្មោះស័កទី៨ សរសេរ «អដ្ឋស័ក»។',
  },
  {
    wrong: /សំរឹទ្ធិស័ក្តិ/g,
    right: 'សំរឹទ្ធិស័ក',
    reason: 'ឈ្មោះស័កទី១០ សរសេរ «សំរឹទ្ធិស័ក»។',
  },
  {
    wrong: /ព\.ស(?![.\s])/g,
    right: 'ព.ស.',
    reason: 'អក្សរកាត់ពុទ្ធសករាជ សរសេរ «ព.ស.» មានចុច។',
  },
];

const ARABIC_TO_KHMER: Record<string, string> = {
  '0': '០',
  '1': '១',
  '2': '២',
  '3': '៣',
  '4': '៤',
  '5': '៥',
  '6': '៦',
  '7': '៧',
  '8': '៨',
  '9': '៩',
};

export function checkCardSpelling(card: FlashcardData): SpellingIssue | null {
  const original = card.text;
  let suggested = original;
  const reasons: string[] = [];
  let kind: SpellingIssue['kind'] = 'dictionary';

  // 1. Clean hidden zero-width characters & duplicate coeng
  if (/[\u200B-\u200D\uFEFF]/.test(suggested)) {
    suggested = suggested.replace(/[\u200B-\u200D\uFEFF]/g, '');
    reasons.push('មានតួអក្សរមើលមិនឃើញលាក់នៅខាងក្នុង។');
    kind = 'unicode';
  }
  if (/្{2,}/.test(suggested)) {
    suggested = suggested.replace(/្{2,}/g, '្');
    reasons.push('មានជើងអក្សរ (្) ស្ទួនគ្នា។');
    kind = 'unicode';
  }

  // 2. Check leading/trailing or double spaces
  const trimmedCollapsed = suggested.replace(/\s{2,}/g, ' ').trim();
  if (trimmedCollapsed !== suggested) {
    suggested = trimmedCollapsed;
    reasons.push('មានដកឃ្លាស្ទួន ឬដកឃ្លាលើសនៅដើម/ចុង។');
    if (kind === 'dictionary') kind = 'whitespace';
  }

  // 3. Check Arabic digits mixed inside Khmer cards (number sets or BE/solar year)
  if (/[0-9]/.test(suggested)) {
    suggested = suggested.replace(/[0-9]/g, (d) => ARABIC_TO_KHMER[d] ?? d);
    reasons.push('គួរប្រើលេខខ្មែរ (០–៩) ឲ្យស្របគ្នាគ្រប់កាត។');
    kind = 'dictionary';
  }

  // 4. Dictionary spelling check
  for (const rule of KHMER_DICTIONARY_RULES) {
    if (rule.wrong.test(suggested)) {
      suggested = suggested.replace(rule.wrong, rule.right);
      reasons.push(rule.reason);
      kind = 'dictionary';
    }
    // Reset regex lastIndex safely
    rule.wrong.lastIndex = 0;
  }

  if (suggested !== original) {
    return {
      cardId: card.id,
      original,
      suggestion: suggested,
      reason: reasons[0] ?? 'សូមពិនិត្យអក្ខរាវិរុទ្ធ។',
      kind,
    };
  }

  return null;
}

export function scanAllCardsSpelling(cards: FlashcardData[]): Record<string, SpellingIssue> {
  const result: Record<string, SpellingIssue> = {};
  for (const card of cards) {
    const issue = checkCardSpelling(card);
    if (issue) {
      result[card.id] = issue;
    }
  }
  return result;
}
