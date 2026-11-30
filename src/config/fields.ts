export type FieldCategory =
  'engineering' | 'sciences' | 'social' | 'health' | 'business' | 'humanities';

export interface FieldOfStudy {
  /** Short stable id stored in the database. Never change an id once used. */
  id: string;
  /** Display name shown to users (Hebrew). */
  name: string;
  category: FieldCategory;
}

/** The categories shown in the first menu, with their Hebrew names. */
export const FIELD_CATEGORIES: readonly { id: FieldCategory; name: string }[] = [
  { id: 'engineering', name: 'הנדסה ומדעי המחשב' },
  { id: 'sciences', name: 'מדעים מדויקים וטבע' },
  { id: 'social', name: 'מדעי החברה' },
  { id: 'health', name: 'רפואה ובריאות' },
  { id: 'business', name: 'עסקים ומשפטים' },
  { id: 'humanities', name: 'רוח, חינוך ואמנות' },
];

/** Id used when the student's field of study is not in the list. */
export const OTHER_FIELD_ID = 'other';

// Discord select menus show at most 25 options, so each category must stay at 24 or fewer
// (the "other" option is added to every category menu).
export const FIELDS: readonly FieldOfStudy[] = [
  // Engineering and computer science
  { id: 'software-engineering', name: 'הנדסת תוכנה', category: 'engineering' },
  { id: 'computer-science', name: 'מדעי המחשב', category: 'engineering' },
  { id: 'computer-engineering', name: 'הנדסת מחשבים', category: 'engineering' },
  { id: 'electrical-engineering', name: 'הנדסת חשמל ואלקטרוניקה', category: 'engineering' },
  { id: 'mechanical-engineering', name: 'הנדסת מכונות', category: 'engineering' },
  { id: 'industrial-engineering', name: 'הנדסת תעשייה וניהול', category: 'engineering' },
  { id: 'civil-engineering', name: 'הנדסה אזרחית', category: 'engineering' },
  { id: 'chemical-engineering', name: 'הנדסה כימית', category: 'engineering' },
  { id: 'biomedical-engineering', name: 'הנדסה ביו-רפואית', category: 'engineering' },
  { id: 'aerospace-engineering', name: 'הנדסת אווירונאוטיקה וחלל', category: 'engineering' },
  { id: 'materials-engineering', name: 'הנדסת חומרים', category: 'engineering' },
  { id: 'environmental-engineering', name: 'הנדסת סביבה', category: 'engineering' },
  { id: 'biotechnology-engineering', name: 'הנדסת ביוטכנולוגיה', category: 'engineering' },
  { id: 'data-science', name: 'מדעי הנתונים', category: 'engineering' },
  { id: 'information-systems', name: 'מערכות מידע', category: 'engineering' },

  // Exact and natural sciences
  { id: 'mathematics', name: 'מתמטיקה', category: 'sciences' },
  { id: 'statistics', name: 'סטטיסטיקה', category: 'sciences' },
  { id: 'physics', name: 'פיזיקה', category: 'sciences' },
  { id: 'chemistry', name: 'כימיה', category: 'sciences' },
  { id: 'biology', name: 'ביולוגיה', category: 'sciences' },
  { id: 'bioinformatics', name: 'ביואינפורמטיקה', category: 'sciences' },
  { id: 'brain-sciences', name: 'מדעי המוח', category: 'sciences' },
  { id: 'earth-sciences', name: 'מדעי כדור הארץ', category: 'sciences' },
  { id: 'environmental-sciences', name: 'מדעי הסביבה', category: 'sciences' },
  { id: 'agriculture', name: 'חקלאות', category: 'sciences' },

  // Social sciences
  { id: 'psychology', name: 'פסיכולוגיה', category: 'social' },
  { id: 'behavioral-sciences', name: 'מדעי ההתנהגות', category: 'social' },
  { id: 'economics', name: 'כלכלה', category: 'social' },
  { id: 'sociology-anthropology', name: 'סוציולוגיה ואנתרופולוגיה', category: 'social' },
  { id: 'political-science', name: 'מדע המדינה', category: 'social' },
  { id: 'international-relations', name: 'יחסים בינלאומיים', category: 'social' },
  { id: 'social-work', name: 'עבודה סוציאלית', category: 'social' },
  { id: 'communication', name: 'תקשורת', category: 'social' },
  { id: 'criminology', name: 'קרימינולוגיה', category: 'social' },
  { id: 'geography', name: 'גאוגרפיה', category: 'social' },
  { id: 'public-policy', name: 'מדיניות ציבורית', category: 'social' },

  // Medicine and health
  { id: 'medicine', name: 'רפואה', category: 'health' },
  { id: 'dentistry', name: 'רפואת שיניים', category: 'health' },
  { id: 'nursing', name: 'סיעוד', category: 'health' },
  { id: 'pharmacy', name: 'רוקחות', category: 'health' },
  { id: 'physiotherapy', name: 'פיזיותרפיה', category: 'health' },
  { id: 'occupational-therapy', name: 'ריפוי בעיסוק', category: 'health' },
  { id: 'communication-disorders', name: 'הפרעות בתקשורת', category: 'health' },
  { id: 'nutrition', name: 'תזונה', category: 'health' },
  { id: 'optometry', name: 'אופטומטריה', category: 'health' },
  { id: 'emergency-medicine', name: 'רפואת חירום', category: 'health' },
  { id: 'public-health', name: 'בריאות הציבור', category: 'health' },
  { id: 'medical-laboratory', name: 'מדעי המעבדה הרפואית', category: 'health' },

  // Business and law
  { id: 'business-administration', name: 'מנהל עסקים', category: 'business' },
  { id: 'accounting', name: 'חשבונאות', category: 'business' },
  { id: 'law', name: 'משפטים', category: 'business' },
  { id: 'economics-management', name: 'כלכלה וניהול', category: 'business' },
  { id: 'finance', name: 'מימון ובנקאות', category: 'business' },
  { id: 'marketing', name: 'שיווק', category: 'business' },
  { id: 'human-resources', name: 'ניהול משאבי אנוש', category: 'business' },

  // Humanities, education and arts
  { id: 'education', name: 'חינוך', category: 'humanities' },
  { id: 'special-education', name: 'חינוך מיוחד', category: 'humanities' },
  { id: 'physical-education', name: 'חינוך גופני', category: 'humanities' },
  { id: 'history', name: 'היסטוריה', category: 'humanities' },
  { id: 'philosophy', name: 'פילוסופיה', category: 'humanities' },
  { id: 'literature', name: 'ספרות', category: 'humanities' },
  { id: 'linguistics', name: 'בלשנות', category: 'humanities' },
  { id: 'english', name: 'אנגלית', category: 'humanities' },
  { id: 'jewish-studies', name: 'מדעי היהדות', category: 'humanities' },
  { id: 'bible', name: 'תנ"ך', category: 'humanities' },
  { id: 'archaeology', name: 'ארכיאולוגיה', category: 'humanities' },
  { id: 'art-history', name: 'תולדות האמנות', category: 'humanities' },
  { id: 'architecture', name: 'אדריכלות', category: 'humanities' },
  { id: 'design', name: 'עיצוב', category: 'humanities' },
  { id: 'fine-arts', name: 'אמנות', category: 'humanities' },
  { id: 'music', name: 'מוזיקה', category: 'humanities' },
  { id: 'film', name: 'קולנוע וטלוויזיה', category: 'humanities' },
  { id: 'theater', name: 'תיאטרון', category: 'humanities' },
];

export function getFieldsByCategory(category: FieldCategory): FieldOfStudy[] {
  return FIELDS.filter((field) => field.category === category);
}

export function findField(id: string): FieldOfStudy | undefined {
  return FIELDS.find((field) => field.id === id);
}
