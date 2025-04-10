import { classNames } from '#/packages/ui';

export const MetricProgressBar = ({ value: _value }: { value: number }) => {
  if (!_value) {
    return null;
  }

  const value = Math.round(_value);

  if (isNaN(value)) {
    return <div className='w-20 h-[6px] rounded-full' />;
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
