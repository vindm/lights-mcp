import React, { useCallback } from 'react';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { AdBreakdownResult } from '#/packages/answer/types/AdBreakdownResult';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { normalizeBreakdownTitle } from '#/packages/model-field/utils/normalizeBreakdownTitle';
import { classNames } from '#/packages/ui';
import { useReportItemActions } from '#/src/components/Report/useReportItemActions';
import { ChartSeriesSnippet } from '#/src/components/visualizations/Chart/ChartSeriesSnippet';
import { ColorScale, buildDataAxisKey } from '#/src/components/visualizations/utils';

export const LineChartSeriesVerticalAxisTick: React.FC<{
  data: AdBreakdownResult['result'];
  dataKey: string;
  adsAccounts?: AdsAccount[];
  colorScale: ColorScale;
  showPlaceholder: boolean;
  breakdowns: Breakdown[] | null;
  countByBreakdown?: Map<string, number>;
  includeThumbnail: boolean;
  colorOpacity?: number;
  focused?: boolean;
  className?: string;
  openMedia;
  openData;
  onExclude;
  onExcludeOthers;
}> = React.memo((props) => {
  const {
    data,
    dataKey,
    colorScale,
    showPlaceholder,
    breakdowns,
    adsAccounts,
    countByBreakdown,
    includeThumbnail,
    colorOpacity = 1,
    focused,
    openMedia,
    openData,
    onExclude,
    onExcludeOthers,
    className
  } = props;

  const firstValue = breakdowns && data.find((d) => buildDataAxisKey(d, breakdowns) === dataKey);
  const color = colorScale(dataKey);

  const {
    items: actions,
    isOpen: isActionsOpen,
    setIsOpen: setIsActionsOpen
  } = useReportItemActions({
    item: firstValue,
    openMedia,
    openData,
    onExclude: useCallback(
      () => onExclude(breakdowns, firstValue),
      [onExclude, breakdowns, firstValue]
    ),
    onExcludeOthers: useCallback(
      () => onExcludeOthers(breakdowns, firstValue),
      [onExcludeOthers, breakdowns, firstValue]
    )
  });

  return (
    <ChartSeriesSnippet
      data-group-id={dataKey}
      className={classNames(
        'p-1 transition-bg -mt-px border-b border-gray-50 [&:last-child]:border-0',
        className
      )}
      truncate
      color={color}
      colorOpacity={colorOpacity}
      focused={focused}
      breakdowns={breakdowns}
      label={normalizeBreakdownTitle({
        keys: breakdowns as string[],
        data: firstValue,
        adsAccounts
      })}
      countAdId={
        countByBreakdown?.get(buildDataAxisKey(firstValue, breakdowns)) || firstValue?.countAdId
      }
      thumbnailUrl={firstValue?.thumbnailUrl}
      includeThumbnail={includeThumbnail}
      showPlaceholder={showPlaceholder}
      actions={actions}
      isActionsOpen={isActionsOpen}
      setIsActionsOpen={setIsActionsOpen}
    />
  );
});
