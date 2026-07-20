// Centralises date conversion between the backend "YYYY-MM-DD" string
// and the JavaScript Date object used by ExpenseDate.js for display.

/**
 * fromApiDate("2024-03-15") => JavaScript Date object
 *
 * CRITICAL: append T00:00:00 before parsing. Without it, new Date("2024-03-15")
 * is parsed as UTC midnight, which in timezones west of UTC displays as the
 * previous day.
 */
export function fromApiDate(apiDateStr) {
  return new Date(apiDateStr + "T00:00:00");
}

/**
 * toApiDate("2024-03-15") => "2024-03-15"
 * HTML <input type="date"> value is already "YYYY-MM-DD", matching what the
 * backend expects. Passthrough — kept explicit for readability at call sites.
 */
export function toApiDate(htmlInputValue) {
  return htmlInputValue;
}

/**
 * dateToApiString(new Date()) => "2024-03-15"
 * Use when a Date object was constructed client-side and needs to be
 * serialized for a POST/PUT body.
 */
export function dateToApiString(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}
