import { isValid, parse } from 'date-fns';

export const parseUserInputDate = (dateStr: string): Date | null => {
  const formats = [
    'dd/MM/yy',
    'dd MMM, yyyy',
    'd MMMM yyyy',
    'MM/dd/yyyy',
    'dd/MM/yyyy',
    'dd.MM.yyyy',
    'MM.dd.yyyy',
    'yyyy-MM-dd',
    'dd-MM-yyyy',
    'dd.MM.yy',
    'MM/dd/yy'
  ];

  for (const format of formats) {
    const parsedDate = parse(dateStr, format, new Date());
    if (isValid(parsedDate)) {
      return parsedDate;
    }
  }

  return null;
};
