import { differenceInMonths, differenceInWeeks, parseISO } from 'date-fns';

export const getPeriodDifference = (currentSyncDate?: string, initialEndDate?: string) => {
  if (!currentSyncDate || !initialEndDate) return;

  const startDate = parseISO(currentSyncDate);
  const endDate = parseISO(initialEndDate);

  const monthsDifference = differenceInMonths(endDate, startDate);
  const weeksDifference = differenceInWeeks(endDate, startDate);

  return { monthsDifference, weeksDifference };
};
