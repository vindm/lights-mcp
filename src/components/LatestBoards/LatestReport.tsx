import { ViewColumnsIcon } from '@heroicons/react/24/outline';
import React, { useMemo } from 'react';
import { useAnalytics } from '#/packages/analytics';
import { UNTITLED_REPORT } from '#/packages/content-item';
import { ContentItem, ContentItemType } from '#/packages/content-item/types/ContentItem';
import { AdBreakdownSpecs } from '#/packages/model/types/AdBreakdownModel';
import { ChartType } from '#/packages/model/types/ChartType';
import { CategorizationReportPreview } from '#/packages/report/categorization/components/CategorizationReportPreview';
import { classNames } from '#/packages/ui';
import { LatestContentListItem } from '#/src/components/LatestBoards/LatestContentListItem';
import styles from '#/src/components/LatestBoards/styles.module.css';
import { useReportModel } from '#/src/components/Report/Report';
import { ReportPreview } from '#/src/components/Report/ReportPreview';
import { useReportDescription } from '#/src/components/Report/useReportDescription';
import { VIEWS_DECL } from '#/src/components/visualizations/Chart/ChartSwitcher';

export const LatestReport: React.FC<
  Pick<
    ContentItem,
    'id' | 'name' | 'description' | 'specs' | 'updatedAt' | 'createdAt' | 'blocked' | 'type'
  > & {
    className: string;
  }
> = ({ name, description, id, updatedAt, createdAt, specs, blocked, className, type }) => {
  const selectedVisualization = (specs as AdBreakdownSpecs)?.config?.selectedVisualization;

  const analytics = useAnalytics();
  const model = useReportModel({
    id,
    report: useMemo(() => ({ specs }), [specs]),
    reportType: type
  });

  const Icon = selectedVisualization
    ? (VIEWS_DECL[selectedVisualization as ChartType].Icon ?? ViewColumnsIcon)
    : ViewColumnsIcon;

  const finalDescription = useReportDescription({
    model,
    report: useMemo(() => ({ description }), [description]) as ContentItem
  });

  return (
    <LatestContentListItem
      key={id}
      id={id}
      name={name?.trim() || UNTITLED_REPORT}
      description={finalDescription}
      updatedAt={updatedAt}
      createdAt={createdAt}
      to={`/report/${id}`}
      icon={Icon}
      className={className}
      onClick={() => {
        analytics.track('contentItem.navigate', {
          source: 'workspace-latest-activity',
          type
        });
      }}
      blocked={blocked}
      type={type}
    >
      {type === ContentItemType.CATEGORIZATION_REPORT ? (
        <CategorizationReportPreview model={model} />
      ) : (
        <div className={'flex-0 h-full w-full relative bg-neutral-100 rounded-t'}>
          <div
            className={classNames(
              styles.contentItem__preview,
              styles[`contentItem__preview_chart_${selectedVisualization}`]
            )}
          >
            <ReportPreview
              size={'xs'}
              id={id}
              model={model}
              selectedVisualization={selectedVisualization}
            />
          </div>
          {selectedVisualization === ChartType.GALLERY ? (
            <div
              className={
                'absolute z-30 bottom-0 left-0 w-full h-1 shrink-0 from-neutral-100 via-neutral-100 to-transparent from-0% via-10% to-100% bg-gradient-to-t'
              }
            />
          ) : null}
        </div>
      )}
    </LatestContentListItem>
  );
};
