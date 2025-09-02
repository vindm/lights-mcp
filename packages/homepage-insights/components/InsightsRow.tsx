import { useCallback, useMemo, useState } from 'react';
import { Platform } from '#/packages/ads-account/constants/Platform';
import { TimeBucket } from '#/packages/model/types/AdBreakdownModel';
import { TIME_RANGE_TYPE } from '#/packages/model/types/TimeRangeType';
import { useSubscription } from '#/packages/subscription/hooks/useSubscription';
import { Dropdown } from '#/packages/ui';
import EditIcon from '#/packages/ui/src/icons/EditIcon';
import { useAnswerQuery } from '#/packages/workspace/queries/useAnswerQuery';
import { PageSection } from '#/src/components/Page/PageSection';
import { useWorkspace } from '#/src/libs/session/workspace/useWorkspace';
import { createPeriod } from '#/src/utils/date/createPeriod';
import { Insight } from './Insight';
import { InsightsEdit } from './InsightsEdit';
import { useWorkspaceWidgetsMutation } from '../queries/useWorkspaceWidgetsMutation';
import { useWorkspaceWidgetsQuery } from '../queries/useWorkspaceWidgetsQuery';
import { WorkspaceWidget } from '../types/WorkspaceWidget';

const DEFAULT_METRICS = ['cpm', 'spend', 'impressions', 'roas'];

const getDefaultWidget = (workspace: any, subscription: any): Omit<WorkspaceWidget, 'id'> => {
  const adsAccount = workspace?.adsAccount;

  return {
    workspaceId: workspace?.id || '',
    name: 'Key metrics',
    widgets: DEFAULT_METRICS,
    adAccountIds: subscription?.flags.multiAccount
      ? adsAccount
          ?.filter((acc: any) => acc.type !== Platform.GOOGLE_ADS)
          .map((acc: any) => acc.id) || []
      : [adsAccount?.[0]?.id || ''],
    timeBucket: TimeBucket.DAILY,
    timeRangeType: TIME_RANGE_TYPE.LAST_7_DAYS,
    periodSpec: createPeriod(null, TIME_RANGE_TYPE.LAST_7_DAYS) || undefined,
    customLast: undefined,
    customSince: undefined
  };
};

export const InsightsRow: React.FC = () => {
  const [workspace] = useWorkspace();
  const { subscription } = useSubscription();

  const insightsDisabled = workspace?.adsAccount.every((acc) => acc.lastSync === null);

  const { data: widgets = [], isLoading: isLoadingWidgets } = useWorkspaceWidgetsQuery(
    workspace?.id
  );
  const { mutate } = useWorkspaceWidgetsMutation(workspace?.id);

  const updateWidgets = useCallback(
    (updates: WorkspaceWidget) => {
      mutate({
        ...updates,
        periodSpec: {
          start: updates.periodSpec?.start?.toString() || '',
          end: updates.periodSpec?.end?.toString() || ''
        }
      });
    },
    [mutate]
  );

  const currentWidget = useMemo(() => {
    if (widgets.length > 0 && !isLoadingWidgets) {
      return widgets[0];
    }

    if (!isLoadingWidgets && widgets.length === 0) {
      return getDefaultWidget(workspace, subscription);
    }

    return {
      widgets: DEFAULT_METRICS
    };
  }, [widgets, workspace, subscription, isLoadingWidgets]);

  const { data, isLoading } = useAnswerQuery({
    adsAccountIds: currentWidget?.adAccountIds,
    timeRangeType: currentWidget?.timeRangeType,
    timeBucket: currentWidget?.timeBucket,
    period:
      currentWidget?.periodSpec?.start && currentWidget?.periodSpec?.end
        ? {
            start: currentWidget?.periodSpec?.start?.toString() || '',
            end: currentWidget?.periodSpec?.end?.toString() || ''
          }
        : null,
    customLast: currentWidget?.customLast,
    customSince: currentWidget?.customSince?.start || null,
    metrics: currentWidget?.widgets,
    sort: [
      {
        propertyName: 'dateStart',
        direction: 'ASC'
      }
    ]
  });

  const filteredData = useMemo(() => {
    return currentWidget?.timeBucket !== TimeBucket.DAILY
      ? data?.result?.slice(0, -1)
      : data?.result;
  }, [data, currentWidget]);

  const [isOpen, setIsOpen] = useState(false);

  const updateMetrics = useCallback(
    (newMetrics: string[] | ((prev: string[]) => string[])) => {
      const metrics =
        typeof newMetrics === 'function' ? newMetrics(currentWidget?.widgets) : newMetrics;
      updateWidgets({
        ...currentWidget,
        widgets: metrics || []
      });
    },
    [currentWidget, updateWidgets]
  );

  const updateWidgetConfig = useCallback(
    (updates: Partial<Omit<WorkspaceWidget, 'id'>>) => {
      updateWidgets({
        ...currentWidget,
        ...updates
      });
    },
    [currentWidget, updateWidgets]
  );

  const currentCurrency = workspace?.adsAccount.find(
    (acc) => acc.id === currentWidget?.adAccountIds?.[0]
  )?.currency;

  if (insightsDisabled) {
    return null;
  }

  return (
    <PageSection
      title={
        <div className='flex gap-2 items-center justify-between w-full'>
          <span className='block leading-4'>Key metrics</span>
        </div>
      }
      containerClassName={'flex-col xs:flex-row items-start xs:items-center gap-2'}
      className='gap-y-2'
      actions={
        <Dropdown
          placement={'bottom right'}
          crossOffset={8}
          buttonProps={{ weight: 'outline', color: 'white', className: 'border-none' }}
          icon={EditIcon}
          open={isOpen}
          onOpenChange={setIsOpen}
        >
          <InsightsEdit
            currentWidget={currentWidget}
            onApply={updateWidgetConfig}
            onClose={() => setIsOpen(false)}
          />
        </Dropdown>
      }
    >
      <div className='flex flex-row gap-x-2 relative w-full'>
        <div className='grid grid-cols-1 sm:grid-cols-4 gap-4 w-full'>
          {currentWidget?.widgets?.map((metric) => (
            <Insight
              key={metric}
              results={filteredData}
              metric={metric}
              setMetrics={updateMetrics}
              metrics={currentWidget.widgets}
              isLoading={
                isLoading || !currentWidget.adAccountIds?.length || !currentWidget.widgets?.length
              }
              adsAccountIds={currentWidget.adAccountIds}
              timeBucket={currentWidget.timeBucket}
              dateEnd={currentWidget.periodSpec?.end}
              currency={currentCurrency}
            />
          ))}
        </div>
      </div>
    </PageSection>
  );
};
