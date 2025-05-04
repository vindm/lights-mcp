import { ChevronLeftIcon, ChevronRightIcon, PlusIcon } from '@heroicons/react/20/solid';
import { PaperAirplaneIcon, XMarkIcon } from '@heroicons/react/24/outline';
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
  getNamingBreakdownQueryKey,
  getNamingBreakdownQueryUrl,
  processNamingBreakdownResult,
  useNamingBreakdownQueries
} from '#/src/components/filters/breakdown/useNamingBreakdownQueries';
import { AdBreakdownSpecsColumn } from '#/src/types/AdBreakdownModel';
import { CustomDimension } from '#/src/types/CustomDimension';

export const Suggestions = memo<{
  adsAccounts: AdsAccount[];
  columns: AdBreakdownSpecsColumn[];
  onSelect: (suggestion: CustomDimension | null) => void;
  selected?: CustomDimension['propertyName'];
  wasShown: boolean;
  setWasShown: Dispatch<SetStateAction<boolean>>;
}>((props) => {
  const { adsAccounts, columns, onSelect, selected, wasShown, setWasShown } = props;
  const { subscription } = useSubscription();
  const { paywallTrigger } = useContentItemsActionsContext();
  const analytics = useAnalytics();

  const pageSize = 4;
  const [target, setTarget] = useState({
    tag: undefined,
    direction: 'next'
  });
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
    adsAccounts,
    enabled: wasShown && subscription?.paid
  });

  const allTags = useMemo(
    () => [...(predefinedTagIdeas || []), ...(generatedTagIdeas.data || [])].filter(Boolean),
    [predefinedTagIdeas, generatedTagIdeas.data]
  );

  const { current: dimensionsQueries } = useNamingBreakdownQueries({
    adsAccounts,
    tags: allTags,
    enabled: true,
    count: pageSize,
    preloadCount: pageSize,
    targetTag: target.tag,
    direction: target.direction
  });

  useEffect(() => {
    if (!dimensionsQueries.map((d) => d.query).filter((q) => q && (q.isLoading || q.data)).length) {
      return;
    }

    const timeout = setTimeout(() => {
      setWasShown(true);
    }, 1000);

    return () => clearTimeout(timeout);
  }, [dimensionsQueries, setWasShown]);

  const [message, setMessage] = useState('');
  const [customPrompt, setCustomPrompt] = useState('');

  const [isCustomSelected, setIsCustomSelected] = useState<boolean>(selected === 'custom');

  const q = useQuery({
    queryKey: getNamingBreakdownQueryKey(customPrompt || '', adsAccounts),
    queryFn: ({ queryKey }) =>
      httpClient
        .post(getNamingBreakdownQueryUrl(), {
          prompt: queryKey[1],
          accountIds: queryKey[2]
        })
        .then((res) =>
          processNamingBreakdownResult(res, {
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

  const withCustom = useFlag('report.breakdown.create.aiSuggestions.custom') && false;

  const [isAnimationCompleted, setIsAnimatinCompleted] = useState(false);
  const onInputAnimationStart = () => {
    setIsAnimatinCompleted(false);
  };
  const onInputAnimationComplete = () => {
    setIsAnimatinCompleted(true);
  };

  const handleNext = () => {
    const target = dimensionsQueries[pageSize - 1];
    if (!target) {
      return;
    }

    setPageTransitioning(true);
    setTarget({
      tag: target.tag,
      direction: 'next'
    });
  };

  const handlePrev = () => {
    const target = dimensionsQueries[0];
    if (!target) {
      return;
    }

    setPageTransitioning(true);
    setTarget({
      tag: target.tag,
      direction: 'prev'
    });
  };

  useEffect(() => {
    const timeout = setTimeout(() => setPageTransitioning(false), 1800);

    return () => clearTimeout(timeout);
  }, [target]);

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

  return dimensionsQueries.length ? (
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
            <ListItem key={'nav-prev'} animate={pageTransitioning ? 'invisible' : 'visible'}>
              <ListItemButton
                isActive={isCustomSelected}
                onClick={handlePrev}
                icon={ChevronLeftIcon}
                weight={'inline'}
                className={'p-[5px]'}
                tip={
                  pageTransitioning
                    ? null
                    : {
                        content: 'Show previous suggestions',
                        place: 'top'
                      }
                }
              />
            </ListItem>
            <div key={target?.tag} className={'contents'}>
              {dimensionsQueries.map((d, i) => (
                <ListItem
                  key={d.idx ?? i}
                  layoutId={`chip-${d.idx ?? i}`}
                  withTransition={!pageTransitioning}
                  exitTransition={{
                    delay: d.query?.isLoading || d.query.isPending ? 0 : i * 0.2,
                    duration: pageTransitioning ? 0.5 : 0.75,
                    easing: 'easeIn'
                  }}
                  animateTransition={{
                    easing: 'easeOut',
                    delay: d.query?.isLoading
                      ? 0
                      : (wasShown ? 0 : pageTransitioning ? 0 : 1.25) +
                        i * (pageTransitioning ? 0.35 : 0.35),
                    duration: pageTransitioning ? 0.5 : 0.75
                  }}
                >
                  <Skeleton
                    active={d.query.isLoading || false}
                    className={'rounded-full [&>*]:opacity-100'}
                  >
                    <ListItemButton
                      isActive={finalSelected === d.query.data?.propertyName}
                      isStatic={d.query.isLoading || d.query.isPending}
                      tip={d.query?.data?.description}
                      icon={AISparkIcon}
                      iconProps={{
                        className: classNames(
                          'text-secondary-800 group-hover/button:text-secondary-900 transition-all',
                          finalSelected === d.query.data?.propertyName ? 'text-secondary-900' : ''
                        )
                      }}
                      onClick={() => onClickSuggestion(d.query.data)}
                    >
                      <span className={'truncate'}>{d.query.data?.name || 'Generating...'}</span>
                    </ListItemButton>
                  </Skeleton>
                </ListItem>
              ))}
            </div>
            <ListItem key={'nav-next'} animate={pageTransitioning ? 'invisible' : 'visible'}>
              <ListItemButton
                weight={'inline'}
                isActive={isCustomSelected}
                onClick={handleNext}
                icon={ChevronRightIcon}
                className={'p-[5px] mr-1.5'}
                tip={
                  pageTransitioning
                    ? null
                    : {
                        content: 'Show next suggestions',
                        place: 'top'
                      }
                }
              />
            </ListItem>
            {withCustom ? (
              <ListItem key={'custom'} animate={pageTransitioning ? 'invisible' : 'visible'}>
                <ListItemButton
                  weight={'inline'}
                  isActive={isCustomSelected}
                  tip={
                    pageTransitioning
                      ? null
                      : {
                          content: 'Prompt AI to generate custom breakdown',
                          place: 'top'
                        }
                  }
                  icon={PlusIcon}
                  onClick={() => {
                    onSelect(isCustomSelected ? null : { propertyName: 'custom', name: '' });
                    setIsCustomSelected((prev) => !prev);
                  }}
                >
                  <span className={'truncate'}>{'Use custom prompt'}</span>
                </ListItemButton>
              </ListItem>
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

const ListItem = ({
  withTransition = true,
  exitTransition = {},
  animateTransition = {},
  ...props
}) => (
  <motion.li
    layout
    variants={{
      invisible: {
        opacity: 0.3,
        width: 'auto',
        marginRight: '6px'
      },
      initial: {
        opacity: 0,
        width: 0,
        marginRight: 0
      },
      hidden: {
        opacity: 0,
        width: 0,
        marginRight: 0,
        transition: {
          delay: 0,
          duration: 0.5,
          easing: 'easeIn',
          ...exitTransition
        }
      },
      visible: {
        opacity: 1,
        width: 'auto',
        marginRight: '6px',
        transition: {
          easing: 'easeOut',
          delay: 0,
          duration: 0.5,
          ...animateTransition
        }
      }
    }}
    initial={'initial'}
    animate={'visible'}
    exit={'hidden'}
    {...props}
    className={classNames('flex truncate', props.className)}
  />
);

const ListItemButton = (props) => {
  return (
    <Button
      color={'neutral'}
      noBorder
      {...props}
      weight={'ghost'}
      className={classNames(
        'max-w-full truncate px-3 py-[5px] pr-4 rounded-full transition-all align-middle shrink-0',
        props.className,
        props.isActive
          ? 'bg-secondary-400 border-secondary-400 text-dark-950'
          : classNames(
              props.weight === 'inline' ? '' : 'bg-black/5',
              'hover:bg-black/10 text-secondary-950 hover:text-dark-950'
            )
      )}
      iconProps={{
        ...props.iconProps,
        className: classNames(props.iconProps?.className, 'text-gray-600')
      }}
      tip={
        props.tip &&
        (typeof props.tip === 'string'
          ? {
              content: props.tip,
              positionStrategy: 'fixed'
            }
          : {
              positionStrategy: 'fixed',
              ...props.tip
            })
      }
    />
  );
};
