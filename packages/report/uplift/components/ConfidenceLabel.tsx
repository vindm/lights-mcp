import { classNames, firstLetterUp } from '#/packages/ui';

export const ConfidenceLabel = ({ conf }: { conf: string }) => {
  const confLabel = conf.replace('_CONFIDENCE', '').toLowerCase();

  return (
    <div className='flex items-center gap-x-2 text-sm'>
      <div className='w-4 h-4 flex items-end justify-between p-[1.5px]'>
        <div
          className={classNames(
            'w-[3px] h-[6px] rounded-[4px] bg-neutral-100',
            confLabel === 'high' && 'bg-constructive-600',
            confLabel === 'medium' && 'bg-callout-300',
            confLabel === 'low' && 'bg-destructive-600'
          )}
        ></div>
        <div
          className={classNames(
            'w-[3px] h-[9px] rounded-[4px] bg-neutral-100',
            confLabel === 'high' && 'bg-constructive-600',
            confLabel === 'medium' && 'bg-callout-300'
          )}
        ></div>
        <div
          className={classNames(
            'w-[3px] h-[12px] rounded-[4px] bg-neutral-100',
            confLabel === 'high' && 'bg-constructive-600'
          )}
        ></div>
      </div>
      {firstLetterUp(confLabel)}
    </div>
  );
};
