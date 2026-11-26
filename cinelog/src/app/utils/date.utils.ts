/**
 * Checks whether an item with an optional ISO date string (YYYY-MM-DD)
 * is overdue relative to today's local midnight.
 *
 * Parses date-only strings in local time to avoid UTC-offset off-by-one errors.
 */
export function isOverdueDate(dueDate?: string | null, done = false): boolean {
  if (done || !dueDate) return false;

  const due = dueDate.includes('T')
    ? new Date(dueDate)
    : new Date(`${dueDate}T00:00:00`);

  if (Number.isNaN(due.getTime())) return false;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return due < today;
}

