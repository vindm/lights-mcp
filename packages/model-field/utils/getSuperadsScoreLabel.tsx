import { classNames } from '#/packages/ui';

export const getSuperadsScoreLabel = (
  _value: string | number | null | undefined,
  rawValue = false
) => {
  if (!_value) {
    return 'None';
  }

  const value = Math.round(Number(_value));

  if (rawValue) {
    return value;
  }

  if (isNaN(value)) {
    return 'None';
  }

  const redZone = value < 20;
  const yellowZone = value >= 20 && value < 50;
  const lightGreenZone = value >= 50 && value < 75;
  const darkGreenZone = value >= 75;

  return (
    <div className='flex items-center gap-x-1'>
      <div className='w-[52px] h-[6px] bg-neutral-100 rounded-full'>
        <div
          className={classNames('h-full rounded-full', {
            'bg-destructive-600': redZone,
            'bg-callout-300': yellowZone,
            'bg-constructive-500': lightGreenZone,
            'bg-constructive-600': darkGreenZone
          })}
          style={{ width: `${value}%` }}
        ></div>
      </div>
      <div className='w-6 text-right text-nowrap'>
        <span className='font-semibold'>{value}</span>
      </div>
    </div>
  );
};
