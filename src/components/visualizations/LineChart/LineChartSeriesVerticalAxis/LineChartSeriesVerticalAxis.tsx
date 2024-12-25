import React, { useCallback, useContext, useEffect, useRef } from 'react';
import { toast } from 'react-toastify';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { ModelField } from '#/packages/model-field/types/ModelField';
import { getGroupingLabel } from '#/packages/model-field/utils/getGroupingLabel';
import { ResizeHandler, classNames, useWhyDidYouUpdate } from '#/packages/ui';
import { useReportItemActions } from '#/src/components/Report/useReportItemActions';
import { ChartAxisHeaderLabel } from '#/src/components/visualizations/Chart/ChartAxisHeaderLabel';
import { ChartContext } from '#/src/components/visualizations/Chart/ChartContext';
import { ChartSeriesSnippet } from '#/src/components/visualizations/Chart/ChartSeriesSnippet';
import { ChartProps } from '#/src/components/visualizations/Chart/types';
import { ColorScale } from '#/src/components/visualizations/utils';
import { AdBreakdownResult } from '#/src/types/AdBreakdownResult';
import verticalAxisStyles from './vertcal-axis.module.css';

export const LineChartSeriesVerticalAxis: React.FC<
  Pick<ChartProps, 'openData' | 'openMedia' | 'onExclude'> & {
    data: AdBreakdownResult['result'];
    keys: string[];
    left?: number;
    top?: number;
    width: number;
    height: number;
    breakdown: Breakdown | null;
    showPlaceholder: boolean;
    includeThumbnail: boolean;
    countByBreakdown?: Map<string, number>;
    isResizing: boolean;
    colorScale: ColorScale;
    xBandwidth: number;
    focusedKey: string | null;
    setFocusedKey(focusedKey?: string | null): void;
    onHandlerMouseDown(e: React.SyntheticEvent): void;
  }
> = React.memo(
  React.forwardRef((props, ref) => {
    const {
      data,
      keys,
      top = 0,
      width,
      height,
      breakdown,
      includeThumbnail,
      showPlaceholder,
      countByBreakdown,
      colorScale,
      focusedKey,
      setFocusedKey,
      isResizing,
      openData,
      openMedia,
      onExclude,
      onHandlerMouseDown
    } = props;

    const { adsAccountIds, disableToolTip } = useContext(ChartContext);
    const { modelFieldsMap } = useModelFieldsByAdsAccountIds(adsAccountIds);

    const breakdownField = breakdown && modelFieldsMap?.get(breakdown);
    const label = breakdownField && getGroupingLabel(breakdownField);

    const contentRef = useRef<HTMLDivElement>(null);

    const handlePointerMove = (e) => {
      const groupId = e.target.closest('[data-group-id]')?.dataset.groupId;
      setFocusedKey(groupId || null);
    };

    const handleClick = (e) => {
      const groupId = e.target.closest('[data-group-id]')?.dataset.groupId;
      const infoGroupId = e.target.closest('[data-info-group-id]')?.dataset.infoGroupId;
      const pictureGroupId = e.target.closest('[data-picture-group-id]')?.dataset.pictureGroupId;

      const datum = data.find(
        (datum) => datum[breakdown] === (groupId || infoGroupId || pictureGroupId)
      );

      if (!datum) {
        return;
      }

      const method = pictureGroupId ? openMedia : openData;

      method?.(datum);
    };

    useEffect(() => {
      if (focusedKey && !disableToolTip && !showPlaceholder) {
        const elements = contentRef.current?.querySelectorAll('[data-group-id]');
        elements?.forEach((element) => {
          if (element.getAttribute('data-group-id') === focusedKey) {
            element.scrollIntoView({
              block: 'nearest',
              inline: 'nearest',
              behavior: 'smooth'
            });
          }
        });
      }
    }, [focusedKey]);

    return (
      <div
        ref={ref}
        className={classNames('bg-white h-full relative', focusedKey ? 'z-20' : 'z-40')}
        style={{ width, height }}
      >
        <div className={'flex flex-col shrink-0 h-full overflow-y-auto scrollbar pl-px'}>
          <ChartAxisHeaderLabel
            top={top}
            label={label}
            align={'side'}
            type={0}
            className={
              'bg-gradient-to-t from-transparent via-white to-white from-0% via-10% to-100% sticky z-20 top-0 right-0 py-4 pl-4 flex-grow-0 ml-0.5'
            }
          />
          <div
            ref={contentRef}
            className={'flex flex-col flex-1 shrink-0 px-2.5'}
            onPointerMove={showPlaceholder || disableToolTip ? undefined : handlePointerMove}
            onPointerOut={() => setFocusedKey(null)}
            onClick={showPlaceholder || disableToolTip ? undefined : handleClick}
          >
            {keys.map((k) => (
              <LineChartSeriesVerticalAxisTick
                key={k}
                dataKey={k}
                data={data}
                breakdown={breakdown}
                breakdownField={breakdownField}
                showPlaceholder={showPlaceholder}
                includeThumbnail={includeThumbnail}
                colorScale={colorScale}
                countByBreakdown={countByBreakdown}
                focused={focusedKey === k}
                colorOpacity={!focusedKey || focusedKey === k ? 1 : 0.75}
                openData={openData}
                openMedia={openMedia}
                onExclude={onExclude}
                className={classNames(
                  focusedKey === k ? 'bg-gray-100 rounded' : 'hover:bg-gray-100 hover:rounded',
                  openData ? 'cursor-pointer' : ''
                )}
              />
            ))}
          </div>
          <div
            className={
              'sticky h-2 bg-gradient-to-b from-transparent via-white to-white z-20 bottom-0 ml-0.5 shrink-0'
            }
          />
        </div>
        <ResizeHandler
          isResizing={isResizing}
          className={verticalAxisStyles.lineChartVerticalAxis__resizer}
          orientation={'horizontal'}
          onPointerDown={onHandlerMouseDown}
        />
      </div>
    );
  })
);

export const LineChartSeriesVerticalAxisTick: React.FC<{
  data: AdBreakdownResult['result'];
  dataKey: string;
  colorScale: ColorScale;
  showPlaceholder: boolean;
  breakdown: Breakdown | null;
  countByBreakdown?: Map<string, number>;
  breakdownField?: ModelField | null;
  includeThumbnail: boolean;
  colorOpacity?: number;
  focused?: boolean;
  className?: string;
}> = React.memo((props) => {
  const {
    data,
    dataKey,
    colorScale,
    showPlaceholder,
    breakdown,
    countByBreakdown,
    breakdownField,
    includeThumbnail,
    colorOpacity = 1,
    focused,
    openMedia,
    openData,
    onExclude,
    className
  } = props;

  const firstValue = breakdown && data.find((d) => d[breakdown] === dataKey);
  const color = colorScale(dataKey);

  const {
    items: actions,
    isOpen: isActionsOpen,
    setIsOpen: setIsActionsOpen
  } = useReportItemActions({
    item: firstValue,
    openMedia,
    openData,
    onExclude: useCallback(() => onExclude(breakdown, dataKey), [onExclude, breakdown, dataKey])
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
      breakdownField={breakdownField}
      label={dataKey}
      countAdId={countByBreakdown?.get(firstValue?.[breakdown]) || firstValue?.countAdId}
      thumbnailUrl={firstValue?.thumbnailUrl}
      includeThumbnail={includeThumbnail}
      showPlaceholder={showPlaceholder}
      actions={actions}
      isActionsOpen={isActionsOpen}
      setIsActionsOpen={setIsActionsOpen}
    />
  );
});
