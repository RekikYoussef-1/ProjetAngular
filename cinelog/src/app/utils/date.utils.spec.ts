import { isOverdueDate } from './date.utils';

function localDateString(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

describe('isOverdueDate', () => {
  it('treats a date-only value from yesterday as overdue', () => {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);

    expect(isOverdueDate(localDateString(yesterday))).toBeTrue();
  });

  it('does not treat today as overdue or flag completed items', () => {
    const today = localDateString(new Date());

    expect(isOverdueDate(today)).toBeFalse();
    expect(isOverdueDate('2000-01-01', true)).toBeFalse();
  });
});
