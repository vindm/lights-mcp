import { classNames } from '#/packages/ui';
import { getNumberFormatter } from '#/packages/ui/src/utils/format/getNumberFormatter';

const numeral = getNumberFormatter();

export const getActiveAdsLabel = (
  initialActiveAds: number,
  totalAds = initialActiveAds,
  rawValue = false
) => {
  let activeAds: number = initialActiveAds;

  const hideNumber = typeof initialActiveAds === 'string';

  if (hideNumber && (initialActiveAds === 'Inactive' || initialActiveAds === 'Paused')) {
    activeAds = 0;
    totalAds = 0;
  } else if (hideNumber && initialActiveAds === 'Active') {
    activeAds = 1;
    totalAds = 1;
  }

  const formattedActive = numeral(',.2~f')(activeAds);
  const formattedTotal = numeral(',.2~f')(totalAds);

  if (rawValue) {
    return `${formattedActive} active`;
  }

  const isInactive = activeAds === 0;
  const isAllActive = activeAds === totalAds;
  const isPaused = hideNumber && initialActiveAds === 'Paused';
  const isDisapproved = hideNumber && initialActiveAds === 'Disapproved';

  const label = isDisapproved
    ? 'Disapproved'
    : isPaused
      ? 'Paused'
      : isInactive
        ? (hideNumber && initialActiveAds) || 'Inactive'
        : hideNumber && activeAds === 1
          ? 'Active'
          : isAllActive
            ? `${formattedActive} active`
            : `${formattedActive}/${formattedTotal} active`;

  return (
    <div className='flex items-center gap-2 truncate max-w-full'>
      <div
        className={classNames('w-2 h-2 rounded-full bg-callout-300', {
          'bg-constructive-600': isAllActive,
          'bg-gray-400': isInactive || isDisapproved,
          'bg-callout-500': isPaused
        })}
      />
      <span className='truncate'>{label}</span>
    </div>
  );
};
