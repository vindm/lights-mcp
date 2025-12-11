import { format } from 'date-fns';
import {
  Dispatch,
  Key,
  SetStateAction,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState
} from 'react';
import { AdBreakdownResult } from '#/packages/answer/types/AdBreakdownResult';
import { TimeBucket } from '#/packages/model/types/AdBreakdownModel';
import { FieldGoalDirection } from '#/packages/model-field';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { formatValueFull } from '#/packages/model-field/utils/format/formatValueFull';
import { formatValueShort } from '#/packages/model-field/utils/format/formatValueShort';
import { getMeasurementOptions } from '#/packages/model-field/utils/getMeasurementOptions';
import {
  DropdownLabel,
  MenuKey,
  Skeleton,
  Tooltip,
  classNames,
  formatDateRange,
  useImmediateItemState
} from '#/packages/ui';
import { ErrorMessage } from '#/src/components/ErrorMessage';
import { ChangeLabel } from '#/src/components/metrics/ChangeLabel';
import { MetricsDropdown } from '#/src/components/metrics/MetricsDropdown';
import { useReportModel } from '#/src/components/Report/Report';
import { LineChartGradient } from '#/src/components/visualizations/LineChart/LineChartGradient';

export const Insight: React.FC<{
  results?: AdBreakdownResult['result'];
  metric: string;
  setMetrics: Dispatch<SetStateAction<string[]>>;
  isLoading?: boolean;
  metrics?: string[];
  adsAccountIds?: string[];
  timeBucket?: TimeBucket;
  dateEnd?: string;
  convertToCurrency?: string;
}> = ({
  results,
  metric,
  setMetrics,
  metrics,
  isLoading,
  adsAccountIds,
  timeBucket,
  dateEnd,
  convertToCurrency
}) => {
  const model = useReportModel({
    id: undefined,
    block: {
      config: {
        selectedVisualization: 'LINE_STACKED',
        adsAccountIds
      },
      visualization: {
        columns: [
          {
            propertyName: 'dateStart',
            name: null,
            timeBucket,
            axisAssignment: 'X',
            fromTableColumns: true,
            aggregationType: null,
            customBreakdown: null
          }
        ]
      }
    },
    updateFunction: () => null
  });

  const { modelFields, modelFieldsMap } = useModelFieldsByAdsAccountIds(adsAccountIds);
  const insightContainerRef = useRef<HTMLDivElement>(null);
  const insightDataRef = useRef<HTMLDivElement>(null);

  const [reportWidth, setReportWidth] = useState(0);

  const [selectedMetric, setSelectedMetric] = useState(metric);

  const measurementOptions = useMemo(() => {
    return [...(getMeasurementOptions(modelFields) || [])].filter((option) => {
      const metricsFilter = metrics?.filter((it) => it !== selectedMetric);
      return !metricsFilter?.includes(option.value.toString());
    });
  }, [metrics, modelFields, selectedMetric]);

  const selectedOption = measurementOptions?.find((it) => it.value === selectedMetric);

  const handleMeasurementChange = useCallback(
    (menuKey?: MenuKey) => {
      setSelectedMetric(menuKey as string);
      setMetrics((preValue) => {
        const newValue = [...preValue];
        const previousIndex = newValue.findIndex((it) => it === metric);
        newValue[previousIndex] = menuKey as string;

        return newValue;
      });
    },
    [metric, setMetrics]
  );

  const [selectedKey, onAction] = useImmediateItemState<MenuKey>(
    selectedMetric,
    handleMeasurementChange
  );

  const data = results?.[results?.length - 1];
  const previousData = results?.[results?.length - 2];

  const dateStart = data?.dateStart;
  const value = data?.[selectedMetric];

  const comparingValueDate = previousData?.dateStart;
  const comparingValue = previousData?.[selectedMetric];

  const difference = (value - comparingValue) / comparingValue;
  const metricModelField = modelFieldsMap?.get(selectedMetric);

  useEffect(() => {
    const updateReportWidth = () => {
      if (insightContainerRef.current) {
        setReportWidth(insightContainerRef.current.offsetWidth - 2);
      }
    };

    window.addEventListener('resize', updateReportWidth);
    updateReportWidth();
    return () => {
      window.removeEventListener('resize', updateReportWidth);
    };
  }, []);

  const dateStartString = dateStart ? format(dateStart, 'MMM d, yyyy') : '';
  const comparingValueDateString = comparingValueDate
    ? format(comparingValueDate, 'MMM d, yyyy')
    : '';

  const tipContent =
    timeBucket !== TimeBucket.DAILY && dateEnd && dateStart
      ? formatDateRange(new Date(dateStart), new Date(dateEnd), {
          month: 'short',
          day: 'numeric'
        })
      : dateStartString;

  const compareTipContent = `Compared to ${
    timeBucket !== TimeBucket.DAILY && dateStart && comparingValueDate
      ? formatDateRange(new Date(comparingValueDate), new Date(dateStart), {
          month: 'short',
          day: 'numeric'
        })
      : comparingValueDateString
  }`;

  const isEmpty = !value && !isLoading;
  const shouldBePositive = metricModelField?.goalDirection === FieldGoalDirection.HIGHER;
  const displayValue = formatValueShort(value, {
    format: metricModelField?.renderFormat,
    currency: convertToCurrency
  });

  return (
    <div
      ref={insightContainerRef}
      className='flex flex-col border rounded gap-1 justify-between group'
    >
      <div
        ref={insightDataRef}
        className='flex flex-col gap-1 sm:px-4 sm:pr-2 px-2 pt-2 sm:pt-4 pb-0'
      >
        <Skeleton active={isLoading} width='30%' height='16px'>
          <div className='w-full'>
            {measurementOptions && selectedKey ? (
              <MetricsDropdown
                withSearch={measurementOptions.length > 10}
                withChevron
                color={'callout'}
                weight={'inline'}
                buttonClassName={classNames(
                  'font-normal p-1 -m-1 pr-2 pl-1.5 -ml-1.5 -mr-2 group-hover:[&_.toggle-icon]:opacity-100 [&_.toggle-icon]:opacity-0 [&_.toggle-icon-open]:!opacity-100 [&_.toggle-icon-open]:text-gray-400',
                  'text-gray-500'
                )}
                containerClassName={'w-full'}
                size={'xs'}
                selectionMode={'single'}
                selectedKeys={[selectedKey] as MenuKey[]}
                options={measurementOptions}
                label={<DropdownLabel label={selectedOption?.label || 'Select metric'} />}
                onAction={onAction as (key: Key | Key[]) => void}
              />
            ) : null}
          </div>
        </Skeleton>

        {isEmpty ? (
          <ErrorMessage title='No data' size='xs' className='pb-12 pt-10' />
        ) : (
          <Skeleton active={isLoading || !metricModelField} width='50%' height='40px'>
            <Tooltip
              title={formatValueFull(value, { format: metricModelField?.renderFormat })}
              content={tipContent}
              id={`${selectedMetric}-tooltip`}
            />

            <Tooltip content={compareTipContent} id={`${selectedMetric}-compared-to-tooltip`} />

            <div className='flex items-center gap-x-2 mt-1'>
              <h2
                data-tooltip-id={`${selectedMetric}-tooltip`}
                className='font-medium text-2xl w-fit'
              >
                {displayValue}
              </h2>
              {comparingValue ? (
                <div data-tooltip-id={`${selectedMetric}-compared-to-tooltip`}>
                  <ChangeLabel
                    diff={difference}
                    indicator={'icon'}
                    previousPeriodValue={comparingValue}
                    shouldBePositive={shouldBePositive}
                  />
                </div>
              ) : null}
            </div>
          </Skeleton>
        )}
      </div>

      {isEmpty ? null : (
        <div
          className={classNames('h-full w-full rounded-lg overflow-hidden flex items-end')}
          style={{ width: reportWidth }}
        >
          <LineChartGradient
            positive={
              difference === 0 || difference === Infinity
                ? undefined
                : (difference > 0 && shouldBePositive) || (difference < 0 && !shouldBePositive)
                  ? true
                  : false
            }
            width={reportWidth}
            height={60}
            size={'sm'}
            disableUI
            disableGuidelines
            stacked
            model={model}
            isDataLoading={isLoading}
            shouldUseInitialData={true}
            selectedColumns={[selectedKey as string]}
            data={{
              result:
                results?.map((it) => ({
                  ...it,
                  platform: 'ALL'
                })) || []
            }}
          />
        </div>
      )}
    </div>
  );
};
