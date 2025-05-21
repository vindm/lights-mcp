import { ViewColumnsIcon } from '@heroicons/react/24/outline';
import React from 'react';
import { ContentItem, ContentItemType } from '#/packages/content-item/types/ContentItem';
import { isReportContentItem } from '#/packages/content-item/utils/type';
import { ChartType } from '#/packages/model/types/ChartType';
import { classNames } from '#/packages/ui';
import { useCollectionItems } from '#/src/components/Collection/useCollectionItems';
import styles from '#/src/components/LatestBoards/styles.module.css';
import { useReportModel } from '#/src/components/Report/Report';
import { ReportPreview } from '#/src/components/Report/ReportPreview';

export const CollectionPreview: React.FC<
  Pick<ContentItem, 'id' | 'children' | 'specs'> & {
    className?: string;
    publicMode: boolean;
    publicChildren: string[];
  }
> = ({ id, specs, children, publicMode, publicChildren, className }) => {
  const { getItemData } = useCollectionItems({
    id,
    publicMode,
    publicChildren
  });

  const firstRowItems = specs?.rows[0].cells
    .map((cell) => getItemData(cell.id))
    .filter((item) => isReportContentItem(item))
    .slice(0, 3) as ContentItem[];

  const firstRowItemsFallback = children
    .map((childId) => getItemData(childId))
    .filter((item) => isReportContentItem(item))
    .slice(0, 3) as ContentItem[];

  const renderItems =
    firstRowItems && firstRowItems.length > 0 ? firstRowItems : firstRowItemsFallback;

  return (
    <div
      className={classNames(
        `flex w-full max-w-full items-stretch overflow-hidden py-2 justify-evenly min-h-[113.55px] `,
        styles.contentItem__preview,
        className,
        'bg-white'
      )}
    >
      {renderItems.length > 0 ? (
        renderItems?.map((item, i) =>
          item?.specs && item.type === ContentItemType.BREAKDOWN_REPORT ? (
            <div
              key={item.id}
              className={`relative flex bg-neutral-100 rounded`}
              style={{
                width: `calc((100% - 8px * ${renderItems.length + 1}) / ${renderItems.length})`
              }}
            >
              <div
                className={classNames(styles.contentItem__preview, 'flex w-full overflow-hidden')}
              >
                {item?.specs ? (
                  <CollectionPreviewReport height={96} item={item} publicMode={publicMode} />
                ) : (
                  <ViewColumnsIcon className={classNames('text-primary-200 h-8 m-auto')} />
                )}
              </div>

              {item.specs.config.selectedVisualization === ChartType.GALLERY ? (
                <div
                  className={
                    'absolute z-30 bottom-0 left-0 w-full h-1 shrink-0 from-neutral-100 via-neutral-100 to-transparent from-0% via-10% to-100% bg-gradient-to-t'
                  }
                />
              ) : null}
            </div>
          ) : null
        )
      ) : (
        <ViewColumnsIcon className={classNames('text-neutral-300 h-8 m-auto')} />
      )}
    </div>
  );
};

const CollectionPreviewReport = (props) => {
  const { item, height, publicMode } = props;
  const { specs } = item;

  const model = useReportModel({
    id: publicMode ? item.publicKey : item.id,
    report: { specs }
  });

  return (
    <ReportPreview
      id={item.id}
      model={model}
      height={height}
      publicMode={publicMode}
      selectedVisualization={specs.config?.selectedVisualization}
      collectionPreview={true}
    />
  );
};
