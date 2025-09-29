import { AnimatePresence, motion } from 'framer-motion';
import React, { memo, useCallback, useEffect, useMemo, useState } from 'react';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { PREDEFINED_BREAKDOWN_SUGGESTIONS } from '#/packages/custom-dimension/components/InlineForm/constants';
import { useBreakdown } from '#/packages/custom-dimension/hooks/useBreakdowns';
import { useNamingBreakdownQueries } from '#/packages/custom-dimension/queries/useNamingBreakdownQueries';
import { CustomDimension } from '#/packages/custom-dimension/types/CustomDimension';
import { AdBreakdownModel, AdBreakdownSpecsColumn } from '#/packages/model/types/AdBreakdownModel';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { ModelFieldsMap } from '#/packages/model-field/types/ModelFieldsMap';
import { useSubscription } from '#/packages/subscription/hooks/useSubscription';
import { Skeleton, classNames } from '#/packages/ui';
import { NAMING_CONVENTION_TAG_LABELS } from '#/src/app/(dashboard)/adgen/adNamingTags/enums';
import { BreakdownList } from '#/src/components/filters/breakdown/BreakdownList';
import { DimensionForm } from '#/src/components/filters/breakdown/DimensionForm';
import styles from '#/src/components/metrics/styles.module.css';
import { BreakdownSelectMultiple } from './BreakdownSelect';

const breakdownButtonProps = {
  'data-userflow-id': 'group-by'
};

export const BREAKDOWN_LIST_GAP_CLASSNAME = 'gap-2';

export type BreakdownControlProps = {
  value?: (Breakdown | Partial<CustomDimension>)[];
  adsAccounts: AdBreakdownModel['adsAccounts'];
  adsAccountIds: AdsAccount['id'][];
  columns: AdBreakdownSpecsColumn[];
  convertToCurrency?: string;
  contentItemId: string;
  exclude?: Breakdown[];
  withAdId?: boolean;
  loading?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  className?: string;
  onChange: (
    breakdowns: (Breakdown | Partial<CustomDimension>)[],
    context?: {
      modelFieldsMap?: ModelFieldsMap;
    }
  ) => void;
};

export const BreakdownControl = memo((props: BreakdownControlProps) => {
  const {
    disabled,
    loading = false,
    value: initialValue,
    onChange: initialOnChange,
    adsAccountIds,
    adsAccounts,
    withAdId: shouldIncludeAdIdInOptions,
    convertToCurrency,
    contentItemId,
    readOnly = false,
    columns,
    className
  } = props;

  const {
    breakdowns: {
      data: { selected: selectedBreakdowns, options: breakdownOptions },
      actions: {
        change: handleBreakdoensChange,
        remove: handleBreakdownRemove,
        reorder: handleBreakdownsReorder,
        changeOne: handleBreakdownChangeOne
      }
    },
    customBreakdown: {
      data: {
        isOpen: isCustomBreakdownFormOpen,
        isLoading: isCustomBreakdownLoading,
        defaultValues: customBreakdownDefaultValues
      },
      actions: {
        open: handleCustomBeakdownFormOpen,
        close: handleCustomBeakdownFormClose,
        add: handleCustomBreakdownAdd,
        edit: onCustomBreakdownEdit,
        apply: handleCustomBreakdownApply,
        saveAsGlobal: handleCustomBreakdownSaveAsGlobal
      }
    }
  } = useBreakdown({
    columns,
    breakdownIds: initialValue as Breakdown[],
    adsAccounts,
    shouldIncludeAdIdInOptions,
    onBreakdownsChange: initialOnChange
  });

  const selectedBreakdownIds = useMemo(() => {
    return selectedBreakdowns.map((v) => v.id);
  }, [selectedBreakdowns]);

  const withAISuggestions = adsAccounts?.every((acc) => Boolean(acc.lastSync));

  const { subscription } = useSubscription();

  const [ready, setReady] = useState(false);
  const [preload, setPreload] = useState(false);
  useEffect(() => {
    const timeOut = setTimeout(() => setReady(!loading), 1000);
    return () => clearTimeout(timeOut);
  }, [loading]);

  const [suggestionsWasShown, setSuggestionsWasShown] = useState(false);

  const finalWithSuggestions = ready && withAISuggestions;

  useNamingBreakdownQueries({
    adsAccounts: adsAccounts || [],
    tags: useMemo(
      () =>
        PREDEFINED_BREAKDOWN_SUGGESTIONS.filter(
          (tag) =>
            !columns.some(
              (col) => col.propertyName === tag || col.name === NAMING_CONVENTION_TAG_LABELS[tag]
            )
        ),
      [columns]
    ),
    enabled:
      !disabled &&
      ready &&
      withAISuggestions &&
      (subscription?.paid || Boolean(customBreakdownDefaultValues)),
    chunkSize: 1,
    count: preload ? 4 : 1,
    preloadCount: 0,
    dependencies: [customBreakdownDefaultValues]
  });

  const handleSelectOpen = useCallback(() => {
    preload || setPreload(true);
  }, []);

  useEffect(() => {
    setSuggestionsWasShown(false);
  }, [adsAccountIds]);

  return (
    <div className={'flex flex-col gap-2 w-full'}>
      <div
        className={classNames(
          'flex flex-wrap',
          BREAKDOWN_LIST_GAP_CLASSNAME,
          className,
          styles.listBox
        )}
      >
        {loading || (selectedBreakdowns.length && isCustomBreakdownLoading) ? (
          selectedBreakdowns?.length ? (
            <div className={'flex gap-2 flex-wrap items-center'}>
              {new Array(selectedBreakdowns.length || 0).fill('').map((v, i) => (
                <Skeleton key={i} size={'sm'} width={'96px'} />
              ))}
            </div>
          ) : null
        ) : (
          <BreakdownList
            aria-label='Secondary breakdowns'
            breakdowns={selectedBreakdowns}
            onReorder={handleBreakdownsReorder}
            renderBreakdownItemConfig={{
              customBreakdown: {
                isLoading: loading,
                onFormOpen: handleCustomBeakdownFormOpen,
                onFormClose: handleCustomBeakdownFormClose,
                onRemove: handleBreakdownRemove,
                onEdit: onCustomBreakdownEdit
              },
              regularBreakdown: {
                dimensionsOptions: breakdownOptions,
                isDisabled: disabled,
                adsAccounts: adsAccounts,
                triggerButtonProps: breakdownButtonProps,
                onOpenChange: handleSelectOpen,
                onChange: handleBreakdownChangeOne,
                onBreakdownCreate: handleCustomBeakdownFormOpen,
                onRemove: handleBreakdownRemove
              }
            }}
          />
        )}

        {disabled || readOnly ? null : loading ? (
          <Skeleton active={loading} width={'162px'} size={'sm'}></Skeleton>
        ) : (
          <BreakdownSelectMultiple
            size={'sm'}
            color={'white'}
            weight={'ghost'}
            value={selectedBreakdownIds}
            options={breakdownOptions}
            adsAccounts={adsAccounts}
            buttonProps={breakdownButtonProps}
            isStatic={Boolean(disabled)}
            onChange={handleBreakdoensChange}
            onOpenChange={handleSelectOpen}
            onBreakdownCreate={handleCustomBreakdownAdd}
          />
        )}
      </div>

      <div>
        <AnimatePresence>
          {isCustomBreakdownFormOpen ? (
            <motion.div
              key={customBreakdownDefaultValues?.propertyName || 'custom'}
              className={'overflow-hidden'}
              initial={{ height: 0, opacity: 0 }}
              exit={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
            >
              <DimensionForm
                columns={columns}
                customDimension={customBreakdownDefaultValues}
                contentItemId={contentItemId}
                adsAccounts={adsAccounts}
                convertToCurrency={convertToCurrency}
                withSuggestions={finalWithSuggestions}
                onClose={handleCustomBeakdownFormClose}
                onCustomBreakdownSubmit={handleCustomBreakdownApply}
                onDimensionSubmit={handleCustomBreakdownSaveAsGlobal}
                suggestionsWasShown={suggestionsWasShown}
                setSuggestionsWasShown={setSuggestionsWasShown}
              />
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
});
