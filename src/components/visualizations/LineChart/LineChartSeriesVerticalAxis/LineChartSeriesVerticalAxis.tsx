import React, { forwardRef, memo, useContext, useEffect, useRef } from 'react';
import { AdBreakdownResult } from '#/packages/answer/types/AdBreakdownResult';
import { useModelAdsAccounts } from '#/packages/model/hooks/AdBreakdownModel/useModelAdsAccount';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { getGroupingLabel } from '#/packages/model-field/utils/getGroupingLabel';
import { ResizeHandler, classNames } from '#/packages/ui';
import { ChartAxisHeaderLabel } from '#/src/components/visualizations/Chart/ChartAxisHeaderLabel';
import { ChartContext } from '#/src/components/visualizations/Chart/ChartContext';
import { ChartProps } from '#/src/components/visualizations/Chart/types';
import { LineChartSeriesVerticalAxisTick } from '#/src/components/visualizations/LineChart/LineChartSeriesVerticalAxis/LineChartSeriesVerticalAxisTick';
import { ColorScale, buildDataAxisKey } from '#/src/components/visualizations/utils';
import verticalAxisStyles from './vertcal-axis.module.css';

export const LineChartSeriesVerticalAxis: React.FC<
  Pick<ChartProps, 'openData' | 'openMedia' | 'onExclude' | 'onExcludeOthers'> & {
    data: AdBreakdownResult['result'];
    keys: string[];
    left?: number;
    top?: number;
    width: number;
    height: number;
    breakdowns: Breakdown[] | null;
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
> = memo(
  forwardRef((props, ref) => {
    const {
      data,
      keys,
      width,
      height,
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
      onExcludeOthers,
      onHandlerMouseDown
    } = props;

    const { id, adsAccountIds, breakdowns, columns, disableToolTip } = useContext(ChartContext);

    const adsAccounts = useModelAdsAccounts(id, adsAccountIds);
    const { modelFieldsMap } = useModelFieldsByAdsAccountIds(adsAccountIds);

    const breakdownFields =
      modelFieldsMap &&
      breakdowns?.map(
        (breakdown) =>
          modelFieldsMap?.get(breakdown) ||
          columns.find((c) => c.propertyName === breakdown && c.customBreakdown)
      );

    const label = breakdownFields
      ?.map((breakdownField) =>
        getGroupingLabel(breakdownField, {
          customBreakdowns: columns.filter((c) => c.customBreakdown)
        })
      )
      .join(' | ');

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
        (datum) =>
          buildDataAxisKey(datum, breakdowns) === (groupId || infoGroupId || pictureGroupId)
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
    }, [focusedKey, disableToolTip, showPlaceholder]);

    return (
      <div
        ref={ref}
        className={classNames('bg-white h-full relative', focusedKey ? 'z-20' : 'z-40')}
        style={{ width, height }}
      >
        <div className={'flex flex-col shrink-0 h-full overflow-y-auto scrollbar pl-px'}>
          <ChartAxisHeaderLabel
            align={'side'}
            type={0}
            className={
              'bg-gradient-to-t from-transparent via-white to-white from-0% via-10% to-100% sticky z-20 top-0 right-0 py-4 pl-4 flex-grow-0 ml-0.5'
            }
          >
            {label}
          </ChartAxisHeaderLabel>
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
                breakdowns={breakdowns}
                showPlaceholder={showPlaceholder}
                includeThumbnail={includeThumbnail}
                colorScale={colorScale}
                countByBreakdown={countByBreakdown}
                focused={focusedKey === k}
                adsAccounts={adsAccounts}
                colorOpacity={!focusedKey || focusedKey === k ? 1 : 0.75}
                openData={openData}
                openMedia={openMedia}
                onExclude={onExclude}
                onExcludeOthers={onExcludeOthers}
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
