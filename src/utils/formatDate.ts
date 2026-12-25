import type { Language } from '@/constants';

const MONTHS_EN = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
] as const;

const MONTHS_HI = [
  'जन', 'फ़र', 'मार्च', 'अप्रै', 'मई', 'जून',
  'जुल', 'अग', 'सित', 'अक्टू', 'नव', 'दिस',
] as const;

/**
 * Formats an ISO date string (YYYY-MM-DD) safely without Hermes Intl inconsistencies.
 */
export function formatShortDate(isoDate: string, language: Language): string {
  const parts = isoDate.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) {
    return isoDate;
  }

  const [year, month, day] = parts;
  const monthNames = language === 'hi' ? MONTHS_HI : MONTHS_EN;
  const monthLabel = monthNames[month - 1];
  if (!monthLabel) {
    return isoDate;
  }

  return `${day} ${monthLabel} ${year}`;
}

export function getGreetingKey(): 'morning' | 'afternoon' | 'evening' {
  const hour = new Date().getHours();
  if (hour < 12) return 'morning';
  if (hour < 17) return 'afternoon';
  return 'evening';
}
