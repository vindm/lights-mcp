import { useInView } from 'framer-motion';
import React, { CSSProperties, useRef, useState } from 'react';
import { useIsSSR } from 'react-aria';
import { useAnalytics } from '#/packages/analytics';
import { ContentItemDescription } from '#/packages/content-item/components/ContentItemDescription';
import { ContentItem, ContentItemType } from '#/packages/content-item/types/ContentItem';
import { RelativeTimeStamp, Skeleton, classNames } from '#/packages/ui';
import styles from '#/src/components/LatestBoards/styles.module.css';
import { NavButton, NavButtonProps } from '#/src/components/NavButton';
import { usePageMainSize } from '../Page/PageLayout/usePageMainSize';

export type LatestContentListItemProps = Pick<NavButtonProps, 'to' | 'className'> &
  Pick<ContentItem, 'id' | 'name' | 'updatedAt' | 'createdAt'> & {
    description: any;
    children: any;
    icon?: React.FC<any>;
  } & {
    onClick?: () => void;
  };

export const LatestContentListItem: React.FC<LatestContentListItemProps> = (props) => {
  const {
    id,
    name,
    description,
    to,
    updatedAt,
    createdAt,
    icon: Icon,
    children,
    className,
    onClick
  } = props;

  const isSSR = useIsSSR();
  const { width } = usePageMainSize();
  const latestContentItemRef = useRef<HTMLDivElement>(null);
  const inView = useInView(latestContentItemRef);
  const [transition, setTransition] = useState(false);

  return (
    <NavButton
      key={id}
      color={'default'}
      size={'lg'}
      to={to}
      className={classNames(
        styles.contentItem,
        transition ? styles.contentItem_transition : '',
        'group p-px snap-start flex mt-2 flex-1 flex-col items-start w-full h-auto whitespace-normal gap-2 ring-gray-200',
        className
      )}
      onClick={() => {
        setTransition(true);
        onClick?.();
      }}
      style={
        {
          '--main-width': `${width === 0 ? `(100vw - 340px)` : `${width}px`}`
        } as CSSProperties
      }
    >
      <div
        className={classNames(
          styles.contentItem__header,
          'flex-0 w-full relative rounded-t border-b border-black/10 min-h-[93px]'
        )}
        ref={latestContentItemRef}
      >
        {inView ? children : <div className='min-h-[93px] bg-primary-1 animate-pulse' />}
        {Icon ? (
          <div
            className={
              'shrink-0 rounded-full bg-white border border-black/10 absolute z-40 -bottom-4 left-4'
            }
          >
            <Icon className={'w-4 h-4 m-2 stroke-2 text-primary-5'} />
          </div>
        ) : null}
      </div>
      <div
        className={
          'w-full sm:max-w-full flex flex-1 flex-col items-start justify-start h-full text-left gap-y-2  p-3 pr-4 sm:p-4 sm:pr-6 min-h-6'
        }
      >
        <div className={'flex max-w-full items-center gap-2.5'}>
          <span className={'text-sm text-black truncate'}>{name || 'Untitled'}</span>
        </div>

        <div className='max-w-full'>
          {typeof description === 'string' ? (
            <ContentItemDescription>{description}</ContentItemDescription>
          ) : (
            description
          )}
        </div>

        {isSSR ? (
          <Skeleton width='50%' size='2xs' />
        ) : (
          <p className={'font-normal text-xs text-gray-450 mt-auto'}>
            {createdAt === updatedAt ? 'Created' : 'Updated'}{' '}
            <RelativeTimeStamp
              time={createdAt === updatedAt ? createdAt * 1000 : updatedAt * 1000}
              format={'helpers'}
              live
              suffix={'ago'}
            />
          </p>
        )}
      </div>
    </NavButton>
  );
};
