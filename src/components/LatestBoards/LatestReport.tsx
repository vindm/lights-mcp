import { ViewColumnsIcon } from '@heroicons/react/24/outline';
import React, { useMemo } from 'react';
import { useAnalytics } from '#/packages/analytics';
import { UNTITLED_REPORT } from '#/packages/content-item';
import { ContentItem, ContentItemType } from '#/packages/content-item/types/ContentItem';
import { classNames } from '#/packages/ui';
import { LatestContentListItem } from '#/src/components/LatestBoards/LatestContentListItem';
import styles from '#/src/components/LatestBoards/styles.module.css';
import { useReportModel } from '#/src/components/Report/Report';
import { ReportPreview } from '#/src/components/Report/ReportPreview';
import { useReportDescription } from '#/src/components/Report/useReportDescription';
import { VIEWS_DECL } from '#/src/components/visualizations/Chart/ChartSwitcher';
import { ChartType } from '#/src/types/ChartType';

export const LatestReport: React.FC<
  Pick<
    ContentItem,
    'id' | 'name' | 'description' | 'specs' | 'updatedAt' | 'createdAt' | 'blocked'
  > & {
    className: string;
  }
> = ({ name, description, id, updatedAt, createdAt, specs, blocked, className }) => {
  const selectedVisualization = specs?.config?.selectedVisualization;

  const analytics = useAnalytics();
  const model = useReportModel({
    id,
    report: useMemo(() => ({ specs }), [specs])
  });

  const Icon = selectedVisualization
    ? (VIEWS_DECL[selectedVisualization].Icon ?? ViewColumnsIcon)
    : ViewColumnsIcon;

  const finalDescription = useReportDescription({
    model,
    report: useMemo(() => ({ description }), [description]) as ContentItem
  });

  return (
    <LatestContentListItem
      key={id}
      id={id}
      name={name || UNTITLED_REPORT}
      description={finalDescription}
      updatedAt={updatedAt}
      createdAt={createdAt}
      to={`/report/${id}`}
      icon={Icon}
      className={className}
      onClick={() => {
        analytics.track('contentItem.navigate', {
          source: 'workspace-latest-activity',
          type: ContentItemType.BREAKDOWN_REPORT
        });
      }}
      blocked={blocked}
    >
      <div className={'flex-0 h-full w-full relative bg-neutral-50 rounded-t'}>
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
        <div
          className={
            'absolute z-30 top-0 left-0 rounded-t w-full h-1 shrink-0 from-neutral-50 via-neutral-50 to-transparent from-0% via-10% to-100% bg-gradient-to-b'
          }
        />
        {selectedVisualization === ChartType.GALLERY ? (
          <div
            className={
              'absolute z-30 bottom-0 left-0 w-full h-1 shrink-0 from-neutral-50 via-neutral-50 to-transparent from-0% via-10% to-100% bg-gradient-to-t'
            }
          />
        ) : null}
        <div
          className={
            'absolute z-30 left-0 top-0 rounded-tl h-full w-1 shrink-0 from-neutral-50 via-neutral-50 to-transparent from-0% via-10% to-100% bg-gradient-to-r'
          }
        />
        <div
          className={
            'absolute z-30 right-0 top-0 rounded-tr h-full w-1 shrink-0 from-neutral-50 via-neutral-50 to-transparent from-0% via-10% to-100% bg-gradient-to-l'
          }
        />
      </div>
    </LatestContentListItem>
  );
};
