import { classNames } from '#/packages/ui';
import { getNumberFormatter } from '#/packages/ui/src/utils/format/getNumberFormatter';

const numeral = getNumberFormatter();

export const getActiveAdsLabel = (activeAds: number, totalAds = activeAds, rawValue = false) => {
  const formattedActive = numeral(',.2~f')(activeAds);
  const formattedTotal = numeral(',.2~f')(totalAds);

  if (rawValue) {
    return `${formattedActive} active`;
  }

  const isInactive = activeAds === 0;
  const isAllActive = activeAds === totalAds;

  const label = isInactive
    ? 'Inactive'
    : isAllActive
      ? `${formattedActive} active`
      : `${formattedActive}/${formattedTotal} active`;

  return (
    <div className='flex items-center gap-2 truncate max-w-full'>
      <div
        className={classNames('w-2 h-2 rounded-full bg-callout-300', {
          'bg-constructive-600': isAllActive,
          'bg-gray-400': isInactive
        })}
      />
      <span className='truncate'>{label}</span>
    </div>
  );
};
