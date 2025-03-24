import { CalendarDate, parseDate } from '@internationalized/date';
import { format } from 'date-fns';
import { useEffect, useState } from 'react';
import { TextInput } from '#/packages/ui';
import { parseUserInputDate } from '#/packages/ui/src/utils/date/parseUserInputDate';

const formatDate = (date?: string | Date) => {
  if (!date) {
    return undefined;
  }

  return {
    display: format(new Date(date.toString()), 'dd/MM/yy'),
    value: format(new Date(date.toString()), 'yyyy-MM-dd')
  };
};

export const DateRangeTextField: React.FC<{
  initValue?: string;
  label: string;
  setDate?: (date: CalendarDate) => void;
  disabled?: boolean;
}> = ({ initValue, label, setDate, ...rest }) => {
  const [value, setValue] = useState<string | { display: string; value: string } | undefined>(
    formatDate(initValue)?.display
  );

  useEffect(() => {
    setValue(formatDate(initValue)?.display);
  }, [initValue]);

  const onChange = (v: React.ChangeEvent<HTMLInputElement>) => {
    setValue(v.target.value);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      onBlur();
    }
  };

  const onBlur = () => {
    if (!value || value === formatDate(initValue)) {
      return;
    }

    const parsedDate = parseUserInputDate(value?.toString());

    if (!parsedDate) {
      return;
    }

    const formattedParsedDate = formatDate(parsedDate);

    if (!formattedParsedDate) {
      return;
    }

    setValue(formattedParsedDate.display);
    setDate?.(parseDate(formattedParsedDate.value));
  };

  return (
    <div className='flex items-center gap-2'>
      <span className='text-gray-750 text-xs font-medium'>{label}</span>
      <TextInput
        size={'small'}
        inputClassName={'text-xs'}
        placeholder={'Date'}
        value={value?.toString()}
        onChange={onChange}
        onBlur={onBlur}
        onKeyDown={onKeyDown}
        {...rest}
      />
    </div>
  );
};
