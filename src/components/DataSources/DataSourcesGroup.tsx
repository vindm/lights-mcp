'use client';
import { ChevronDownIcon, PlusIcon } from '@heroicons/react/20/solid';
import { AnimatePresence } from 'framer-motion';
import React, { useRef, useState } from 'react';
import {
  Badge,
  Button,
  Collapsible,
  Skeleton,
  Tooltip,
  classNames,
  pluralize
} from '#/packages/ui';
import { useGetAdAccountsImportStatus } from '#/src/api/workspace';
import { Snippet } from '#/src/components/List/Snippet';
import { Platform } from '#/src/constants/Platform';
import { usePlatformOptions } from '#/src/hooks/usePlatformOptions';
import { AdsAccount } from '#/src/types/AdsAccount';
import { DataSourcesListItem } from './DataSourcesListItem';

type DataSourcesGroupProps = {
  index: number;
  type: Platform;
  group: AdsAccount[];
  onConnect: (type: Platform) => void;
  onDisconnect: (account: AdsAccount) => void;
  isLoading: boolean;
};

export const DataSourcesGroup: React.FC<DataSourcesGroupProps> = (props) => {
  const { index, type, group, onConnect, onDisconnect, isLoading } = props;

  const [expanded, setExpanded] = useState(true);
  const workAdAccountImportQuery = useGetAdAccountsImportStatus();
  const platformOptions = usePlatformOptions();

  const platform = platformOptions.find((platformOption) => platformOption.value === type);
  const accountsCount = group?.length || 0;
  const expandedGroup = accountsCount && expanded;

  const alphaTooltipRef = useRef(null);
  const soonTooltipRef = useRef(null);

  return (
    <Snippet itemID={type} index={index} className={classNames('border-none overflow-hidden')}>
      <div
        className={classNames(
          'border relative flex sm:justify-between rounded-t rounded-b',
          !!accountsCount && 'hover:bg-gray-50',
          !!expandedGroup && 'bg-gray-50 rounded-b-none border-b-0'
        )}
      >
        <div
          className={
            'flex sm:flex-1 items-center sm:gap-x-2 md:gap-x-4 py-4 px-2 md:px-4 sm:min-w-48'
          }
        >
          <Button
            plain
            color={'neutral'}
            weight={'inline'}
            noBorder
            clickArea
            isStatic={!accountsCount}
            onClick={() => setExpanded((prev) => !prev)}
          >
            <div className='flex items-center justify-center'>
              <div
                className={classNames(
                  expandedGroup ? 'mr-4 ml-3 md:ml-1 md:mr-5' : 'mr-3 md:mr-4 ml-2 md:ml-0',
                  'flex items-center justify-center min-w-4'
                )}
              >
                {expandedGroup ? (
                  <ChevronDownIcon className={'w-4 h-4'} />
                ) : (
                  <img src={platform?.imgSrc} className={'w-6 h-6'} />
                )}
              </div>
              <div className='flex flex-col justify-start items-start'>
                <span className={'text-sm text-gray-900 font-semibold text-center tracking-wider'}>
                  {platform?.label || 'placeholder'}
                </span>
                <span
                  className={classNames(
                    'text-xs text-gray-500 font-medium whitespace-nowrap truncate sm:hidden',
                    accountsCount ? '' : 'italic',
                    !!expandedGroup && 'hidden'
                  )}
                >
                  {accountsCount
                    ? `${accountsCount} ${pluralize(accountsCount, 'account')}`
                    : 'No accounts'}
                  <span className={'hidden md:inline'}> connected</span>
                </span>
              </div>
            </div>
          </Button>
        </div>

        <div
          className={classNames(
            'sm:flex hidden items-center gap-x-4 px-4 border-r border-transparent truncate min-w-20 sm:w-auto flex-0 sm:flex-1',
            !!expandedGroup && 'hidden md:inline'
          )}
        >
          {expandedGroup ? null : (
            <div>
              <Skeleton active={isLoading}>
                <span
                  className={classNames(
                    'text-xs text-gray-500 font-medium whitespace-nowrap truncate',
                    accountsCount ? '' : 'italic'
                  )}
                >
                  {accountsCount
                    ? `${accountsCount} ${pluralize(accountsCount, 'account')}`
                    : 'No accounts'}
                  <span className={'hidden md:inline'}> connected</span>
                </span>
              </Skeleton>
            </div>
          )}
        </div>

        <div
          className={classNames(
            'flex items-center flex-wrap p-4 sm:w-28 md:w-auto md:basis-2/5 sm:min-w-[300px] ml-auto',
            !expandedGroup && 'pl-4'
          )}
        >
          <div
            className={classNames(!platform?.alpha && !platform?.disabled && 'hidden sm:block')}
          />
          <div
            className={classNames(
              'relative flex flex-1 items-center gap-x-8',
              !platform?.alpha && !platform?.disabled ? 'justify-end' : 'justify-between'
            )}
          >
            <Skeleton active={isLoading}>
              <div className='hidden xs:block'>
                {platform?.alpha && (
                  <Badge
                    data-tooltip-id={'alpha-notification-' + type}
                    color={'primary'}
                    type={'rounded'}
                    size={'sm'}
                    className={'font-semibold shadow-none min-w-fit text-[11px] py-px px-1.5'}
                  >
                    Experimental
                  </Badge>
                )}
                {platform?.disabled && (
                  <Badge
                    data-tooltip-id={'soon-notification-' + type}
                    color={'neutral'}
                    type={'rounded'}
                    size={'sm'}
                    className={'font-semibold shadow-none min-w-fit text-[11px] py-px px-1.5'}
                  >
                    Coming soon
                  </Badge>
                )}
              </div>
            </Skeleton>
            <div className='flex flex-col items-end justify-end'>
              <Skeleton active={isLoading}>
                <Button
                  color={'secondary'}
                  icon={PlusIcon}
                  onClick={() => onConnect(type)}
                  isDisabled={platform?.disabled}
                  className={'relative z-10 w-fit'}
                  onHoverChange={(isHovering) => {
                    const ref = platform?.alpha
                      ? alphaTooltipRef
                      : platform?.disabled
                        ? soonTooltipRef
                        : null;
                    const alphaBadge = ref?.current as any;

                    isHovering ? alphaBadge?.open() : alphaBadge?.close();
                  }}
                >
                  <span>
                    Add<span className={'hidden md:inline'}> account</span>
                  </span>
                </Button>
              </Skeleton>

              {(platform?.alpha || platform?.disabled) && (
                <div className='xs:hidden text-xs mt-[8px] text-gray-500 font-medium sm:hidden max-w-full text-wrap text-left'>
                  {platform?.alpha && <>Experimental</>}
                  {platform?.disabled && <>Coming soon</>}
                </div>
              )}
            </div>
          </div>
          <Tooltip
            ref={alphaTooltipRef}
            id={'alpha-notification-' + type}
            title={'Unstable data source'}
            className={'!max-w-[340px]'}
            positionStrategy={'fixed'}
            place={'left'}
          >
            You might encounter some bugs. Please use with care and share any feedback!
          </Tooltip>
          <Tooltip
            ref={soonTooltipRef}
            id={'soon-notification-' + type}
            title={'Coming soon'}
            className={'!max-w-[340px]'}
            positionStrategy={'fixed'}
            place={'left'}
          >
            We are working hard to bring this feature to you. Implementation is on the way. Stay
            tuned for updates!
          </Tooltip>
        </div>
      </div>

      <Collapsible
        id={type}
        expanded={expanded}
        className={
          '[&>*+*]:-mt-px [&>*]:rounded-none [&>*:last-child]:rounded-b [&>*:not(.need-attention)]:border-y-gray-100 [&>*:last-child:not(.need-attention)]:border-b-gray-200'
        }
      >
        <AnimatePresence initial={false}>
          {group?.map((adAccount) => (
            <DataSourcesListItem
              key={adAccount.id}
              adAccount={adAccount}
              importResult={
                workAdAccountImportQuery.data?.find((acc) => adAccount.id === acc.id)?.importResult
              }
              onDisconnect={() => onDisconnect(adAccount)}
            />
          ))}
        </AnimatePresence>
      </Collapsible>
    </Snippet>
  );
};
