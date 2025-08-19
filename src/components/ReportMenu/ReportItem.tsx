import { ChevronRightIcon, LockClosedIcon } from '@heroicons/react/20/solid';
import React, { useContext, useState } from 'react';
import { GridListItem } from 'react-aria-components';
import { contentItemName, isCategorizationReportContentItem } from '#/packages/content-item';
import { ContentItem } from '#/packages/content-item/types/ContentItem';
import { ChartType } from '#/packages/model/types/ChartType';
import { Button, Spinner, classNames } from '#/packages/ui';
import { TabsIcon } from '#/packages/ui/src/icons/TabsIcon';
import { useOpenFolder } from './hooks/useOpenFolder';
import { useScrollToContentItem } from './hooks/useScrollToContentItem';
import { ReportMenuDropdown } from './ReportMenuDropdown';
import { ReportMenuDropdownCreateIn } from './ReportMenuDropdownCreateIn';
import styles from './styles.module.css';
import { NavButton } from '../NavButton';
import { LayoutContext } from '../Page/PageLayout/PageLayout';
import { VIEWS_DECL } from '../visualizations/Chart/ChartSwitcher';

export const ReportItem: React.FC<
  ContentItem & {
    selectedVisualization: ContentItem['specs']['config']['selectedVisualization'];
    hideChild: boolean;
    marginLeft: number;
    open: boolean;
    minHeightFolderBackground?: number;
  }
> = ({
  id,
  isFolder,
  temp,
  type,
  selectedVisualization,
  name,
  children,
  hideChild,
  marginLeft,
  open,
  minHeightFolderBackground,
  blocked,
  ...rest
}) => {
  const value = contentItemName({ name, isFolder, type });
  const isCategorizationReport = isCategorizationReportContentItem({ type });
  const url = `/${isFolder ? `board` : `report`}/${id}`;
  const { isActive, gridListItemRef } = useScrollToContentItem({ id });
  const { setSidebarOpen } = useContext(LayoutContext) || {};
  const { openFolder } = useOpenFolder();
  const [dropOpened, setDropOpened] = useState(false);
  const [createDropOpened, setCreateDropOpened] = useState(false);

  const icon = temp ? (
    <Spinner size={'xsmall'} className={'mx-0.5'} />
  ) : isFolder ? (
    ChevronRightIcon
  ) : isCategorizationReport ? (
    TabsIcon
  ) : selectedVisualization ? (
    VIEWS_DECL[selectedVisualization].Icon
  ) : (
    VIEWS_DECL[ChartType.BAR].Icon
  );
  const dropBackgroundHeight = minHeightFolderBackground
    ? 36 * minHeightFolderBackground - 4
    : undefined;

  if (hideChild) {
    return null;
  }

  return (
    <GridListItem
      id={id}
      className={classNames(styles.listBoxItem, 'relative my-1')}
      textValue={value}
      {...rest}
      ref={gridListItemRef}
    >
      <div className={'group relative flex'} style={{ marginLeft }}>
        {dropBackgroundHeight && (
          <div
            className='absolute w-full bg-secondary-600/20 rounded'
            style={{
              height: dropBackgroundHeight
            }}
          />
        )}

        <Button
          component={'div'}
          size={'sm'}
          weight={'inline'}
          color={'neutral'}
          noBorder
          isActive={isActive}
          className={classNames(
            'text-left text-sm truncate flex flex-1 pl-1.5 pr-16 sm:pr-0 py-1.5 font-normal text-black',
            !isActive && 'hover:bg-black/5',
            dropOpened || createDropOpened ? 'pr-14 sm:pr-7' : '',
            (dropOpened || createDropOpened) && isFolder ? 'pr-14 sm:pr-14' : '',
            isFolder ? 'sm:group-hover:pr-14' : 'sm:group-hover:pr-7',
            (Boolean(minHeightFolderBackground) && isFolder) || temp ? 'opacity-50' : ''
          )}
        >
          <div className='flex w-full gap-2 h-full'>
            <Button
              size={'sm'}
              color={'neutral'}
              weight={'ghost'}
              className={classNames('p-0.5 relative z-10', isFolder && 'hover:bg-black/10')}
              flex
              noBorder
              style={{ pointerEvents: isFolder ? 'auto' : 'none' }}
              icon={icon}
              iconProps={{ className: classNames(open ? 'rotate-90' : '') }}
              data-testid={isFolder ? `expand-board-button` : undefined}
              onClick={
                isFolder
                  ? () => {
                      openFolder(id);
                    }
                  : undefined
              }
            />

            <div className='w-full flex items-center truncate'>
              <div className={'opacity-0 absolute pointer-events-none'}>
                <Button size={'xs'} slot='drag' onClick={(e) => e.stopPropagation()} />
              </div>

              <NavButton
                className='p-0 border-none'
                to={url}
                onClick={() => setSidebarOpen?.(false)}
              >
                <span className='absolute inset-0'></span>
              </NavButton>

              <span className='truncate'>{value}</span>

              {blocked && (
                <LockClosedIcon className='inline min-w-3 w-3 min-h-3 h-3 -mt-0.5 ml-1.5 text-black/45' />
              )}
            </div>

            <div className='flex ml-auto pr-1 absolute right-0 gap-0.5'>
              <ReportMenuDropdown
                isFolder={isFolder}
                id={id}
                name={name}
                dropOpened={dropOpened}
                setDropOpened={setDropOpened}
              />

              {isFolder && (
                <ReportMenuDropdownCreateIn
                  id={id}
                  dropOpened={createDropOpened}
                  setDropOpened={setCreateDropOpened}
                />
              )}
            </div>
          </div>
        </Button>
      </div>

      {open && isFolder && children?.length === 0 ? (
        <span
          className='text-black/50 text-xs mt-2 mb-3 block'
          style={{ marginLeft: marginLeft + 34 }}
        >
          No reports inside
        </span>
      ) : null}
    </GridListItem>
  );
};
