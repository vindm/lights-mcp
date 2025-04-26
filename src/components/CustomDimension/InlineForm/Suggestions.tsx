import { PlusIcon } from '@heroicons/react/20/solid';
import { ArrowPathIcon, PaperAirplaneIcon, XMarkIcon } from '@heroicons/react/24/outline';
import { useQuery } from '@tanstack/react-query';
import { useFlag } from '@unleash/nextjs';
import { AnimatePresence, motion } from 'framer-motion';
import React, { Dispatch, SetStateAction, memo, useEffect, useMemo, useState } from 'react';
import { TextAreaProps } from 'react-aria-components';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { useAnalytics } from '#/packages/analytics';
import { useContentItemsActionsContext } from '#/packages/content-item/components/ContentItemActionsProvider';
import { useSubscription } from '#/packages/subscription/hooks/useSubscription';
import { PAYWALL_TYPE } from '#/packages/subscription/types/Checkout';
import { Button, Skeleton, TextArea, classNames } from '#/packages/ui';
import { AISparkIcon } from '#/packages/ui/src/icons/AISparkIcon';
import httpClient from '#/src/api/backendHttpClient';
import { NAMING_CONVENTION_TAG_LABELS } from '#/src/app/adgen/adNamingTags/enums';
import { PREDEFINED_BREAKDOWN_SUGGESTIONS } from '#/src/components/CustomDimension/InlineForm/constants';
import { useGeneratedSuggestionsQuery } from '#/src/components/filters/breakdown/useGeneratedSuggestions';
import {
  getNamingTagsQueryKey,
  getNamingTagsQueryUrl,
  processNamingTagsResult,
  usePredefinedSuggestions
} from '#/src/components/filters/breakdown/usePredefinedSuggestions';
import { AdBreakdownSpecsColumn } from '#/src/types/AdBreakdownModel';
import { CustomDimension } from '#/src/types/CustomDimension';

export const Suggestions = memo<{
  adsAccountIds: AdsAccount['id'][];
  columns: AdBreakdownSpecsColumn[];
  onSelect: (suggestion: CustomDimension | null) => void;
  selected?: CustomDimension['propertyName'];
  wasShown: boolean;
  setWasShown: Dispatch<SetStateAction<boolean>>;
}>((props) => {
  const { adsAccountIds, columns, onSelect, selected, wasShown, setWasShown } = props;
  const { subscription } = useSubscription();
  const { paywallTrigger } = useContentItemsActionsContext();
  const analytics = useAnalytics();

  const pageSize = 4;
  const [page, setPage] = useState<number>(1);
  const [lastIndex, setLastIndex] = useState(pageSize); // initially show 4
  const [pageTransitioning, setPageTransitioning] = useState<boolean>(false);
  const predefinedTagIdeas: string[] = useMemo(() => {
    return PREDEFINED_BREAKDOWN_SUGGESTIONS.filter(
      (tag) =>
        !columns.some(
          (col) => col.propertyName === tag || col.name === NAMING_CONVENTION_TAG_LABELS[tag]
        )
    );
  }, [columns]);

  const generatedTagIdeas = useGeneratedSuggestionsQuery({
    adsAccountIds,
    enabled: wasShown && subscription?.paid
  });

  const allTags = [...(predefinedTagIdeas || []), ...(generatedTagIdeas.data || [])].filter(
    Boolean
  );

  const dimensionsQueries = usePredefinedSuggestions({
    adsAccountIds,
    tags: allTags,
    limit: lastIndex
  });

  const readyItems = Array.from(
    new Map(
      dimensionsQueries
        .filter((q) => !q.isError && (q.isLoading || q.data || q.isPending))
        .map((q, i) => [q.data?.name || i, q]) // map by name
    ).values()
  );
  const start = readyItems.length ? ((page - 1) * pageSize) % readyItems.length : 0;
  const end = start + pageSize;

  // Rotate and slice
  const pageItems =
    start + pageSize <= readyItems.length
      ? readyItems.slice(start, end)
      : [...readyItems.slice(start), ...readyItems.slice(0, end - readyItems.length)];

  const totalPages = Math.floor(readyItems.length / pageSize);

  const isPageItemsLoading = pageItems.some((q) => q.isLoading || q.isPending);

  useEffect(() => {
    if (!readyItems.length) {
      return;
    }

    const timeout = setTimeout(() => {
      setWasShown(true);
    }, 1000);

    return () => clearTimeout(timeout);
  }, [readyItems.length, setWasShown]);

  const [message, setMessage] = useState('');
  const [customPrompt, setCustomPrompt] = useState('');

  const [isCustomSelected, setIsCustomSelected] = useState<boolean>(selected === 'custom');

  const q = useQuery({
    queryKey: getNamingTagsQueryKey(customPrompt || '', adsAccountIds),
    queryFn: ({ queryKey }) =>
      httpClient
        .post(getNamingTagsQueryUrl(), {
          prompt: queryKey[1],
          accountIds: queryKey[2]
        })
        .then((res) =>
          processNamingTagsResult(res, {
            tag: queryKey[1],
            adAccountIds: queryKey[2]
          })
        ) as Promise<CustomDimension>,
    enabled: Boolean(customPrompt)
  });

  const submitCustomPrompt = (prompt: string) => {
    if (!subscription?.paid) {
      paywallTrigger(PAYWALL_TYPE.AI_BREAKDOWN_SUGGESTIONS);
      analytics.track('upgrade.paywall', {
        currentSubscription: subscription?.type,
        paywallType: PAYWALL_TYPE.AI_BREAKDOWN_SUGGESTIONS,
        aiSuggestionsEvent: 'CUSTOM_PROMPT'
      });

      return;
    }

    if (prompt === customPrompt) {
      q.refetch();
    } else {
      setCustomPrompt(prompt);
    }
  };

  useEffect(() => {
    if (q.data) {
      onSelect(q.data);
    }
  }, [q.data, q.isLoading, q.isFetching]);

  const finalSelected = isCustomSelected ? q.data?.propertyName || 'custom' : selected;

  const withCustom = useFlag('report.breakdown.create.aiSuggestions.custom');

  const [isAnimationCompleted, setIsAnimatinCompleted] = useState(false);
  const onInputAnimationStart = () => {
    setIsAnimatinCompleted(false);
  };
  const onInputAnimationComplete = () => {
    setIsAnimatinCompleted(true);
  };
  const handleRefresh = () => {
    if (!subscription?.paid) {
      paywallTrigger(PAYWALL_TYPE.AI_BREAKDOWN_SUGGESTIONS);
      analytics.track('upgrade.paywall', {
        currentSubscription: subscription?.type,
        paywallType: PAYWALL_TYPE.AI_BREAKDOWN_SUGGESTIONS,
        aiSuggestionsEvent: 'SHOW_MORE'
      });

      return;
    }

    setPageTransitioning(true);
    setIsCustomSelected(false);

    setLastIndex((prev) => {
      return Math.max(
        prev,
        Math.min(
          dimensionsQueries.indexOf(pageItems[pageItems.length - 1]) + 1 + pageSize,
          dimensionsQueries.length
        )
      );
    });
    setPage((prev) => (prev % totalPages) + 1);
  };

  useEffect(() => {
    setLastIndex((prev) => {
      return Math.max(
        prev,
        Math.min(
          dimensionsQueries.indexOf(pageItems[pageItems.length - 1]) + 1 + pageSize,
          dimensionsQueries.length
        )
      );
    });
    setPage((prev) => prev % (totalPages + 1) || 1);
  }, [dimensionsQueries]);

  useEffect(() => {
    const timeout = setTimeout(() => setPageTransitioning(false), 1800);

    return () => clearTimeout(timeout);
  }, [page]);

  const onClickSuggestion = (suggestion: CustomDimension) => {
    if (!subscription?.paid) {
      paywallTrigger(PAYWALL_TYPE.AI_BREAKDOWN_SUGGESTIONS);
      analytics.track('upgrade.paywall', {
        currentSubscription: subscription?.type,
        paywallType: PAYWALL_TYPE.AI_BREAKDOWN_SUGGESTIONS,
        aiSuggestionsEvent: `${suggestion?.tag}-CLICKED`
      });

      return;
    }

    if (suggestion?.expressions) {
      return onSelect(suggestion.propertyName === selected ? null : suggestion);
    }
  };

  return readyItems.length ? (
    <motion.div
      layout
      className={classNames(
        'flex flex-col overflow-hidden',
        pageTransitioning ? 'pointer-events-none' : ''
      )}
      initial={wasShown ? false : { opacity: 0, height: 0 }}
      exit={{ height: 0, opacity: 0 }}
      animate={{ opacity: 1, height: 'auto', transition: { delay: 1, duration: 0.5 } }}
    >
      <div className={'px-2 flex shrink-0 flex-col gap-2.5 py-2 overflow-hidden relative'}>
        <ul className={'flex flex-wrap gap-y-1.5 items-center list-none'}>
          <AnimatePresence initial={wasShown || pageTransitioning ? false : undefined}>
            <div key={page} className={'contents'}>
              {pageItems.map((q, i) =>
                q.isLoading || q.isPending || q.data?.name ? (
                  <motion.li
                    key={i}
                    layout
                    initial={{ opacity: 0, width: 0, marginRight: 0 }}
                    exit={{
                      opacity: 0,
                      width: pageTransitioning ? 'auto' : 0,
                      marginRight: pageTransitioning ? '6px' : 0,
                      transition: {
                        delay: q?.isLoading || q.isPending ? 0 : i * 0.2,
                        duration: pageTransitioning ? 0.5 : 0.75,
                        easing: 'easeIn'
                      }
                    }}
                    animate={{
                      opacity: 1,
                      width: 'auto',
                      marginRight: '6px',
                      transition: {
                        easing: 'easeOut',
                        delay: q?.isLoading
                          ? 0
                          : (wasShown ? 0 : pageTransitioning ? 0 : 1.25) +
                            i * (pageTransitioning ? 0.35 : 0.35),
                        duration: pageTransitioning ? 0.5 : 0.75
                      }
                    }}
                    className={'truncate'}
                  >
                    <Skeleton
                      active={q.isLoading || false}
                      className={'rounded-full [&>*]:opacity-100'}
                    >
                      <Button
                        color={'neutral'}
                        weight={'ghost'}
                        noBorder
                        className={classNames(
                          'max-w-full whitespace-nowrap truncate px-3 py-1.5 pr-4 rounded-full transition-all align-middle',
                          finalSelected === q.data?.propertyName
                            ? 'bg-secondary-400 border-secondary-800 text-dark-950'
                            : 'bg-black/5 hover:bg-black/10 text-secondary-950 hover:text-dark-950'
                        )}
                        iconProps={{
                          className: classNames(
                            'text-secondary-800 group-hover/button:text-secondary-900 transition-all',
                            finalSelected === q.data?.propertyName ? 'text-secondary-900' : ''
                          )
                        }}
                        onClick={() => onClickSuggestion(q.data)}
                        tip={
                          q?.data?.description
                            ? { content: q?.data?.description, positionStrategy: 'fixed' }
                            : undefined
                        }
                        // isLoading={q.isLoading}
                        icon={AISparkIcon}
                        isActive={finalSelected === q.data?.propertyName}
                        isStatic={q.isLoading || q.isPending}
                      >
                        <span className={'truncate'}>{q.data?.name || 'Generating...'}</span>
                      </Button>
                    </Skeleton>
                  </motion.li>
                ) : null
              )}
            </div>
            {!pageTransitioning && (totalPages > 1 || !subscription?.paid) && pageItems.length ? (
              <motion.li
                key={'refresh'}
                initial={{ opacity: 0, width: 0 }}
                exit={{
                  opacity: 0,
                  width: pageTransitioning ? 'auto' : 0,
                  marginRight: pageTransitioning ? '6px' : 0,
                  transition: {
                    delay: 0,
                    duration: 0.25,
                    easing: 'easeIn'
                  }
                }}
                animate={{
                  opacity: 1,
                  width: 'auto',
                  marginRight: '6px',
                  transition: {
                    easing: 'easeOut',
                    delay: 0,
                    duration: 0.25
                  }
                }}
                className={classNames('flex')}
              >
                <Button
                  color={'neutral'}
                  weight={'inline'}
                  noBorder
                  className={classNames(
                    'truncate px-3 py-[5px] pr-4 rounded-full transition-all align-middle shrink-0',
                    isCustomSelected
                      ? 'bg-secondary-400 border-secondary-400 text-dark-950'
                      : 'hover:bg-black/10 text-secondary-900 hover:text-dark-950'
                  )}
                  isActive={isCustomSelected}
                  isLoading={isPageItemsLoading}
                  onClick={() => {
                    handleRefresh();
                  }}
                  isStatic={pageTransitioning || isPageItemsLoading}
                  icon={ArrowPathIcon}
                  iconProps={{
                    className: classNames('text-gray-600', pageTransitioning ? 'animate-spin' : '')
                  }}
                  tip={
                    pageTransitioning
                      ? null
                      : {
                          content: 'Show more suggestions',
                          positionStrategy: 'fixed'
                        }
                  }
                >
                  {
                    <span
                      className={classNames(
                        'transition-all duration-300 truncate',
                        pageTransitioning ? 'opacity-0' : 'opacity-100'
                      )}
                    >
                      Show more
                    </span>
                  }
                </Button>
              </motion.li>
            ) : null}
            {!pageTransitioning && withCustom ? (
              <motion.li
                key={'custom'}
                initial={{ opacity: 0, width: 0 }}
                exit={{
                  opacity: 0,
                  width: pageTransitioning ? 'auto' : 0,
                  marginRight: pageTransitioning ? '6px' : 0,
                  transition: {
                    delay: 0,
                    duration: 0.25,
                    easing: 'easeIn'
                  }
                }}
                animate={{
                  opacity: 1,
                  width: 'auto',
                  marginRight: '6px',
                  transition: {
                    easing: 'easeOut',
                    delay: 0,
                    duration: 0.25
                  }
                }}
                className={'flex'}
              >
                <Button
                  color={'neutral'}
                  weight={'inline'}
                  noBorder
                  className={classNames(
                    'truncate px-3 py-[5px] pr-4 rounded-full transition-all align-middle shrink-0',
                    isCustomSelected
                      ? 'bg-secondary-400 border-secondary-400 text-dark-950'
                      : 'hover:bg-black/10 text-secondary-900 hover:text-dark-950'
                  )}
                  isActive={isCustomSelected}
                  onClick={() => {
                    onSelect(isCustomSelected ? null : { propertyName: 'custom', name: '' });
                    setIsCustomSelected((prev) => !prev);
                  }}
                  icon={PlusIcon}
                  iconProps={{ className: 'text-gray-600' }}
                  tip={
                    pageTransitioning
                      ? null
                      : {
                          content: 'Prompt AI to generate custom breakdown',
                          positionStrategy: 'fixed'
                        }
                  }
                >
                  <span className={'truncate'}>{'Use custom prompt'}</span>
                </Button>
              </motion.li>
            ) : null}
          </AnimatePresence>
        </ul>

        <AnimatePresence>
          {isCustomSelected ? (
            <motion.div
              layout
              className={classNames(
                'bg-neutral-50 absolute inset-0 bottom-auto min-h-full w-full flex items-center'
              )}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              onAnimationStart={onInputAnimationStart}
              onAnimationComplete={onInputAnimationComplete}
            >
              <div className={'flex w-full gap-0 max-h-full items-center'}>
                <div
                  className={classNames(
                    'flex flex-row items-end gap-2 pl-1 py-[1px] px-0.5 rounded-[36px] bg-white border border-dark-300 hover:border-primary-500 focus-within:!border-primary-700 transition-all',
                    'w-full max-w-[500px] mx-2'
                  )}
                >
                  <TextArea
                    autoFocus={true}
                    size={'md'}
                    data-test-id={'ask-ai-dimension-input'}
                    placeholder={'E.g. Group by emoji used in body'}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value as TextAreaProps['value']);
                    }}
                    className={classNames(
                      'text-xs !border-0 rounded-3xl w-full !ring-0 !outline-0 resize-none max-h-full px-4 py-[8px] ',
                      isAnimationCompleted ? '' : 'truncate'
                    )}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        submitCustomPrompt(message);
                      }
                    }}
                  />
                  <div className='flex flex-col'>
                    <Button
                      data-test-id={'ask-ai-send-button'}
                      className='p-2 m-px rounded-full hover:bg-primary-800 hover:text-white'
                      iconProps={{ className: 'w-3.5 h-3.5' }}
                      tipProps={{
                        content: ''
                      }}
                      size={'xs'}
                      color='primary'
                      weight={!message?.length ? 'ghost' : 'solid'}
                      noBorder
                      onClick={() => {
                        submitCustomPrompt(message);
                      }}
                      isLoading={q.isLoading}
                      isStatic={q.isLoading}
                      isDisabled={!message?.length}
                      icon={PaperAirplaneIcon}
                    />
                  </div>
                </div>
                <Button
                  color={'neutral'}
                  weight={'ghost'}
                  icon={XMarkIcon}
                  onClick={() => {
                    setIsCustomSelected(false);
                  }}
                  className={'text-gray-600 rounded-full'}
                />
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </motion.div>
  ) : null;
});
