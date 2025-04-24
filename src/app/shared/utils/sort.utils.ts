export interface SortResult<T> {
  sortedData: T[];
  newDirection: 'asc' | 'desc';
}

export function sortByColumn<T>(
  data: T[],
  column: keyof T,
  currentDirection: 'asc' | 'desc' | undefined
): SortResult<T> {
  const direction = currentDirection === 'asc' ? 'desc' : 'asc';

  const sortedData = [...data].sort((a, b) => {
    const aVal = a[column];
    const bVal = b[column];

    // Handle null/undefined safely
    if (aVal == null) return direction === 'asc' ? 1 : -1;
    if (bVal == null) return direction === 'asc' ? -1 : 1;

    // Convert date strings to Date objects if possible
    const aDate = new Date(aVal as any);
    const bDate = new Date(bVal as any);
    const isDate = !isNaN(aDate.getTime()) && !isNaN(bDate.getTime());

    if (isDate) {
      return direction === 'asc' ? aDate.getTime() - bDate.getTime() : bDate.getTime() - aDate.getTime();
    }

    // Numeric sort
    if (typeof aVal === 'number' && typeof bVal === 'number') {
      return direction === 'asc' ? aVal - bVal : bVal - aVal;
    }

    // Fallback to string sort
    return direction === 'asc'
      ? String(aVal).localeCompare(String(bVal))
      : String(bVal).localeCompare(String(aVal));
  });

  return { sortedData, newDirection: direction };
}
