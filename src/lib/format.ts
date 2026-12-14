const shortDate = new Intl.DateTimeFormat('en', { year: 'numeric', month: 'short', day: 'numeric' });
const longDate = new Intl.DateTimeFormat('en', { year: 'numeric', month: 'long', day: 'numeric' });

/** "Dec 14, 2026" — for lists. */
export const formatShortDate = (date: Date) => shortDate.format(date);

/** "December 14, 2026" — for a post header. */
export const formatLongDate = (date: Date) => longDate.format(date);
