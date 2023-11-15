import { classNames } from '#/src/utils/classNames';

interface ProgressbarProps {
  percentage: number;
  className?: string;
}

export function Progressbar(props: ProgressbarProps) {
  const percentage = props.percentage;

  return (
    <div className={classNames('bg-neutral-2 rounded-full h-3', props.className)}>
      {percentage > 0 ? (
        <div
          className='h-full bg-primary-5 text-xs font-medium text-primary-1 text-center p-0.5 leading-none rounded-l-full'
          style={{ width: `${percentage}%`, minWidth: '8px' }}
        />
      ) : null}
    </div>
  );
}
