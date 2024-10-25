import { endOfMonth, format, startOfMonth, subMonths } from 'date-fns';

export const getPreviousMonthDateRange = () => {
  const previousMonthStart = startOfMonth(subMonths(new Date(), 1));
  const previousMonthEnd = endOfMonth(subMonths(new Date(), 1));

  return {
    since: format(previousMonthStart, 'yyyy-MM-dd'),
    until: format(previousMonthEnd, 'yyyy-MM-dd')
  };
};
